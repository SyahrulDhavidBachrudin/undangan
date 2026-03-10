import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';

import authRoutes from './routes/authRoute.js';
import invitationRoutes from './routes/invitation.js';
import categoryRoutes from './routes/category.js';
import summaryRoutes from './routes/summary.js';
import messageRoutes from './routes/message.js';
import guestRoutes from './routes/guest.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 8081;

// Middleware
app.use(cors({
  origin: process.env.FRONTEND_ORIGIN || '*',
}));
app.use(express.json());

// Routes
app.use('/api', authRoutes);
app.use('/api/invitations', invitationRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/summary', summaryRoutes);
app.use('/api/messages', messageRoutes);
app.use('/api/guest', guestRoutes);


// 404 handler
app.use((req, res) => {
  res.status(404).json({ message: 'Endpoint tidak ditemukan' });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error('🔥 Unexpected error:', err.stack);
  res.status(500).json({ message: 'Terjadi kesalahan pada server' });
});

// Start server
app.listen(PORT, '0.0.0.0', () => {
  console.log(`✅ Server running at http://0.0.0.0:${PORT}`);
});