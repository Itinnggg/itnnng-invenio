'use client';
import { useState } from "react";

export default function Settings() {
  const [activeTab, setActiveTab] = useState('profile');
  const [loading, setLoading] = useState(false);

  const handleSave = () => {
    setLoading(true);
    setTimeout(() => setLoading(false), 1500);
  };

  return (
    <main className="p-4 md:p-8 min-h-screen bg-[#0f1117] text-gray-200 font-sans antialiased">
      <h1 className="text-2xl font-bold text-white mb-6">Pengaturan Sistem</h1>

      <div className="flex flex-col md:flex-row gap-8">
        {/* Sidebar Navigasi */}
        <aside className="w-full md:w-64 space-y-2">
          {['profile', 'security', 'preferences', 'database'].map((tab) => (
            <button 
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`w-full text-left px-4 py-2 rounded-lg capitalize transition ${
                activeTab === tab ? 'bg-teal-600 text-white' : 'hover:bg-[#1e2a3a] text-gray-400'
              }`}
            >
              {tab}
            </button>
          ))}
        </aside>

        {/* Konten Utama */}
        <section className="flex-1 bg-[#13181f] border border-[#1e2a3a] p-6 rounded-xl">
          
          {/* TAB PROFIL */}
          {activeTab === 'profile' && (
            <div className="space-y-4">
              <h2 className="text-xl font-bold mb-4 text-white">Profil Admin</h2>
              <div className="space-y-2">
                <label className="text-xs uppercase text-gray-500">Nama Lengkap</label>
                <input className="w-full p-2 bg-[#0a0e15] border border-[#1e2a3a] rounded text-sm" placeholder="Nama Anda" />
              </div>
              <div className="space-y-2">
                <label className="text-xs uppercase text-gray-500">Email Kantor</label>
                <input className="w-full p-2 bg-[#0a0e15] border border-[#1e2a3a] rounded text-sm" placeholder="email@perusahaan.com" />
              </div>
              <button onClick={handleSave} className="bg-teal-600 hover:bg-teal-700 px-6 py-2 rounded font-bold text-sm text-white transition">
                {loading ? 'Menyimpan...' : 'Simpan Profil'}
              </button>
            </div>
          )}

          {/* TAB KEAMANAN */}
          {activeTab === 'security' && (
            <div className="space-y-4">
              <h2 className="text-xl font-bold mb-4 text-white">Keamanan</h2>
              <div className="p-4 border border-[#1e2a3a] rounded bg-[#0a0e15]">
                <p className="font-semibold text-white">Autentikasi 2 Faktor (2FA)</p>
                <p className="text-sm text-gray-400">Tambahkan lapisan keamanan ekstra pada akun Anda.</p>
                <button className="mt-3 text-teal-400 border border-teal-400 px-4 py-1 rounded text-sm hover:bg-teal-400 hover:text-white transition">Aktifkan 2FA</button>
              </div>
            </div>
          )}

          {/* TAB PREFERENSI */}
          {activeTab === 'preferences' && (
            <div className="space-y-4">
              <h2 className="text-xl font-bold mb-4 text-white">Preferensi</h2>
              <div className="flex justify-between items-center py-2 border-b border-[#1e2a3a]">
                <span>Mode Gelap</span>
                <input type="checkbox" defaultChecked className="toggle" />
              </div>
              <div className="flex justify-between items-center py-2">
                <span>Bahasa</span>
                <select className="bg-[#0a0e15] border border-[#1e2a3a] p-1 rounded text-sm">
                  <option>Indonesia</option>
                  <option>English</option>
                </select>
              </div>
            </div>
          )}

          {/* TAB DATABASE */}
          {activeTab === 'database' && (
            <div className="space-y-4">
              <h2 className="text-xl font-bold mb-4 text-white">Manajemen Data</h2>
              <div className="bg-red-900/10 p-4 border border-red-900/30 rounded">
                <p className="font-bold text-red-400">Hapus Semua Data</p>
                <p className="text-sm text-red-300/70">Tindakan ini tidak dapat dibatalkan. Pastikan Anda sudah melakukan backup.</p>
                <button className="mt-3 bg-red-600 hover:bg-red-700 px-4 py-2 rounded text-white text-sm font-semibold transition">
                  Bersihkan Database
                </button>
              </div>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}