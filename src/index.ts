import {serve} from '@hono/node-server';
import {Hono} from 'hono';
import {PrismaClient} from '@prisma/client';
import { stat } from 'fs';

const app = new Hono();

const prisma = new PrismaClient({
	log: [
	  {
		emit: "stdout",
		level: "query",
	  },
	],
  });

app.get('/', c => c.text('Hello Hono!'));

//一覧取得
app.get('/users', async c => {
	const users = await prisma.user.findMany();
	return c.json(users);
})

//指定したidのユーザーを取得
app.get('/users/:id', async c => {
	const {id} = c.req.param();
	const user = await prisma.user.findUnique({
		where: {
			id: Number(id)
		}
	})
	return c.json(user);
})

//登録(create)
app.post('/users', async c => {
	//await必要
	const req=await c.req.json();
	const user=await prisma.user.create({
		data: {
			email: req.email
		}
	})
	return c.json(user);
})

//複数登録(createMany)
app.post('/users', async c => {
	//await必要
	//createManyは一度に複数のデータを登録する
	//promiseAll使ってもいいけど、createManyの方がいい。理由は作られるSQLが違うから
	const req=await c.req.json();
	const user=await prisma.user.createMany({
		data: {
			email: req.email
		}
	})
	return c.json(user);
})

//更新(update)
app.put('/users/:id', async c => {
	const {id} = c.req.param();
	const req=await c.req.json();
	const user = await prisma.user.update({
		where: {
			id: Number(id)
		},
		data: {
			email: req.email
		}
	})
	return c.json(user);
})

//削除(delete)
app.delete('/users/:id', async c => {
	const {id} = c.req.param();
	const user = await prisma.user.delete({
		where: {
			id: Number(id)
		}
	})
	return c.text('user deleted');
}	)


//プロフィールを作成
app.post('/users/:id/profile', async c => {
	const {id} = c.req.param();
	//1.パスパラメーターのuser id からその対象のユーザーを取得する
	//findUniqueOrThrowは見つからなかった場合エラー(例外)を返す
	const user=await prisma.user.findUniqueOrThrow({
		where: {
			id: Number(id)
		}
	})
	const req=await c.req.json();
	//2.profileを作成する
	const profile=await prisma.profile.create({
		data: {
			name:req.name,
			phone_number:req.phone_number,
			address:req.address,
			userId:user.id
		}
	})
	return c.json(profile);
}
)

//プロフィールを含めた一覧取得
app.get('/profile', async c => {
	const users = await prisma.user.findMany({
		//明示的にProfileを含めないと出てこない
		include: {
			Profile: true
		},
		where: {
			Profile: {
				isNot: null
		}}
	});
	return c.json(users);
})

//指定したidのユーザーを取得（プロフィールを含めた）
app.get('/users/:id/profile', async c => {
	const {id} = c.req.param();
	const user = await prisma.user.findUniqueOrThrow({
		where: {
			id: Number(id)
		},
		include: {
			Profile: true
		}
	})
	return c.json(user);
})

//1.パスパラメーターのuser id からその対象のユーザーを取得する
//2.tweetを作成する
//3.作成したtweetを返す
app.post('/users/:id/tweet', async c => {
	const {id} = c.req.param();
	try{
		const user = await prisma.user.findUniqueOrThrow({
			where: {
				id: Number(id)
			}
		})
		const body = await c.req.json();
		const tweet = await prisma.tweet.create({
			data: {
				title:body.title,
				content: body.content,
				userId: user.id,
				hashtags: {
					create: body.hashtags.map((hashtag: string) => ({
						name: hashtag
					}))
				}
			}
		})
		return c.json(tweet);
	}catch(e){
		c.status(404);
		return c.json({message: 'user not found'});
	}
})

//ユーザー名とツイートの一覧の取得
app.get('/tweets', async c => {
	const users = await prisma.user.findMany({
		include: {
			tweets: true
		}
	})
	return c.json(users);
})

//指定したidのユーザー情報とツイートの取得
app.get('users/:id/drafts',async c => {
	const {id} = c.req.param();
	//transactionは複数のクエリを一つのトランザクションとして実行する
	//どちらかが失敗した場合、全てのクエリがロールバックされる
	const [user,tweet]=await prisma.$transaction([
		prisma.user.findUnique({
			where: {
				id: Number(id)
			}
		}),prisma.tweet.findMany({
			where: {
				userId: Number(id),
					status: 'DRAFT'
				}
			})
		])
	return c.json({user,tweet});
}
)

//ユーザーのプロフィールを更新
app.post('/create_profile', async c => {
	const body	= await c.req.json();
	await prisma.$transaction(async (prisma) => {
		const user = await prisma.user.findFirst({
			where: {
				email: body.email
			}
		})
		if(user){
			throw new Error('User already exists');
		}
		const newUser = await prisma.user.create({
			data: {
				email: body.email
			}
		})
		await prisma.profile.create({
			data: {
				name: body.name,
				phone_number: body.phone_number,
				address: body.address,
				userId: newUser.id
			}
		})
		return c.text('Profile created');
	}
)
}
)

const port = 9000;
console.log(`Server is running on port ${port}`);

serve({
	fetch: app.fetch,
	port,
});
