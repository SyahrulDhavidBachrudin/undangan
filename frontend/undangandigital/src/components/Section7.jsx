import React, { useState } from 'react';
import gift from '../assets/img/gift.svg';
import love_fire2 from '../assets/img/love_fire2.svg';

const Section7 = () => {
  const [showDetail, setShowDetail] = useState(false);

  return (
    <div className='bg-black text-white max-w-md p-5 md:p-12 mt-4'>
      <div className='relative max-w-md bg-[#0F0E83] min-h-[221px] p-6 rounded-2xl'>
        {/* Header */}
        <div className='absolute top-6 left-6 flex items-center gap-2 text-sm font-dmsans'>
          <img src={love_fire2} alt="Love Fire Icon" className="w-5 h-5" />
          <h1 className='font-medium'>Titip Gift (Optional)</h1>
        </div>

        {/* Content */}
        <div className='flex justify-center items-center h-full'>
          {!showDetail ? (
            <button onClick={() => setShowDetail(true)} className='mt-10'>
              <img src={gift} alt="Open Gift Detail" />
            </button>
          ) : (
            <div className='mt-10 text-center'>
              <p className='text-sm text-white/80 mb-4'>
                Terima kasih atas niat baikmu. Jika ingin menitipkan hadiah, silakan hubungi kami melalui kontak yang tersedia.
              </p>
              <button
                onClick={() => setShowDetail(false)}
                className='mt-2 text-xs underline text-white/60 hover:text-white'
              >
                Sembunyikan
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Section7;
