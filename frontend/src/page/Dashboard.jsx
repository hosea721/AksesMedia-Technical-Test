import { useEffect, useState } from "react";
import { Search, LogIn, LogOut, Clock, Users, CheckCircle, XCircle } from "lucide-react";
import axios from "axios";




export default function Dashboard() {
  const [attendance, setAttendance] = useState([]);
  const [employeeId, setEmployeeId] = useState("");
  const [search, setSearch] = useState("");
  const [toast, setToast] = useState(null);
  const [error, setError] = useState("");

  const showToast = (message, type = "success") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

const handleAbsen = async (type) => {
  const id = employeeId.trim().toUpperCase();

  if (!id) {
    setError("Employee ID tidak boleh kosong.");
    return;
  }

  try {
    const res = await axios.post(
      "http://localhost:3000/attendance",
      {
        employee_id: id,
        type: type, // IN atau OUT
      }
    );

    setError("");
    setEmployeeId("");

    showToast(res.data.message || "Berhasil absen");

    // Refresh history setelah absen
    getReport();
  } catch (error) {
    if (error.response) {
      setError(error.response.data.message || "Terjadi kesalahan");
    } else {
      setError("Server tidak terhubung");
    }
  }
};

  // const filtered = attendance.filter(
  //   (a) =>
  //     a.name.toLowerCase().includes(search.toLowerCase()) ||
  //     a.date.includes(search)
  // );
const filtered = attendance
  useEffect(() => {
  getReport();
}, []);
const isLate = (timeIn) => {
  if (!timeIn) return false;

  const [hour, minute] = timeIn.split(":").map(Number);

  if (hour > 9) return true;
  if (hour === 9 && minute > 0) return true;

  return false;
};
const getReport = async () => {
  try {
    const res = await axios.get(
      "http://localhost:3000/attendance/report"
    );
    setAttendance(res.data);
  } catch (error) {
    console.error("Gagal ambil data:", error);
    setError("Gagal mengambil data dari server");
  }
};

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Toast */}
      {toast && (
        <div
          className={`fixed top-5 right-5 z-50 px-5 py-3 rounded-xl shadow-lg text-white text-sm font-medium transition-all duration-300 ${
            toast.type === "out" ? "bg-orange-500" : "bg-green-500"
          }`}
        >
          {toast.message}
        </div>
      )}

      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Dashboard Absensi</h1>
        <p className="text-sm text-gray-500 mt-1">
          {new Date().toLocaleDateString("id-ID", {
            weekday: "long", year: "numeric", month: "long", day: "numeric",
          })}
        </p>
      </div>



      {/* Form Absensi */}
      <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 mb-6">
        <h2 className="text-sm font-semibold text-gray-700 mb-4 flex items-center gap-2">
          <Clock size={16} className="text-indigo-500" /> Form Absensi
        </h2>
        <div className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            placeholder="Masukkan Employee ID (contoh: 1)"
            value={employeeId}
            onChange={(e) => {
              setEmployeeId(e.target.value);
              setError("");
            }}
            onKeyDown={(e) => e.key === "Enter" && handleAbsen("IN")}
            className="flex-1 border border-gray-200 rounded-xl px-4 py-2.5 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent"
          />
          <button
            onClick={() => handleAbsen("IN")}
            className="flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 text-white px-5 py-2.5 rounded-xl text-sm font-semibold transition-colors"
          >
            <LogIn size={16} /> Masuk
          </button>
          <button
            onClick={() => handleAbsen("OUT")}
            className="flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-600 text-white px-5 py-2.5 rounded-xl text-sm font-semibold transition-colors"
          >
            <LogOut size={16} /> Keluar
          </button>
        </div>
        {error && (
          <p className="mt-2 text-xs text-red-500 font-medium">{error}</p>
        )}
        <p className="mt-2 text-xs text-gray-400">
          ID tersedia: 1 – 4
        </p>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100">
        <div className="p-5 border-b border-gray-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <h2 className="text-sm font-semibold text-gray-700">Riwayat Absensi</h2>
          <div className="relative">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Cari nama, ID, atau tanggal..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-8 pr-4 py-2 border border-gray-200 rounded-xl text-sm text-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent w-64"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 text-gray-400 text-xs uppercase tracking-wide">
                <th className="text-left px-5 py-3 font-medium">Employee ID</th>
                <th className="text-left px-5 py-3 font-medium">Nama</th>
                <th className="text-left px-5 py-3 font-medium">Tanggal</th>
                <th className="text-left px-5 py-3 font-medium">Jam Masuk</th>
                <th className="text-left px-5 py-3 font-medium">Jam Keluar</th>
                <th className="text-left px-5 py-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={6} className="text-center py-10 text-gray-400 text-sm">
                    Tidak ada data ditemukan.
                  </td>
                </tr>
              ) : (
                filtered.map((a) => (
                  <tr key={a.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-5 py-3.5 font-mono text-indigo-600 font-medium text-xs">
                      {a.employee_id}
                    </td>
                    <td className="px-5 py-3.5 text-gray-700 font-medium">{a.Employee.name}</td>
                    <td className="px-5 py-3.5 text-gray-500">{a.date}</td>
                    <td className="px-5 py-3.5 text-gray-600">{a.time_in}</td>
                    <td className="px-5 py-3.5 text-gray-600">{a.time_out ?? "—"}</td>
                    <td className="px-5 py-3.5">
                      {isLate(a.time_in) ? (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-red-100 text-red-600">
                          <XCircle size={11} />
                          Terlambat
                        </span>
                      ) : (
                        <span
                          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold ${
                            a.status === "IN"
                              ? "bg-green-100 text-green-700"
                              : "bg-orange-100 text-orange-600"
                          }`}
                        >
                          {a.status === "IN" ? (
                            <CheckCircle size={11} />
                          ) : (
                            <XCircle size={11} />
                          )}
                          {a.status === "IN" ? "Hadir" : "Keluar"}
                        </span>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <div className="px-5 py-3 border-t border-gray-100 text-xs text-gray-400">
          Menampilkan {filtered.length} dari {attendance.length} data
        </div>
      </div>
    </div>
  );
}