import {PrismaClient} from '@prisma/client';
import {helloService} from './services/hello-service';

console.log(helloService());

const prisma = new PrismaClient();

async function main() {
	const newUser = await prisma.user.create({
		data: {
			name: 'Alice',
			email: 'alice@prisma.io',
		},
	});
	const allUsers = await prisma.user.findMany();
	console.log({allUsers}, {newUser});
}

const a = 1;
await main();
