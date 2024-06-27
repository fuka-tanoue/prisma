import {serve} from '@hono/node-server';
import {Hono} from 'hono';
import {PrismaClient} from '@prisma/client';

const app = new Hono();

const prisma = new PrismaClient();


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

const port = 9000;
console.log(`Server is running on port ${port}`);

serve({
	fetch: app.fetch,
	port,
});
