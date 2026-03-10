// routes/invitation.js
import express from 'express';
import db from '../config/db.js';
import slugify from 'slugify';

const router = express.Router();

// CREATE invitation
router.post('/', async (req, res) => {
  try {
    const { from, name, category, phone, qty, type } = req.body;

    const slug = slugify(`${name}-${Math.floor(1000 + Math.random() * 9000)}`, { lower: true });
    const link = `https://yourdomain.com/invite/${slug}`;
    const qrcode = `https://api.qrserver.com/v1/create-qr-code/?data=${encodeURIComponent(link)}&size=200x200`;

    const sql = `
      INSERT INTO invitations 
      (\`from\`, name, category, phone, qty, type, slug, qrcode) 
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `;
    const values = [from, name, category, phone, qty, type, slug, qrcode];

    await db.query(sql, values);

    res.status(201).json({
      message: 'Undangan berhasil dibuat',
      slug,
      qrcode
    });
  } catch (err) {
    console.error('Error:', err);
    res.status(500).json({ error: 'Database error' });
  }
});

// GET: Undangan berdasarkan tipe (cetak/digital)
router.get('/', async (req, res) => {
  try {
    const { type } = req.query;
    const sql = `SELECT * FROM invitations WHERE type = ? ORDER BY id DESC`;
    const [results] = await db.query(sql, [type]);

    res.status(200).json(results);
  } catch (err) {
    console.error('Error fetching data:', err);
    res.status(500).json({ error: 'Gagal mengambil data' });
  }
});

// GET: Ambil data undangan berdasarkan slug
router.get('/:slug', async (req, res) => {
  try {
    const slug = req.params.slug;
    const sql = 'SELECT name FROM invitations WHERE slug = ?';
    const [result] = await db.query(sql, [slug]);

    if (result.length === 0) {
      return res.status(404).json({ error: 'Undangan tidak ditemukan' });
    }

    res.json(result[0]); // { name: 'Nama Tamu' }
  } catch (err) {
    console.error('Database error:', err);
    res.status(500).json({ error: 'Database error' });
  }
});

// PATCH: Update kehadiran
router.patch('/:slug/kehadiran', async (req, res) => {
  try {
    const { hadir, jumlah_real } = req.body;
    const { slug } = req.params;

    const updateSql = `UPDATE invitations SET attendance = ?, real_qty = ? WHERE slug = ?`;
    await db.query(updateSql, [hadir, jumlah_real, slug]);

    const selectSql = `SELECT attendance, qrcode FROM invitations WHERE slug = ? LIMIT 1`;
    const [rows] = await db.query(selectSql, [slug]);

    if (rows.length === 0) {
      return res.status(404).json({ error: 'Undangan tidak ditemukan' });
    }

    res.json({
      message: 'Kehadiran berhasil dikonfirmasi',
      attendance: rows[0].attendance,
      qrcode: rows[0].qrcode
    });
  } catch (err) {
    console.error('Error updating attendance:', err);
    res.status(500).json({ error: 'Gagal mengupdate kehadiran' });
  }
});

export default router;
