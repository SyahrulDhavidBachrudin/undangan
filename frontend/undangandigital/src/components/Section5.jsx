import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import bg from "../assets/img/BG_Countdown.jpg";

const Section5 = () => {
  const { slug } = useParams();
  const weddingDate = new Date('2025-08-30T09:00:00');

  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [qrcode, setQrcode] = useState('');
  const [attendance, setAttendance] = useState('Belum Konfirmasi');
  const [loading, setLoading] = useState(false);
  const [showConfirmPopup, setShowConfirmPopup] = useState(false);
  const [jumlahHadir, setJumlahHadir] = useState(1);
  const [showQrPopup, setShowQrPopup] = useState(false);

  const fetchData = async (slugParam) => {
    try {
      const res = await axios.get(`http://localhost:8081/api/invitations/${slugParam}`);
      const status = res.data.attendance || 'Belum Konfirmasi';
      setAttendance(status);
      setQrcode(res.data.qrcode || '');
      setJumlahHadir(res.data.jumlah_real || 1);
      if (status === 'Hadir') setShowQrPopup(true);
    } catch (err) {
      console.error('Gagal mengambil data undangan:', err);
    }
  };

  useEffect(() => {
    if (slug) fetchData(slug);

    const timer = setInterval(() => {
      const now = new Date();
      const diff = weddingDate - now;
      if (diff <= 0) return clearInterval(timer);

      setTimeLeft({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((diff / (1000 * 60)) % 60),
        seconds: Math.floor((diff / 1000) % 60),
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [slug]);

  const handleSaveAttendance = async () => {
    if (!slug || loading) return;
    setLoading(true);

    try {
      const res = await axios.patch(`http://localhost:8081/api/invitations/${slug}/kehadiran`, {
        hadir: 'Hadir',
        jumlah_real: jumlahHadir
      });

      // langsung dari response PATCH
      setAttendance(res.data.attendance);
      setQrcode(res.data.qrcode);
      setShowConfirmPopup(false);
      setShowQrPopup(true);
    } catch (err) {
      console.error(err);
      alert('Gagal menyimpan konfirmasi.');
    }

    setLoading(false);
  };

  const handleTidakHadir = async () => {
    if (!slug || loading) return;
    setLoading(true);

    try {
      await axios.patch(`http://localhost:8081/api/invitations/${slug}/kehadiran`, {
        hadir: 'Tidak Hadir',
        jumlah_real: 0
      });
      setAttendance('Tidak Hadir');
      setQrcode('');
      setShowQrPopup(false);
      alert('Terima kasih atas konfirmasinya.');
    } catch (err) {
      console.error(err);
      alert('Gagal menyimpan konfirmasi.');
    }

    setLoading(false);
  };

  return (
    <div className="bg-black text-white max-w-md p-5 md:p-12 relative">
      {/* Countdown */}
      <div className="rounded-xl overflow-hidden shadow-lg border border-white/40">
        <div className="relative">
          <img src={bg} alt="Background Countdown" className="w-full h-full object-cover opacity-80" />
          <div className="absolute inset-0 top-8 flex items-center justify-center">
            {['Hari', 'Jam', 'Menit', 'Detik'].map((label, i) => {
              const value = [timeLeft.days, timeLeft.hours, timeLeft.minutes, timeLeft.seconds][i];
              return (
                <div key={i} className="flex items-center">
                  <div className="flex flex-col items-center px-4">
                    <p className="text-[45px] font-medium">{String(value).padStart(2, '0')}</p>
                    <span className="text-sm">{label}</span>
                  </div>
                  {i !== 3 && <div className="h-12 border-l border-white"></div>}
                </div>
              );
            })}
          </div>
          <div className="absolute inset-0 top-[350px] p-8">
            <p className="text-[27px] md:text-xl font-semibold leading-none">
              Kami ingin kamu hadir <br /> dalam perayaan ini. <br /> Mari reservasi?
            </p>
          </div>
        </div>
      </div>

      {/* Tombol Aksi */}
      <div className="bg-[#0F0E83] text-white px-4 py-4 flex items-center justify-center gap-4 rounded-xl border border-white/40 mt-4">
        <button
          className="bg-white text-black font-semibold px-6 py-2 rounded-xl"
          onClick={() => setShowConfirmPopup(true)}
        >
          Ya, hadir
        </button>
        <button
          className="border border-white px-6 py-2 rounded-xl"
          onClick={handleTidakHadir}
        >
          Tidak hadir
        </button>
      </div>

      {/* Popup Konfirmasi */}
      {showConfirmPopup && (
        <div className="fixed inset-0 z-50 bg-black bg-opacity-60 flex justify-center items-center">
          <div className="bg-[#0F0E83] rounded-2xl p-6 w-[90%] max-w-sm text-white relative">
            <button className="absolute top-3 right-4 text-xl" onClick={() => setShowConfirmPopup(false)}>×</button>
            <p className="mb-4 font-semibold">Bersama siapa kamu akan hadir nanti?</p>
            <div className="flex gap-3 mb-4">
              {[1, 2].map(jumlah => (
                <button
                  key={jumlah}
                  className={`flex-1 p-4 rounded-xl border ${jumlahHadir === jumlah ? 'bg-white text-[#0F0E83]' : 'bg-[#1C1B99]'}`}
                  onClick={() => setJumlahHadir(jumlah)}
                >
                  <p className="text-sm">Datang</p>
                  <strong>{jumlah === 1 ? 'Sendiri' : 'Berdua'}</strong>
                </button>
              ))}
            </div>
            <button
              className="bg-white text-[#0F0E83] font-bold w-full py-2 rounded-xl"
              onClick={handleSaveAttendance}
              disabled={loading}
            >
              {loading ? 'Menyimpan...' : 'Simpan'}
            </button>
          </div>
        </div>
      )}

      {/* Popup QR */}
      {showQrPopup && (
        <div className="fixed inset-0 z-50 bg-black bg-opacity-60 flex justify-center items-center">
          <div className="bg-[#0F0E83] rounded-2xl p-6 w-[90%] max-w-sm text-white relative">
            <button className="absolute top-3 right-4 text-xl" onClick={() => setShowQrPopup(false)}>×</button>
            <p className="font-semibold mb-4">Tunjukkan QR Code ini pada staf di meja penerima tamu</p>
            {qrcode ? (
              <img src={qrcode} alt="QR Code" className="w-52 h-52 mx-auto rounded border" />
            ) : (
              <p className="text-sm italic text-gray-400">QR Code sedang diproses...</p>
            )}
            <div className="bg-white text-[#0F0E83] text-sm px-4 py-2 mt-4 rounded-lg flex justify-between items-center">
              <span>QR Code untuk <strong>{jumlahHadir} Orang</strong></span>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24"
                   stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                   d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20v-2a3 3 0 00-5.356-1.857M12 12a5 5 0 100-10 5 5 0 000 10z" /></svg>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Section5;
