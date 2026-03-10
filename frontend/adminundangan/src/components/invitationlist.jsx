import { useEffect, useState } from 'react';
import WhatsAppIcon from '../assets/icon/whatsapp.svg';

export default function InvitationList({
title,
type = 'cetak',
showAddButton = true,
showFilter = true,
showFooter = false,
showFilters = true
}) {
const [isOpen, setIsOpen] = useState(false);
const [guests, setGuests] = useState([]);
const [formData, setFormData] = useState({
from: '',
name: '',
category: '',
phone: '',
qty: 1,
type: type,
});

const categories = [
{ id: 1, label: 'Keluarga' },
{ id: 2, label: 'Teman' },
{ id: 3, label: 'Tetangga' },
{ id: 4, label: 'Sahabat' },
{ id: 5, label: 'Kolega' },
];

const getCategoryLabel = (id) => {
const found = categories.find((c) => c.id === Number(id));
return found ? found.label : 'Kategori Tidak Dikenal';
};

useEffect(() => {
const fetchGuests = async () => {
try {
  const res = await fetch(`http://localhost:8081/api/invitations?type=${type}`);
  const data = await res.json();
  setGuests(data);
} catch (err) {
  console.error('Gagal mengambil data tamu:', err);
}
};

fetchGuests();
}, [type, isOpen]);

const handleChange = (e) => {
const { name, value } = e.target;
setFormData((prev) => ({
...prev,
[name]: name === 'category' ? Number(value) : value,
}));
};

const handleQtyChange = (amount) => {
setFormData((prev) => ({
...prev,
qty: Math.max(1, prev.qty + amount),
}));
};

const handleSubmit = async (e) => {
if (e) e.preventDefault();
try {
const res = await fetch('http://localhost:8081/api/invitations', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(formData),
});
await res.json();
setIsOpen(false);
} catch (err) {
console.error(err);
}
};

return (
<div className="bg-[#1C1C1E] rounded-xl p-4 text-white font-dmsans">
<div className="flex justify-between items-center mb-2">
  <h3 className="text-sm font-semibold">{title}</h3>
  <span className="text-xs text-white">Lihat semua &gt;</span>
</div>

{showFilter && (
  <div className="text-xs text-[#A0A0A0] mb-3">
    {showFilters ? 'TERBARU > KELUARGA > TEMAN' : 'TERBARU >'}
  </div>
)}

<ul className="space-y-3 text-sm">
  {guests.length > 0 ? guests.map((item, index) => (
    <li key={item.slug || index} className="flex justify-between items-center">
      <div className="flex gap-2 items-start">
        <span className="text-[#ffffff] w-4">{index + 1}.</span>
        <div className="space-y-1">
          <p className="text-white font-medium text-sm">{item.name}</p>
          <div className="flex flex-wrap gap-1">
            <span className="px-2 py-0.5 text-xs text-white rounded-full bg-[#3a3a3c]">
              {getCategoryLabel(item.category)}
            </span>
            {item.type === 'digital' && (
              <span className="px-2 py-0.5 text-xs rounded-full bg-[#3a3a3c] text-white">
                {item.attendance || 'Belum Konfirmasi'}
              </span>
            )}
            <span className="px-2 py-0.5 text-xs rounded-full bg-[#3a3a3c] text-white">
              {item.status || 'Belum Check-in'}
            </span>
          </div>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <button
          onClick={() => {
            const phone = item.phone.replace(/^0/, '62');
            const message = `Halo ${item.name}, ini adalah undangan digital untuk Anda:\nhttp://192.168.1.239:5174/invite/${item.slug}`;
            const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
            window.open(url, '_blank');
          }}
          className="w-5 h-5"
        >
          <img src={WhatsAppIcon} alt="whatsapp" />
        </button>
        <button className="text-[#9f9f9f] text-xl">⋮</button>
      </div>
    </li>
  )) : (
    <p className="text-sm text-gray-400">Belum ada data undangan.</p>
  )}
</ul>

{showFooter && (
  <div className="flex justify-between text-[13px] text-[#9f9f9f] mt-4 border-t border-[#3a3a3c] pt-2">
    <span>40 Checked-In</span>
    <span className="font-semibold">Tersisa 10</span>
  </div>
)}

{showAddButton && (
  <button
    onClick={() => {
      setFormData({
        from: '',
        name: '',
        category: '',
        phone: '',
        qty: 1,
        type: type,
      });
      setIsOpen(true);
    }}
    className="w-full border border-[#3a3a3c] rounded-xl py-2 text-[#0381FE] text-[13px] mt-4"
  >
    + Tambah Undangan
  </button>
)}


{/* MODAL */}
{isOpen && (
  <div className="fixed inset-0 bg-black bg-opacity-60 flex justify-center items-center z-50">
    <div className="bg-[#1c1c1e] rounded-xl w-[90%] max-w-md text-white">
      <div className="flex justify-between items-center border-b border-[#3a3a3c] px-4 py-3">
        <button onClick={() => setIsOpen(false)} className="text-[#0381FE] text-sm">Back</button>
        <p className="font-bold text-sm">Tambah Undangan</p>
        <button onClick={handleSubmit} className="text-[#0381FE] text-sm">Done</button>
      </div>

      <form onSubmit={handleSubmit} className="p-4 space-y-4 text-sm">
        <div className="flex justify-between border-b border-[#3a3a3c] py-2">
          <span>Dari Mempelai</span>
          <input name="from" type="text" value={formData.from} onChange={handleChange} placeholder="Pilih Mempelai" className="bg-transparent text-right focus:outline-none w-1/2" required />
        </div>
        <div className="flex justify-between border-[#3a3a3c] py-2">
          <span>Nama</span>
          <input name="name" type="text" value={formData.name} onChange={handleChange} placeholder="Tulis Nama" className="bg-transparent text-right focus:outline-none w-1/2" required />
        </div>
        <div className="flex justify-between border-b border-[#3a3a3c] py-2">
          <span>Kategori</span>
          <select name="category" value={formData.category} onChange={handleChange} className="bg-transparent text-right w-1/2 focus:outline-none" required>
            <option value="">Pilih Kategori</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>{cat.label}</option>
            ))}
          </select>
        </div>
        <div className="flex justify-between border-b border-[#3a3a3c] py-2">
          <span>Nomor Tlp.</span>
          <input name="phone" type="text" value={formData.phone} onChange={handleChange} placeholder="Tulis No. Tlp. (+62)" className="bg-transparent text-right focus:outline-none w-1/2" required />
        </div>
        <div className="flex justify-between items-center border-b border-[#3a3a3c] py-2">
          <span>Qty</span>
          <div className="flex items-center gap-2 text-[#0381FE]">
            <button type="button" onClick={() => handleQtyChange(-1)} className="px-2 py-1 bg-[#2c2c2e] rounded">−</button>
            <span>{formData.qty}</span>
            <button type="button" onClick={() => handleQtyChange(1)} className="px-2 py-1 bg-[#2c2c2e] rounded">+</button>
          </div>
        </div>
        <div className="flex justify-between border-b border-[#3a3a3c] py-2">
          <span>Jenis Undangan</span>
          <span className="text-right text-[#0381FE]">{formData.type === 'cetak' ? 'Cetak' : 'Digital'}</span>
        </div>
      </form>
    </div>
  </div>
)}
</div>
);
}