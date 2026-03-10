import express from "express";
import db from "../config/db.js";

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const [totalRows] = await db.query("SELECT COUNT(*) AS total FROM invitations");
    const [digitalRows] = await db.query("SELECT COUNT(*) AS digital FROM invitations WHERE type = 'digital'");
    const [cetakRows] = await db.query("SELECT COUNT(*) AS cetak FROM invitations WHERE type = 'cetak'");
    const [hadirRows] = await db.query("SELECT COUNT(*) AS hadir FROM invitations WHERE attendance = 'hadir'");
    const [tidakHadirRows] = await db.query("SELECT COUNT(*) AS tidak_hadir FROM invitations WHERE attendance = 'tidak hadir'");
    const [belumRows] = await db.query("SELECT COUNT(*) AS belum FROM invitations WHERE attendance IS NULL OR attendance = ''");
    const [estimasiRows] = await db.query("SELECT SUM(qty) AS estimasi FROM invitations");

    res.json({
      total: totalRows[0].total,
      digital: digitalRows[0].digital,
      cetak: cetakRows[0].cetak,
      confirmed: {
        hadir: hadirRows[0].hadir,
        tidak_hadir: tidakHadirRows[0].tidak_hadir,
        belum_konfirmasi: belumRows[0].belum,
      },
      estimasi_tamu: estimasiRows[0].estimasi || 0,
    });
  } catch (err) {
    console.error("Gagal mengambil summary:", err);
    res.status(500).json({ error: "Gagal mengambil data summary" });
  }
});

export default router;
