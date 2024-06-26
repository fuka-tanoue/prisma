import {serve} from '@hono/node-server';
import {Hono} from 'hono';
import {PrismaClient} from '@prisma/client';

const app = new Hono();

const prisma = new PrismaClient();

app.get('/', c => c.text('Hello Hono!'));

const port = 9000;
console.log(`Server is running on port ${port}`);

serve({
	fetch: app.fetch,
	port,
});
