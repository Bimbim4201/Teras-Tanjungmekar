'use client';

import { Suspense, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Lock, User, AlertCircle, ArrowLeft, ShieldCheck } from 'lucide-react';

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get('callbackUrl') || '/admin';

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || 'Gagal masuk. Periksa kembali akun Anda.');
        setLoading(false);
        return;
      }

      router.push(callbackUrl);
      router.refresh();
    } catch {
      setError('Tidak dapat terhubung ke server. Periksa koneksi internet Anda.');
      setLoading(false);
    }
  }

  return (
    <div className="w-full max-w-md bg-surface rounded-panel border border-line shadow-lift p-8 space-y-6">
      {/* Header Login */}
      <div className="text-center space-y-3">
        <div className="w-16 h-16 mx-auto rounded-2xl overflow-hidden border border-line bg-cream-50 shadow-sm">
          <img
            src="/logo.jpeg"
            alt="Logo Teras Tanjungmekar"
            className="w-full h-full object-cover object-center scale-125"
          />
        </div>
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary-50 text-primary-700 mb-2">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Portal Perangkat Desa</span>
          </span>
          <h1 className="font-display text-2xl font-bold text-ink">
            Masuk ke Dashboard
          </h1>
          <p className="text-xs sm:text-sm text-ink-muted mt-1">
            Kelola data mitra dan katalog produk UMKM Teras Tanjungmekar.
          </p>
        </div>
      </div>

      {/* Pesan Error */}
      {error && (
        <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 flex items-start gap-2.5 text-xs sm:text-sm text-red-700">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-600" />
          <span>{error}</span>
        </div>
      )}

      {/* Form Input */}
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-1.5">
          <label
            htmlFor="username"
            className="block text-xs font-semibold uppercase tracking-wider text-ink-soft"
          >
            Username
          </label>
          <div className="relative">
            <User className="w-4 h-4 text-ink-faint absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              id="username"
              type="text"
              required
              autoComplete="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Masukkan username admin"
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-cream-50 border border-line text-sm text-ink placeholder:text-ink-faint focus:outline-none focus:ring-2 focus:ring-primary-500/30 focus:border-primary-600"
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="password"
            className="block text-xs font-semibold uppercase tracking-wider text-ink-soft"
          >
            Password
          </label>
          <div className="relative">
            <Lock className="w-4 h-4 text-ink-faint absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              id="password"
              type="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-cream-50 border border-line text-sm text-ink placeholder:text-ink-faint focus:outline-none focus:ring-2 focus:ring-primary-500/30 focus:border-primary-600"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full py-3 px-4 rounded-xl bg-primary-600 hover:bg-primary-700 disabled:opacity-60 text-white font-display font-bold text-sm tracking-wide shadow-sm transition-all cursor-pointer"
        >
          {loading ? 'Memverifikasi...' : 'LOGIN'}
        </button>
      </form>

      <div className="pt-2 border-t border-line text-center">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-muted hover:text-primary-700 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Kembali ke Beranda Publik</span>
        </Link>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <div className="min-h-[calc(100vh-5rem)] flex items-center justify-center px-4 py-12 bg-background">
      <Suspense
        fallback={
          <div className="text-sm text-ink-muted">Memuat halaman login...</div>
        }
      >
        <LoginForm />
      </Suspense>
    </div>
  );
}