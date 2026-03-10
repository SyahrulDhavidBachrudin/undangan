import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import MenuIcon from '../assets/icon/menu.svg';
import P from '../assets/icon/149.svg';

export default function Header({ onProfileClick }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [timeLeft, setTimeLeft] = useState({});
  const navigate = useNavigate();

  const targetDate = new Date('2025-08-30T00:00:00'); // 💍 Tanggal pernikahan

  useEffect(() => {
    const updateCountdown = () => {
      const now = new Date();
      const diff = targetDate - now;

      if (diff <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }

      const seconds = Math.floor((diff / 1000) % 60);
      const minutes = Math.floor((diff / 1000 / 60) % 60);
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const totalDays = Math.floor(diff / (1000 * 60 * 60 * 24));

      // Hitung bulan dan hari kasar (approximate)
      const months = Math.floor(totalDays / 30);
      const days = totalDays % 30;

      setTimeLeft({ months, days, hours, minutes, seconds });
    };

    updateCountdown();
    const timer = setInterval(updateCountdown, 1000);

    return () => clearInterval(timer); // Cleanup saat unmount
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('userRole');
    sessionStorage.removeItem('token');
    sessionStorage.removeItem('userRole');
    navigate('/');
  };

  return (
    <>
      <header className="relative max-w-3xl bg-gradient-to-b from-[#0f124b] to-black text-white rounded-b-2xl shadow-lg px-8 py-4 space-y-4">
        {/* Top Bar */}
        <div className='flex justify-between items-center text-sm font-dmsans'>
          <button
            className="flex items-center gap-2 text-[#0381FE]"
            onClick={() => setSidebarOpen(!sidebarOpen)}
          >
            <img src={MenuIcon} alt="Menu" className="w-5 h-5" />
            <span>Menu</span>
          </button>

          <div className='flex items-center gap-4'>
            <h1 className="text-3xl font-extrabold tracking-wider font-spicyrice">RAYA RAYU</h1>
            <p>Guest Book</p>
          </div>

          <button className="text-[#0381FE] font-dmsans">scan QR code</button>
        </div>

        {/* Content Block */}
        <div className="flex justify-between items-center py-4 mx-auto">
          <div className="flex items-center gap-4">
            <div className="w-[98px] h-[90px] cursor-pointer" onClick={onProfileClick}>
              <img src={P} alt="Pengantin" className="w-full h-full" />
            </div>
            <div className="space-y-0">
              <p className="text-[11px] text-[#FFFFFFB2] font-dmsans">The Wedding Of</p>
              <h2 className="text-[50px] leading-none font-spicyrice">
                Nadya<br /><span className='font-dmsans text-[30px] align-middle'>&</span> Andra
              </h2>
              <p className="text-[8px] font-dmsans text-gray-300">30 Agustus 2025</p>
              <p className="text-[12px] font-dmsans text-white font-semibold">
                {timeLeft.months} Bulan <span className="font-bold">{timeLeft.days}</span> Hari{" "}
              </p>
            </div>
          </div>

          <div className="w-[260px] h-[145px] bg-gradient-to-b from-[#4db5ff] to-[#2a85ff] rounded-2xl"></div>
        </div>
      </header>

      {/* Sidebar */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-40 flex">
          <div
            className="fixed inset-0 bg-black bg-opacity-40"
            onClick={() => setSidebarOpen(false)}
          ></div>

          <div className="relative z-50 w-64 bg-white text-black shadow-xl p-6">
            <h2 className="text-lg font-bold mb-4">Menu</h2>
            <button
              className="w-full bg-red-500 text-white py-2 px-4 rounded hover:bg-red-600 transition"
              onClick={handleLogout}
            >
              Logout
            </button>
          </div>
        </div>
      )}
    </>
  );
}