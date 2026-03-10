// routes/guest.js
import express from 'express';
import db from '../config/db.js';

const router = express.Router();

router.get('/', async (req, res) => {
    try {
        const [data] = await db.query(`
      SELECT 
          i.id,
          i.name AS nama,
          i.phone,
          i.qty,
          i.attendance AS rsvp,
          i.real_qty AS qty,
          i.slug,
          i.qrcode AS linkUndangan,
          i.created_at,
          c.name AS kategori
      FROM invitations i
      LEFT JOIN categories c ON i.category = c.id
    `);

        res.json(data);
    } catch (err) {
        console.error('❌ Error fetching guest data:', err);
        res.status(500).json({ message: 'Internal server error' });
    }
});

export default router;