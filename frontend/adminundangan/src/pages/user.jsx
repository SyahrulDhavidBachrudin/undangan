import { useState, useEffect } from "react";
import axios from "axios";
import Header from "../components/header";
import SummaryCard from "../components/summarycard";
import CategoryCard from "../components/category";
import InvitationList from "../components/invitationlist";

const User = () => {
  const [summary, setSummary] = useState(null);
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    const fetchAll = async () => {
      await fetchSummary();
      await fetchCategories();
    };
    fetchAll();
  }, []);

  const fetchSummary = async () => {
    try {
      const token = localStorage.getItem("token") || sessionStorage.getItem("token");
      const res = await axios.get("http://localhost:8081/api/summary", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setSummary(res.data);
    } catch (err) {
      console.error("Gagal memuat data summary:", err);
    }
  };

  const fetchCategories = async () => {
    try {
      const token = localStorage.getItem("token") || sessionStorage.getItem("token");
      const res = await axios.get("http://localhost:8081/api/categories", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setCategories(res.data);
    } catch (err) {
      console.error("Gagal memuat kategori:", err);
    }
  };

  return (
    <div className="bg-black text-white min-h-screen font-sans">
      <div className="max-w-[835px] mx-auto px-4 sm:px-8 py-6">
        <Header role="usher" />

        <main className="space-y-6">
          {/* SUMMARY */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 min-h-[215px]">
            <SummaryCard
              title="Total Undangan"
              number={summary?.total ?? 0}
              digital={summary?.digital ?? 0}
              cetak={summary?.cetak ?? 0}
              type="total"
            />
            <SummaryCard
              title="Terkonfirmasi Hadir"
              number={(summary?.confirmed?.hadir ?? 0) + (summary?.confirmed?.tidak_hadir ?? 0)}
              hadir={summary?.confirmed?.hadir ?? 0}
              tidakHadir={summary?.confirmed?.tidak_hadir ?? 0}
              belumKonfirmasi={summary?.confirmed?.belum_konfirmasi ?? 0}
              estimasiTamu={summary?.estimasi_tamu ?? 0}
              type="terkonfirmasi"
            />
          </div>

          {/* KATEGORI */}
          <div className="space-y-2">
            <h2 className="text-[15px] font-semibold text-white">Kategori Undangan</h2>
            <div className="grid grid-cols-6 gap-2">
              {categories.map((cat, i) => (
                <div
                  key={i}
                  className={
                    categories.length === 1 ? "col-span-6" :
                    categories.length === 2 ? "col-span-3" :
                    "col-span-2"
                  }
                >
                  <CategoryCard 
                    title={cat.name} 
                    count={cat.total_guests} 
                    className="bg-[#0381FE]"   
                    textColorClass="text-white" 
                    subTextColorClass="text-white"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* LIST UNDANGAN */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <InvitationList
              title="Undangan Cetak"
              type="cetak"
              showAddButton={false}
              showFilters={false}
              showFooter={true}
            />
            <InvitationList
              title="Undangan Digital"
              type="digital"
              showAddButton={false}
              showFilters={false}
              showFooter={true}
            />
          </div>
        </main>

        <footer className="bg-[#0d0d40] text-xs text-white py-2 px-4 text-center">
          A project by © 2025 Raya Rayu — Developed by Dwi A. Maulana
        </footer>
      </div>
    </div>
  );
};

export default User;
