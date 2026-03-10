// Category.jsx

export default function Category({ title, count, className = '', titleColorClass = '', textColorClass = 'text-[#B4D9FF]', subTextColorClass = 'text-[#9f9f9f]' }) {
  return (
    <div className={`rounded-xl p-4 w-full font-dmsans text-[13px] ${className}`}>
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-1">
          <h2 className={`text-[15px] font-medium ${titleColorClass}`}>{title}</h2>
        </div>
        <span className={`text-[13px] ${subTextColorClass}`}>Lihat &gt;</span>
      </div>
      <div className="mt-3">
        <span className={`font-bold text-[22px] ${textColorClass}`}>{count}</span>
        <span className={`ml-1 ${subTextColorClass}`}>{title === 'Keluarga' ? 'Tamu' : 'Undangan'}</span>
      </div>
    </div>
  );
}
