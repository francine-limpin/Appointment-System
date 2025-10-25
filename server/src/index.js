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
  console.log(`✅ Server listening on http://localhost:${port}`);
});

// 🧩 Seed users for testing
(async () => {
  const usersToSeed = [
    {
      name: 'Admin User',
      email: 'admin@example.com',
      password: 'admin123',
      role: 'admin',
    },
    {
      name: 'Dr. John Smith',
      email: 'doctor@example.com',
      password: 'doctor123',
      role: 'doctor',
    },
    {
      name: 'Patient Jane Doe',
      email: 'patient@example.com',
      password: 'patient123',
      role: 'patient',
    },
  ];

  for (const user of usersToSeed) {
    const exists = usersDb.data.users.some((u) => u.email === user.email);
    if (!exists) {
      const passwordHash = await bcrypt.hash(user.password, 10);
      await usersDb.createUser({
        name: user.name,
        email: user.email,
        passwordHash,
        role: user.role,
      });
      console.log(`✅ Seeded ${user.role}: ${user.email} / ${user.password}`);
    } else {
      console.log(`⚠️ ${user.role} already exists: ${user.email}`);
    }
  }
})();
