'use client';
import { useEffect, useState } from "react";
import api from "@/lib/axios";

export default function Page() {
  const [products, setProducts] = useState([]);
  const [loadingData, setLoadingData] = useState(true);

  useEffect(() => {
    api.get('/api/products')
      .then(res => setProducts(res.data))
      .catch(err => console.error(err))
      .finally(() => setLoadingData(false));
  }, []);

  const totalProduk = products.length;
  const totalStok = products.reduce((acc, p) => acc + Number(p.stock), 0);
  const totalNilai = products.reduce((acc, p) => acc + Number(p.price) * Number(p.stock), 0);
  const stokRendah = products.filter(p => Number(p.stock) < 20);
  const maxStok = Math.max(...products.map(p => Number(p.stock)), 1);

  if (loadingData) return (
    <main className="p-6 md:p-8 min-h-screen bg-[#0f1117]">
      <div className="animate-pulse">
        <div className="h-7 w-40 bg-[#1e2a3a] rounded-lg mb-8"></div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="bg-[#13181f] rounded-xl p-4 h-24 border border-[#1e2a3a]"></div>
          ))}
        </div>
        <div className="bg-[#13181f] rounded-xl h-64 border border-[#1e2a3a]"></div>
      </div>
    </main>
  );

  return (
    <main className="p-6 md:p-8 min-h-screen bg-[#0f1117] text-gray-200 font-sans antialiased">

      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-xl font-semibold text-white">Dashboard</h1>
          <p className="text-sm text-gray-500 mt-1">Ringkasan inventaris & performa stok</p>
        </div>
        <span className="flex items-center gap-2 text-xs px-3 py-1.5 rounded-full bg-teal-900/40 text-teal-400">
          <span className="w-1.5 h-1.5 rounded-full bg-teal-400 animate-pulse"></span> Live
        </span>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
        {[
          { label: 'Total Produk', value: totalProduk, sub: 'Aktif di database', color: 'text-teal-400' },
          { label: 'Total Stok', value: totalStok, sub: 'Unit tersedia', color: 'text-white' },
          { label: 'Nilai Stok', value: 'Rp ' + (totalNilai >= 1000000 ? (totalNilai / 1000000).toFixed(1) + ' jt' : totalNilai.toLocaleString()), sub: 'Estimasi total nilai', color: 'text-teal-400' },
          { label: 'Stok Rendah', value: stokRendah.length, sub: 'Perlu restock', color: stokRendah.length > 0 ? 'text-red-400' : 'text-white' },
        ].map((s, i) => (
          <div key={i} className="bg-[#13181f] rounded-xl p-4 border border-[#1e2a3a]">
            <p className="text-xs uppercase tracking-widest text-gray-500 mb-2">{s.label}</p>
            <p className={`text-2xl font-semibold ${s.color}`}>{s.value}</p>
            <p className="text-xs text-gray-600 mt-1">{s.sub}</p>
          </div>
        ))}
      </div>

      {/* Middle Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        <div className="bg-[#13181f] border border-[#1e2a3a] rounded-xl p-5">
          <h2 className="text-sm font-medium text-white mb-4">Distribusi stok per produk</h2>
          <div className="flex flex-col gap-3">
            {[...products]
              .sort((a, b) => Number(b.stock) - Number(a.stock))
              .map((p, i) => {
                const pct = Math.round((Number(p.stock) / maxStok) * 100);
                const colors = ['bg-teal-500', 'bg-blue-500', 'bg-purple-500', 'bg-amber-500', 'bg-red-500'];
                return (
                  <div key={p.id}>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-gray-400 truncate mr-2">{p.name}</span>
                      <span className="text-white font-medium shrink-0">{p.stock}</span>
                    </div>
                    <div className="h-1.5 bg-[#1e2a3a] rounded-full overflow-hidden">
                      <div className={`h-full rounded-full ${colors[i % colors.length]}`} style={{ width: `${pct}%` }}></div>
                    </div>
                  </div>
                );
              })}
          </div>
        </div>

        <div className="bg-[#13181f] border border-[#1e2a3a] rounded-xl p-5">
          <h2 className="text-sm font-medium text-white mb-4 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-red-500"></span> Peringatan stok
          </h2>
          {stokRendah.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-24 text-gray-600 text-sm">
              <span className="text-2xl mb-2">✓</span> Semua stok aman
            </div>
          ) : (
            <div className="flex flex-col gap-2">
              {stokRendah.map(p => (
                <div key={p.id} className="flex items-center justify-between px-3 py-2.5 rounded-lg bg-[#1a212b]">
                  <div>
                    <p className="text-sm text-white">{p.name}</p>
                    <p className="text-xs text-gray-500">{p.sku}</p>
                  </div>
                  <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${Number(p.stock) < 15 ? 'bg-red-900/40 text-red-400' : 'bg-amber-900/40 text-amber-400'}`}>
                    Stok {p.stock}
                  </span>
                </div>
              ))}
              <p className="text-xs text-gray-600 text-center mt-1">Threshold: &lt; 20 unit</p>
            </div>
          )}
        </div>
      </div>

      {/* Product Table */}
      <div className="bg-[#13181f] border border-[#1e2a3a] rounded-xl overflow-hidden">
        <div className="px-5 py-4 border-b border-[#1e2a3a]">
          <h2 className="text-sm font-medium text-white">Semua produk</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="text-[11px] uppercase tracking-wider text-gray-500 border-b border-[#1e2a3a]">
                <th className="px-5 py-3">Nama Produk</th>
                <th className="px-5 py-3">SKU</th>
                <th className="px-5 py-3">Harga</th>
                <th className="px-5 py-3">Stok</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1e2a3a]">
              {products.map(p => (
                <tr key={p.id} className="hover:bg-[#1a212b] transition-colors">
                  <td className="px-5 py-3 font-medium text-white">{p.name}</td>
                  <td className="px-5 py-3 text-gray-400">{p.sku}</td>
                  <td className="px-5 py-3 text-teal-400 font-medium">Rp {Number(p.price).toLocaleString()}</td>
                  <td className="px-5 py-3">
                    <span className={Number(p.stock) < 20 ? 'text-red-400 font-medium' : 'text-gray-300'}>
                      {p.stock}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  );
}