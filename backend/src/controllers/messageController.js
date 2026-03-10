import db from '../config/db.js';

export const getAllMessages = async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT 
        m.id, 
        m.message, 
        m.created_at, 
        m.invitation_id, 
        i.name AS guest_name,
        i.attendance AS attendance_status
      FROM messages m
      JOIN invitations i ON m.invitation_id = i.id
      ORDER BY m.created_at DESC
    `);

    res.json(rows);
  } catch (err) {
    console.error('❌ Error di getAllMessages:', err);
    res.status(500).json({ message: 'Gagal mengambil pesan', error: err.message });
  }
};



export const getMessageById = async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT 
        m.id, 
        m.message, 
        m.created_at, 
        m.invitation_id, 
        i.name AS guest_name,
        i.attendance AS attendance_status
      FROM messages m
      JOIN invitations i ON m.invitation_id = i.id
      WHERE m.id = ?
    `, [req.params.id]);

    if (rows.length === 0) {
      return res.status(404).json({ message: 'Pesan tidak ditemukan' });
    }

    res.json(rows[0]);
  } catch (err) {
    console.error('❌ Error di getMessageById:', err);
    res.status(500).json({ message: 'Gagal mengambil pesan', error: err.message });
  }
};



// ➕ CREATE pesan baru
export const createMessage = async (req, res) => {
  const { invitation_id, message } = req.body;

  if (!invitation_id || !message) {
    return res.status(400).json({ message: 'Semua field wajib diisi' });
  }

  try {
    const [result] = await db.query(
      'INSERT INTO messages (invitation_id, message) VALUES (?, ?)',
      [invitation_id, message]
    );

    res.status(201).json({ message: 'Pesan berhasil dikirim', id: result.insertId });
  } catch (err) {
    console.error('❌ Error di createMessage:', err);
    res.status(500).json({ message: 'Gagal menyimpan pesan', error: err.message });
  }
};
