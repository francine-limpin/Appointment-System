import { Low } from 'lowdb';
import { JSONFile } from 'lowdb/node';
import { nanoid } from 'nanoid';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const dataDir = path.join(__dirname, '../../data');
const dbFile = path.join(dataDir, 'db.json');

if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

const adapter = new JSONFile(dbFile);
const db = new Low(adapter, { users: [] });
await db.read();
db.data ||= { users: [] };

export const usersDb = {
  data: db.data,
  async write() {
    await db.write();
  },
  async createUser({ email, passwordHash, name, role = 'user' }) {
    const user = { id: nanoid(), email, passwordHash, name: name || '', role };
    db.data.users.push(user);
    await db.write();
    return user;
  }
};


