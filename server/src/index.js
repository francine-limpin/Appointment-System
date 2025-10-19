import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import authRouter from './routes/auth.js';
import { usersDb } from './storage/db.js';
import bcrypt from 'bcryptjs';

dotenv.config();

const app = express();
const port = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.use('/api/auth', authRouter);

app.use((req, res) => {
  res.status(404).json({ message: 'Not Found' });
});

app.listen(port, () => {
  console.log(`Server listening on http://localhost:${port}`);
});

// Seed an admin user if none exists (email: admin@example.com, password: admin123)
(async () => {
  const hasAdmin = usersDb.data.users.some(u => u.role === 'admin');
  if (!hasAdmin) {
    const passwordHash = await bcrypt.hash('admin123', 10);
    await usersDb.createUser({ email: 'admin@example.com', passwordHash, name: 'Admin', role: 'admin' });
    console.log('Seeded default admin: admin@example.com / admin123');
  }
})();


