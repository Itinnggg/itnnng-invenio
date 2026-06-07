'use client';
import { useEffect, useState } from "react";
import api from "@/lib/axios";
import Toast from "@/components/toast";

export default function Page() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [search, setSearch] = useState('');
  const [filterCategory, setFilterCategory] = useState('');
  const [formData, setFormData] = useState({ name: '', sku: '', price: '', stock: '', category_id: '' });
  const [editData, setEditData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState(null);
  const [confirmDelete, setConfirmDelete] = useState(null);

  const showToast = (message, type = 'success') => setToast({ message, type });
  const hideToast = () => setToast(null);

  useEffect(() => {
    fetchProducts();
    fetchCategories();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await api.get('/api/products');
      setProducts(res.data);
    } catch (err) { console.error(err); }
  };

  const fetchCategories = async () => {
    try {
      const res = await api.get('/api/categories');
      setCategories(res.data);
    } catch (err) { console.error(err); }
  };

  const filteredProducts = products.filter(p => {
    const matchSearch =
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.sku.toLowerCase().includes(search.toLowerCase());
    const matchCategory = filterCategory === '' || String(p.category_id) === filterCategory;
    return matchSearch && matchCategory;
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await api.post('/api/products', formData);
      setProducts(prev => [...prev, res.data]);
      setFormData({ name: '', sku: '', price: '', stock: '', category_id: '' });
      showToast('Produk berhasil ditambahkan');
    } catch (err) {
      showToast('Gagal menambah produk', 'error');
    } finally {
      setLoading(false);
    }
  };

  const deleteProduct = async () => {
    try {
      await api.delete(`/api/products/${confirmDelete}`);
      setProducts(prev => prev.filter(p => p.id !== confirmDelete));
      setConfirmDelete(null);
      showToast('Produk berhasil dihapus');
    } catch (err) {
      showToast('Gagal menghapus produk', 'error');
      setConfirmDelete(null);
    }
  };

  const handleEdit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.put(`/api/products/${editData.id}`, editData);
      setProducts(prev => prev.map(p => p.id === editData.id ? res.data : p));
      setEditData(null);
      showToast('Produk berhasil diupdate');
    } catch (err) {
      showToast('Gagal mengupdate produk', 'error');
    }
  };

  return (
    <main className="p-4 md:p-8 min-h-screen bg-[#0f1117] text-gray-200 font-sans">
      {toast && <Toast message={toast.message} type={toast.type} onClose={hideToast} />}

      <h1 className="text-xl font-semibold text-white mb-8">Daftar Product</h1>

      {/* SEARCH & FILTER */}
      <div className="flex flex-wrap gap-3 mb-6">
        <input
          type="text"
          placeholder="Cari nama atau SKU..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="w-full md:w-72 p-2.5 bg-[#13181f] border border-[#1e2a3a] rounded-lg text-sm text-white placeholder-gray-500 focus:outline-none focus:border-teal-500 transition"
        />
        <select
          value={filterCategory}
          onChange={e => setFilterCategory(e.target.value)}
          className="p-2.5 bg-[#13181f] border border-[#1e2a3a] rounded-lg text-sm text-white focus:outline-none focus:border-teal-500 transition"
        >
          <option value="">Semua Kategori</option>
          {categories.map(c => (
            <option key={c.id} value={String(c.id)}>{c.name}</option>
          ))}
        </select>
      </div>

      {/* FORM TAMBAH */}
      <form onSubmit={handleSubmit} className="bg-[#13181f] border border-[#1e2a3a] p-5 rounded-xl mb-6 flex flex-wrap gap-3">
        <input className="p-2 bg-[#0a0e15] border border-[#1e2a3a] rounded text-sm text-white flex-1 min-w-[120px]" placeholder="Nama" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} required />
        <input className="p-2 bg-[#0a0e15] border border-[#1e2a3a] rounded text-sm text-white flex-1 min-w-[100px]" placeholder="SKU" value={formData.sku} onChange={e => setFormData({...formData, sku: e.target.value})} required />
        <input type="number" className="p-2 bg-[#0a0e15] border border-[#1e2a3a] rounded text-sm text-white flex-1 min-w-[100px]" placeholder="Harga" value={formData.price} onChange={e => setFormData({...formData, price: e.target.value})} required />
        <input type="number" className="p-2 bg-[#0a0e15] border border-[#1e2a3a] rounded text-sm text-white flex-1 min-w-[80px]" placeholder="Stok" value={formData.stock} onChange={e => setFormData({...formData, stock: e.target.value})} required />
        <select
          value={formData.category_id}
          onChange={e => setFormData({...formData, category_id: e.target.value})}
          className="p-2 bg-[#0a0e15] border border-[#1e2a3a] rounded text-sm text-white flex-1 min-w-[130px]"
        >
          <option value="">Pilih Kategori</option>
          {categories.map(c => (
            <option key={c.id} value={c.id}>{c.name}</option>
          ))}
        </select>
        <button disabled={loading} className="bg-teal-600 px-5 py-2 rounded text-sm text-white font-medium hover:bg-teal-500 transition disabled:opacity-50 disabled:cursor-not-allowed shrink-0">
          {loading ? 'Menambahkan...' : 'Tambah'}
        </button>
      </form>

      {/* TABEL */}
      <div className="bg-[#13181f] border border-[#1e2a3a] rounded-xl overflow-x-auto">
        <table className="w-full min-w-[600px] text-left border-collapse">
          <thead>
            <tr className="border-b border-[#1e2a3a] text-[#64748b] uppercase text-[11px] tracking-wider">
              <th className="px-5 py-3">Nama</th>
              <th className="px-5 py-3">SKU</th>
              <th className="px-5 py-3">Kategori</th>
              <th className="px-5 py-3">Harga</th>
              <th className="px-5 py-3">Stok</th>
              <th className="px-5 py-3">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#1e2a3a]">
            {filteredProducts.map(p => (
              <tr key={p.id} className="hover:bg-[#1a212b] transition-colors">
                <td className="px-5 py-3 text-sm font-medium text-white">{p.name}</td>
                <td className="px-5 py-3 text-sm text-gray-400">{p.sku}</td>
                <td className="px-5 py-3 text-sm">
                  {p.category_name
                    ? <span className="px-2 py-1 bg-teal-900/40 text-teal-400 rounded text-xs">{p.category_name}</span>
                    : <span className="text-gray-600">—</span>
                  }
                </td>
                <td className="px-5 py-3 text-sm text-teal-400 font-medium">Rp {Number(p.price).toLocaleString()}</td>
                <td className="px-5 py-3 text-sm">
                  <span className={Number(p.stock) < 20 ? 'text-red-400 font-medium' : 'text-gray-300'}>
                    {p.stock}
                  </span>
                </td>
                <td className="px-5 py-3 text-sm flex gap-3">
                  <button onClick={() => setEditData({...p})} className="text-blue-400 hover:text-blue-300 transition">Edit</button>
                  <button onClick={() => setConfirmDelete(p.id)} className="text-red-400 hover:text-red-300 transition">Hapus</button>
                </td>
              </tr>
            ))}
            {filteredProducts.length === 0 && (
              <tr>
                <td colSpan={6} className="px-5 py-8 text-center text-sm text-gray-500">
                  Produk tidak ditemukan
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* MODAL EDIT */}
      {editData && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-[#13181f] border border-[#1e2a3a] rounded-2xl p-6 w-full max-w-md shadow-xl">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-base font-semibold text-white">Edit Produk</h2>
              <button onClick={() => setEditData(null)} className="text-gray-500 hover:text-white text-xl leading-none transition">×</button>
            </div>
            <form onSubmit={handleEdit} className="flex flex-col gap-4">
              <div>
                <label className="text-xs text-gray-500 uppercase tracking-wider mb-1.5 block">Nama Produk</label>
                <input className="w-full p-2.5 bg-[#0a0e15] border border-[#1e2a3a] rounded-lg text-sm text-white focus:outline-none focus:border-teal-500 transition" value={editData.name} onChange={e => setEditData({...editData, name: e.target.value})} required />
              </div>
              <div>
                <label className="text-xs text-gray-500 uppercase tracking-wider mb-1.5 block">SKU</label>
                <input className="w-full p-2.5 bg-[#0a0e15] border border-[#1e2a3a] rounded-lg text-sm text-white focus:outline-none focus:border-teal-500 transition" value={editData.sku} onChange={e => setEditData({...editData, sku: e.target.value})} required />
              </div>
              <div>
                <label className="text-xs text-gray-500 uppercase tracking-wider mb-1.5 block">Harga</label>
                <input type="number" className="w-full p-2.5 bg-[#0a0e15] border border-[#1e2a3a] rounded-lg text-sm text-white focus:outline-none focus:border-teal-500 transition" value={editData.price} onChange={e => setEditData({...editData, price: e.target.value})} required />
              </div>
              <div>
                <label className="text-xs text-gray-500 uppercase tracking-wider mb-1.5 block">Stok</label>
                <input type="number" className="w-full p-2.5 bg-[#0a0e15] border border-[#1e2a3a] rounded-lg text-sm text-white focus:outline-none focus:border-teal-500 transition" value={editData.stock} onChange={e => setEditData({...editData, stock: e.target.value})} required />
              </div>
              <div>
                <label className="text-xs text-gray-500 uppercase tracking-wider mb-1.5 block">Kategori</label>
                <select
                  value={editData.category_id || ''}
                  onChange={e => setEditData({...editData, category_id: e.target.value})}
                  className="w-full p-2.5 bg-[#0a0e15] border border-[#1e2a3a] rounded-lg text-sm text-white focus:outline-none focus:border-teal-500 transition"
                >
                  <option value="">Pilih Kategori</option>
                  {categories.map(c => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </select>
              </div>
              <div className="flex gap-3 mt-2">
                <button type="button" onClick={() => setEditData(null)} className="flex-1 py-2.5 rounded-lg border border-[#1e2a3a] text-sm text-gray-400 hover:text-white hover:border-gray-500 transition">Batal</button>
                <button type="submit" className="flex-1 py-2.5 rounded-lg bg-teal-600 text-sm text-white font-medium hover:bg-teal-500 transition">Simpan</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL KONFIRMASI HAPUS */}
      {confirmDelete && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-[#13181f] border border-[#1e2a3a] rounded-2xl p-6 w-full max-w-sm shadow-xl">
            <div className="flex items-center gap-3 mb-2">
              <span className="w-9 h-9 rounded-full bg-red-900/40 flex items-center justify-center text-red-400 text-lg shrink-0">!</span>
              <h2 className="text-base font-semibold text-white">Hapus Produk?</h2>
            </div>
            <p className="text-sm text-gray-400 mb-6 ml-12">Produk yang dihapus tidak bisa dikembalikan.</p>
            <div className="flex gap-3">
              <button onClick={() => setConfirmDelete(null)} className="flex-1 py-2.5 rounded-lg border border-[#1e2a3a] text-sm text-gray-400 hover:text-white transition">Batal</button>
              <button onClick={deleteProduct} className="flex-1 py-2.5 rounded-lg bg-red-600 text-sm text-white font-medium hover:bg-red-500 transition">Ya, Hapus</button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}