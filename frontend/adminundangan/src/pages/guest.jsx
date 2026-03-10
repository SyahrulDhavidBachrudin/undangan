import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import axios from "axios";
import copyIcon from "../assets/icon/copy.svg";
import whatsappIcon from "../assets/icon/whatsapp.svg";

export default function GuestListPage() {
    const [guests, setGuests] = useState([]);
    const [categories, setCategories] = useState([]);
    const [selectedCategories, setSelectedCategories] = useState([]);
    const [search, setSearch] = useState("");
    const [rsvpFilter, setRsvpFilter] = useState("");
    const [filteredGuests, setFilteredGuests] = useState([]);
    const [pagination, setPagination] = useState({ page: 1, perPage: 20 });

    const location = useLocation();

    useEffect(() => {
        fetchGuests();
    }, []);

    useEffect(() => {
        const query = new URLSearchParams(location.search);
        const filter = query.get("filter");

        if (filter === "confirmed" || filter === "hadir") {
            setRsvpFilter("Hadir");
        } else if (filter === "tidak-hadir") {
            setRsvpFilter("Tidak Hadir");
        } else if (filter === "belum-konfirmasi") {
            setRsvpFilter("Belum Konfirmasi");
        } else {
            setRsvpFilter("");
        }
    }, [location.search]);

    useEffect(() => {
        filterGuests();
    }, [search, selectedCategories, rsvpFilter, guests, pagination.page]);

    const fetchGuests = async () => {
        const token = localStorage.getItem("token") || sessionStorage.getItem("token");
        try {
            const res = await axios.get("http://localhost:8081/api/guest", {
                headers: { Authorization: `Bearer ${token}` },
            });
            const guestData = res.data;
            const uniqueCategories = [...new Set(guestData.map(g => g.kategori).filter(Boolean))];

            setGuests(guestData);
            setCategories(uniqueCategories);
        } catch (error) {
            console.error("❌ Error fetching guests:", error);
        }
    };

    const filterGuests = () => {
        let filtered = guests;

        if (search.trim()) {
            filtered = filtered.filter((g) =>
                g.nama.toLowerCase().includes(search.toLowerCase())
            );
        }

        if (selectedCategories.length > 0) {
            filtered = filtered.filter((g) =>
                selectedCategories.includes(g.kategori)
            );
        }

        if (rsvpFilter) {
            filtered = filtered.filter((g) =>
                (g.rsvp || "").toLowerCase() === rsvpFilter.toLowerCase()
            );
        }

        setFilteredGuests(filtered);
    };

    const toggleCategory = (cat) => {
        setSelectedCategories((prev) =>
            prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]
        );
    };

    const handleRSVPFilter = (status) => {
        setRsvpFilter(rsvpFilter === status ? "" : status);
        setSelectedCategories([]);
        setSearch("");
    };

    const handleCopy = (link) => {
        navigator.clipboard.writeText(link || "");
        alert("Link undangan berhasil disalin!");
    };

    const handleWhatsApp = (link) => {
        const message = `Hai! Ini undangan untukmu 😊\n\n${link}`;
        window.open(`https://wa.me/?text=${encodeURIComponent(message)}`, "_blank");
    };

    const paginatedGuests = filteredGuests.slice(
        (pagination.page - 1) * pagination.perPage,
        pagination.page * pagination.perPage
    );

    const total = guests.length;
    const confirmed = guests.filter(g => (g.rsvp || "").toLowerCase() === "hadir").length;
    const checkIn = guests.filter(g => g.checkin).length;
    const totalQty = guests.reduce((acc, g) => acc + (g.qty || 0), 0);

    return (
        <div className="bg-black text-white min-h-screen p-6 font-dmsans">
            <div className="max-w-6xl mx-auto space-y-6">
                <header className="flex justify-between items-center">
                    <h1 className="text-2xl font-bold">Daftar Undangan</h1>
                    <button className="bg-[#0d0d40] text-white px-4 py-1 rounded text-sm border border-[#3a3a3c]">
                        Scan QR Code
                    </button>
                </header>

                {/* Summary Cards */}
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3 text-center text-sm">
                    <Card title="Total" value={total} unit="Undangan" onClick={() => setRsvpFilter("")} />
                    <Card title="Terkonfirmasi" value={confirmed} unit="Undangan" onClick={() => handleRSVPFilter("Hadir")} />
                    <Card title="Hadir" value={confirmed} unit="Undangan" onClick={() => handleRSVPFilter("Hadir")} />
                    <Card title="Estimasi Tamu" value={totalQty} unit="Orang" />
                    <Card title="Checked-In" value={checkIn} unit="Undangan" />
                    <Card title="Total Tamu" value={totalQty} unit="Orang" />
                </div>

                {/* Filters */}
                <div className="flex flex-wrap gap-2 items-center">
                    <div className="flex items-center bg-[#1c1c1e] rounded px-3 py-1">
                        <input
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Search"
                            className="bg-transparent text-sm text-white focus:outline-none"
                        />
                    </div>

                    {["Hadir", "Tidak Hadir", "Belum Konfirmasi"].map((status) => (
                        <button
                            key={status}
                            onClick={() => handleRSVPFilter(status)}
                            className={`text-xs px-3 py-1 rounded-full border ${rsvpFilter === status
                                ? "bg-[#0d0d40] border-blue-500 text-blue-400"
                                : "border-[#3a3a3c] text-white"
                                }`}
                        >
                            {status}
                        </button>
                    ))}

                    {categories.map((cat) => (
                        <button
                            key={cat}
                            onClick={() => toggleCategory(cat)}
                            className={`text-xs px-3 py-1 rounded-full border ${selectedCategories.includes(cat)
                                ? "bg-[#0d0d40] border-blue-500 text-blue-400"
                                : "border-[#3a3a3c] text-white"
                                }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                {/* Table */}
                <div className="overflow-x-auto">
                    <table className="w-full text-sm mt-4">
                        <thead className="text-left border-b border-[#3a3a3c]">
                            <tr>
                                <th className="py-2">Name</th>
                                <th>Category</th>
                                <th>RSVP</th>
                                <th>Qty</th>
                                <th>Check-In</th>
                                <th>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {paginatedGuests.map((guest, i) => (
                                <tr key={i} className="border-b border-[#2c2c2e]">
                                    <td className="py-2 font-medium text-white">{guest.nama}</td>
                                    <td>
                                        <span className="text-xs bg-[#2c2c2e] px-2 py-1 rounded text-white">
                                            {guest.kategori}
                                        </span>
                                    </td>
                                    <td>{guest.rsvp}</td>
                                    <td>{guest.qty}</td>
                                    <td>{guest.checkin ? <span className="text-blue-400">✔</span> : ""}</td>
                                    <td className="flex gap-2 items-center text-white">
                                        <img
                                            src={whatsappIcon}
                                            alt="WhatsApp"
                                            className="w-4 h-4 cursor-pointer"
                                            onClick={() => handleWhatsApp(guest.linkUndangan)}
                                        />
                                        <img
                                            src={copyIcon}
                                            alt="Copy"
                                            className="w-4 h-4 cursor-pointer"
                                            onClick={() => handleCopy(guest.linkUndangan)}
                                        />
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Pagination */}
                <div className="text-xs text-gray-400 mt-4 flex justify-between items-center">
                    <span>
                        Showing {(pagination.page - 1) * pagination.perPage + 1} to{" "}
                        {Math.min(pagination.page * pagination.perPage, filteredGuests.length)} of {filteredGuests.length} entries
                    </span>
                    <div className="flex gap-1">
                        {[...Array(Math.ceil(filteredGuests.length / pagination.perPage)).keys()]
                            .slice(0, 5)
                            .map((n) => (
                                <button
                                    key={n}
                                    onClick={() => setPagination({ ...pagination, page: n + 1 })}
                                    className={`px-2 py-1 rounded ${pagination.page === n + 1 ? "bg-blue-600 text-white" : "bg-[#1c1c1e] text-white"
                                        }`}
                                >
                                    {n + 1}
                                </button>
                            ))}
                    </div>
                </div>
            </div>
        </div>
    );
}

function Card({ title, value, unit, onClick }) {
    return (
        <div
            onClick={onClick}
            className="cursor-pointer bg-[#1c1c1e] rounded-xl p-3 hover:bg-[#2a2a2e]"
        >
            <h3 className="text-[13px] text-gray-400">{title}</h3>
            <p className="text-lg font-bold text-white">
                {value} <span className="text-sm font-normal">{unit}</span>
            </p>
        </div>
    );
}