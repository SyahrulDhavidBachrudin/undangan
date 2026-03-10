import React, { useEffect, useState } from 'react';
import axios from 'axios';
import icon1 from '../assets/img/burger_bar.svg'
import love from '../assets/img/love_fire.svg'
import image1 from '../assets/img/BG_Cover.jpg'
import { useParams } from 'react-router-dom';

function Section1() {
  const [name, setName] = useState('Tamu Undangan');
  const { slug } = useParams();

useEffect(() => {
  if (slug) {
    axios.get(`http://localhost:8081/api/invitations/${slug}`)
      .then(res => setName(res.data.name))
      .catch(() => setName('Tamu Undangan'));
  }
}, [slug]);

  return (
    <div className='bg-black text-white max-w-md p-5 md:p-12'>
      <div className='pt-8'>
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <p className="text-gray-400">Halo,</p>
            <h1 className="text-xl font-bold">{name}</h1>
          </div>
          <button>
            <img src={icon1} alt="Menu" />
          </button>
        </div>

        {/* Card */}
        <div className="relative w-full max-w-md mx-auto rounded-2xl overflow-hidden shadow-lg mt-8 border border-white/40">
          <div className="relative">
            <img src={image1} alt="Background" />
            {/* Teks di atas gambar */}
            <div className="absolute top-7 flex flex-col justify-center px-4 text-white">
              <h1 className="text-4xl font-bold font-spicyrice">Nadya<br />& Andra</h1>
              <p className="mt-36 text-base">
                Lewat undangan ini, kami ingin kamu<br /> menjadi bagian dari:
              </p>
              <h2 className="text-[63px] font-spicyrice font-extrabold text-justify leading-none tracking-wide">
                RAYA RAYU ASMARA
              </h2>
            </div>
          </div>

          {/* Lokasi & Tanggal */}
          <div className="bg-[#0F0E83] text-white px-4 py-4 rounded-b-2xl">
            <div className="flex items-center gap-4">
              <img src={love} alt="love" className='w-12' />
              <div className="flex-1">
                <p className="text-sm text-white opacity-50">Bandung</p>
                <p className="text-md font-bold leading-tight">30 Agustus 2025</p>
                <p className="text-sm text-white opacity-50">Ballroom Kartika Sari</p>
              </div>
              <button className="bg-white text-indigo-800 text-sm font-semibold px-4 py-2 rounded-full hover:bg-indigo-100">
                Reservasi
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Section1;
