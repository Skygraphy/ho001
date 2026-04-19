import { neon } from '@neondatabase/serverless';
import { drizzle } from 'drizzle-orm/neon-http';
import { adminUsers } from './schema';
import bcrypt from 'bcryptjs';
import { config } from 'dotenv';

config({ path: '.env' });

const sql = neon(process.env.DATABASE_URL!);
const db = drizzle(sql);

const email = process.argv[2] || 'admin@printforge.de';
const password = process.argv[3] || 'changeme123';

const hash = await bcrypt.hash(password, 12);

await db.insert(adminUsers).values({
	email,
	passwordHash: hash,
	name: 'Admin'
}).onConflictDoNothing();

console.log(`Admin created: ${email} / ${password}`);
process.exit(0);
