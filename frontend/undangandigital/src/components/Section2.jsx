import React, { useState } from 'react'
import nadia from '../assets/img/Nadya.jpg'
import andra from '../assets/img/Andra.jpg'
import plus from '../assets/img/plus.svg'
import closeIcon from '../assets/img/close.svg'

const Section2 = () => {
  const [showDetail1, setShowDetail1] = useState(false);
  const [showDetail2, setShowDetail2] = useState(false);

  return (
    <div className='bg-black text-white max-w-md p-5 md:p-12'>
      <div className='pt-5'>
        <h1 className='text-3xl font-spicyrice text-justify'>
          Dua Pekerja Dunia Kreatif Merayakan Pernikahan!
        </h1>
        <p className='mt-2 text-sm font-dmsans text-[#8D8D93]'>
          Ditulis dan disutradarai oleh Sang Pencipta, inilah dua lakon utama dari cerita menuju selamanya:
        </p>
        <div className='flex justify-center gap-5 mt-6'>

          {/* {nadia image} */}
          <div className="relative rounded-xl overflow-hidden">
            {/* Gambar */}
            <img
              src={nadia}
              alt="Nadia"
              className="w-full h-full object-cover"
            />

            {/* Overlay gradasi */}
            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-t from-[#0F0E83] via-transparent to-transparent opacity-90">

              {/* Tombol kanan atas */}
              <div className="absolute top-3 right-3 z-20">
                {!showDetail1 ? (
                  <button onClick={() => setShowDetail1(true)}>
                    <img src={plus} alt="Toggle Detail" />
                  </button>
                ) : (
                  <button onClick={() => setShowDetail1(false)}>
                    <img src={closeIcon} alt="Close Detail" />
                  </button>
                )}
              </div>

              {/* Konten */}
              <div className="absolute bottom-3 left-3 text-white">
                {!showDetail1 ? (
                  <>
                    <h1 className="text-2xl font-spicyrice leading-none">
                      Nadya <br /> A. Faatihah
                    </h1>
                    <p className="text-sm font-dmsans mt-1">Copywriter</p>
                  </>
                ) : (
                  <div className='absolute bg-[#0F0E83] h-72 w-44 -top-64 -left-3 p-5 rounded-xl shadow-lg'>
                    <h1 className="text-xl font-bold font-dmsans leading-tight">
                      Nadya & Andra
                    </h1>
                    <p className="text-sm mt-1">Putri & Putra dari</p>
                    <p className="text-sm font-light mt-1">
                      Bapak Abdul Faatih & Ibu Nur Aisyah<br />
                      Bapak Rahmat Hidayat & Ibu Lina Yuliani
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* {nadia image} */}
          <div className="relative rounded-xl overflow-hidden">
            {/* Gambar */}
            <img
              src={andra}
              alt="Andra"
              className="w-full h-full object-cover"
            />

            {/* Overlay gradasi */}
            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-t from-[#0F0E83] via-transparent to-transparent opacity-90">

              {/* Tombol kanan atas */}
              <div className="absolute top-3 right-3 z-20">
                {!showDetail2 ? (
                  <button onClick={() => setShowDetail2(true)}>
                    <img src={plus} alt="Toggle Detail" />
                  </button>
                ) : (
                  <button onClick={() => setShowDetail2(false)}>
                    <img src={closeIcon} alt="Close Detail" />
                  </button>
                )}
              </div>

              {/* Konten */}
              <div className="absolute bottom-3 left-3 text-white">
                {!showDetail2 ? (
                  <>
                    <h1 className="text-2xl font-spicyrice leading-none">
                      Andra <br /> Gembara P.
                    </h1>
                    <p className="text-sm font-dmsans mt-1">Graphic Designer</p>
                  </>
                ) : (
                  <div className='absolute bg-[#0F0E83] h-72 w-44 -top-64 -left-3 p-5 rounded-xl shadow-lg'>
                    <h1 className="text-xl font-bold font-dmsans leading-tight">
                      Nadya & Andra
                    </h1>
                    <p className="text-sm mt-1">Putri & Putra dari</p>
                    <p className="text-sm font-light mt-1">
                      Bapak Abdul Faatih & Ibu Nur Aisyah<br />
                      Bapak Rahmat Hidayat & Ibu Lina Yuliani
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
        {/* {quotes} */}
        <div className='border border-white border-opacity-40 p-4 rounded-2xl mt-16 mb-12'>
          <h1 className='text-2xl font-spicyrice'>Sipnosis:</h1>
          <p className='-mt-2 mb-2 opacity-40'>_____________________________________</p>
          <p className='text-sm font-dmsans'>
            "Dan di antara tanda-tanda (kebesaran)-Nya ialah Dia menciptakan pasangan-pasangan
            untukmu dari jenismu sendiri, agar kamu cenderung dan merasa tenteram kepadanya, dan Dia menjadikan di antaramu rasa kasih dan sayang."
          </p>
          <p className='-mt-2 mb-2 opacity-40'>_____________________________________</p>
          <p className='text-base font-dmsans'>(QS.Ar Rum:21)</p>
        </div>
      </div>
    </div>
  )
}

export default Section2