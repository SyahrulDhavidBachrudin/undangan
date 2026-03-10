import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Send from '../assets/img/send.svg'

const Section6 = () => {
  const [guestId, setGuestId] = useState(2); // ID tamu dari login atau localStorage
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([]);

  // Ambil komentar
  const fetchMessages = async () => {
    try {
      const res = await axios.get('http://localhost:8081/api/messages');
      setMessages(res.data);
    } catch (err) {
      console.error('Gagal ambil pesan:', err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!message.trim()) return;

    try {
      await axios.post('http://localhost:8081/api/messages', {
        invitation_id: guestId,
        message,
      });
      setMessage('');
      fetchMessages();
    } catch (err) {
      console.error('Gagal kirim pesan:', err);
    }
  };

  useEffect(() => {
    fetchMessages();
  }, []);

  // Group pesan berdasarkan tanggal
  const groupByDate = () => {
    const grouped = {};
    messages.forEach((msg) => {
      const date = new Date(msg.created_at).toLocaleDateString();
      if (!grouped[date]) grouped[date] = [];
      grouped[date].push(msg);
    });
    return grouped;
  };

  const formatDateWithDay = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('id-ID', {
      weekday: 'long', // Sabtu
      day: 'numeric',
      month: 'long',   // Mei
      year: 'numeric'
    });
  };

  const groupedMessages = groupByDate();

  return (
    <div className='bg-black text-white max-w-md p-5 md:p-12 mt-4'>
      <div className='max-w-md mx-auto rounded-2xl overflow-hidden shadow-lg border border-white/40 p-6'>
        <h1 className='text-6xl font-spicyrice'>Kirim Kata <br /><span className='text-2xl align-middle font-dmsans'>&</span> Kirim Doa </h1>
        <p className='text-sm font-dmsans mt-2 text-[#8D8D93]'>Silahkan sampaikan pesan, kesan, dan/atau <br />harapan untuk kami~</p>

        <div className="space-y-8 my-4 max-h-80 overflow-y-auto">
          {Object.entries(groupedMessages).map(([date, msgs]) => (
            <div key={date}>
              <div className="text-center text-sm text-gray-400 my-2">{formatDateWithDay(date)}</div>
              {msgs.map(msg => (
                <div key={msg.id} className="mb-3 p-3 bg-[#1C1C1E] rounded-xl text-white">
                  <div className="flex justify-between text-xs mb-1 text-gray-400">
                    <span>{msg.guest_name} · {msg.attendance_status || 'Tidak diketahui'}</span>
                    <span>{new Date(msg.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                  </div>
                  <p className="text-sm text-gray-100">{msg.message}</p>
                </div>
              ))}
            </div>
          ))}
        </div>

        <form className="mt-4" onSubmit={handleSubmit}>
          <div className="flex items-center bg-gray-800 rounded-full px-3">
            <input
              className="w-full bg-transparent p-2 text-white placeholder-gray-400 focus:outline-none"
              type="text"
              placeholder="Tuliskan saja di sini..."
              value={message}
              onChange={e => setMessage(e.target.value)}
            />
            <button type="submit" className="ml-2 w-8 h-8 rounded-full bg-blue-700 flex items-center justify-center">
              <img src={Send} alt="Kirim" className="w-10 h-10" />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Section6;
