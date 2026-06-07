'use client';
import { useState } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [form, setForm] = useState({ username: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await axios.post('http://localhost:5000/api/auth/login', form);
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('username', res.data.username);
      router.push('/');
    } catch (err) {
      setError(err.response?.data?.error || 'Login gagal');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#0f1117] flex items-center justify-center p-4">
      <div className="w-full max-w-sm">
        <div className="mb-8 text-center">
          <div className="w-12 h-12 rounded-xl bg-teal-900/40 border border-teal-500/30 flex items-center justify-center mx-auto mb-4">
            <span className="text-teal-400 text-xl">▣</span>
          </div>
          <h1 className="text-xl font-semibold text-white">Selamat datang</h1>
          <p className="text-sm text-gray-500 mt-1">Login ke sistem inventaris</p>
        </div>

        <div className="bg-[#13181f] border border-[#1e2a3a] rounded-2xl p-6">
          {error && (
            <div className="mb-4 px-3 py-2.5 rounded-lg bg-red-900/30 border border-red-500/30 text-red-400 text-sm">
              {error}
            </div>
          )}
          <form onSubmit={handleLogin} className="flex flex-col gap-4">
            <div>
              <label className="text-xs text-gray-500 uppercase tracking-wider mb-1.5 block">Username</label>
              <input
                className="w-full p-2.5 bg-[#0a0e15] border border-[#1e2a3a] rounded-lg text-sm text-white focus:outline-none focus:border-teal-500 transition"
                placeholder="Masukkan username"
                value={form.username}
                onChange={e => setForm({...form, username: e.target.value})}
                required
              />
            </div>
            <div>
              <label className="text-xs text-gray-500 uppercase tracking-wider mb-1.5 block">Password</label>
              <input
                type="password"
                className="w-full p-2.5 bg-[#0a0e15] border border-[#1e2a3a] rounded-lg text-sm text-white focus:outline-none focus:border-teal-500 transition"
                placeholder="Masukkan password"
                value={form.password}
                onChange={e => setForm({...form, password: e.target.value})}
                required
              />
            </div>
            <button
              disabled={loading}
              className="w-full py-2.5 rounded-lg bg-teal-600 text-sm text-white font-medium hover:bg-teal-500 transition disabled:opacity-50 disabled:cursor-not-allowed mt-2"
            >
              {loading ? 'Memproses...' : 'Login'}
            </button>
          </form>
        </div>
      </div>
    </main>
  );
}