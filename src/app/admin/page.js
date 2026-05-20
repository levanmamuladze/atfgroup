'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { formatDate, categoryLabels } from '@/lib/utils';

export default function AdminPage() {
  const [authed, setAuthed] = useState(false);
  const [loading, setLoading] = useState(true);
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [posts, setPosts] = useState([]);
  const [deleting, setDeleting] = useState(null);

  // Check auth on mount
  useEffect(() => {
    fetchPosts();
  }, []);

  async function fetchPosts() {
    try {
      const res = await fetch('/api/posts');
      if (res.ok) {
        const data = await res.json();
        setPosts(data);
        setAuthed(true);
      }
    } catch {
      // Not authed
    }
    setLoading(false);
  }

  async function handleLogin(e) {
    e.preventDefault();
    setError('');
    try {
      const res = await fetch('/api/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });

      if (res.ok) {
        setAuthed(true);
        setPassword('');
        fetchPosts();
      } else {
        const data = await res.json();
        setError(data.error || 'Σφάλμα σύνδεσης');
      }
    } catch {
      setError('Σφάλμα σύνδεσης');
    }
  }

  async function handleLogout() {
    await fetch('/api/auth', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'logout' }),
    });
    setAuthed(false);
    setPosts([]);
  }

  async function handleDelete(id) {
    if (!confirm('Σίγουρα θέλετε να διαγράψετε αυτό το άρθρο;')) return;

    setDeleting(id);
    try {
      const res = await fetch(`/api/posts/${id}`, { method: 'DELETE' });
      if (res.ok) {
        setPosts(posts.filter((p) => p.id !== id));
      }
    } catch {
      alert('Σφάλμα διαγραφής');
    }
    setDeleting(null);
  }

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#fafaf8]">
        <p className="text-[14px] text-[#9e9a91]">Φόρτωση...</p>
      </div>
    );
  }

  // ── LOGIN SCREEN ──
  if (!authed) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#fafaf8] px-6">
        <div className="w-full max-w-sm">
          <div className="mb-10 text-center">
            <h1 className="font-serif text-2xl font-semibold text-[#111]">
              ATFgroup
            </h1>
            <p className="mt-1 text-[13px] text-[#9e9a91]">Διαχείριση Περιεχομένου</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-[12px] font-medium uppercase tracking-wider text-[#9e9a91]">
                Κωδικός πρόσβασης
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-2 w-full border border-[#e2e0db] bg-white px-4 py-3 text-[15px] text-[#1a1a1a] outline-none transition-colors focus:border-[#1a1a1a]"
                autoFocus
              />
            </div>

            {error && (
              <p className="text-[13px] text-red-600">{error}</p>
            )}

            <button
              type="submit"
              className="w-full bg-[#1a1a1a] py-3 text-[13px] font-medium tracking-wider text-white uppercase transition-colors hover:bg-[#333]"
            >
              Σύνδεση
            </button>
          </form>

          <div className="mt-8 text-center">
            <Link href="/" className="text-[12px] text-[#9e9a91] transition-colors hover:text-[#45423b]">
              ← Επιστροφή στο site
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // ── DASHBOARD ──
  return (
    <div className="min-h-screen bg-[#fafaf8]">
      {/* Top bar */}
      <header className="border-b border-[#e2e0db] bg-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <div>
            <h1 className="font-serif text-lg font-semibold text-[#111]">
              ATFgroup
            </h1>
            <p className="text-[11px] tracking-wide text-[#9e9a91] uppercase">
              Διαχείριση Άρθρων
            </p>
          </div>
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="text-[12px] text-[#9e9a91] transition-colors hover:text-[#45423b]"
            >
              Προβολή site
            </Link>
            <button
              onClick={handleLogout}
              className="border border-[#e2e0db] px-4 py-2 text-[12px] font-medium text-[#45423b] transition-colors hover:bg-[#f0eeeb]"
            >
              Αποσύνδεση
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-6 py-10">
        {/* Actions */}
        <div className="mb-10 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-semibold text-[#1a1a1a]">
              Άρθρα & Ανακοινώσεις
            </h2>
            <p className="mt-1 text-[13px] text-[#9e9a91]">
              {posts.length} {posts.length === 1 ? 'άρθρο' : 'άρθρα'}
            </p>
          </div>
          <Link
            href="/admin/new"
            className="bg-[#1a1a1a] px-6 py-3 text-[12px] font-medium tracking-wider text-white uppercase transition-colors hover:bg-[#333]"
          >
            + Νέο Άρθρο
          </Link>
        </div>

        {/* Posts list */}
        {posts.length === 0 ? (
          <div className="border border-dashed border-[#e2e0db] py-16 text-center">
            <p className="text-[15px] text-[#9e9a91]">Δεν υπάρχουν άρθρα ακόμα.</p>
            <Link
              href="/admin/new"
              className="mt-4 inline-block text-[13px] font-medium text-[#1a1a1a] underline underline-offset-4"
            >
              Δημιουργήστε το πρώτο σας άρθρο
            </Link>
          </div>
        ) : (
          <div className="border-t border-[#e2e0db]">
            {posts.map((post) => (
              <div
                key={post.id}
                className="flex items-center justify-between gap-4 border-b border-[#e2e0db] py-5"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-3">
                    <h3 className="truncate font-medium text-[#1a1a1a]">
                      {post.title}
                    </h3>
                    {!post.published && (
                      <span className="shrink-0 border border-[#e2e0db] px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider text-[#9e9a91]">
                        Πρόχειρο
                      </span>
                    )}
                  </div>
                  <div className="mt-1 flex items-center gap-3 text-[12px] text-[#9e9a91]">
                    <span>{formatDate(post.published_at || post.created_at)}</span>
                    {post.category && (
                      <>
                        <span>·</span>
                        <span>{categoryLabels[post.category] || post.category}</span>
                      </>
                    )}
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  <Link
                    href={`/admin/edit/${post.id}`}
                    className="border border-[#e2e0db] px-4 py-2 text-[12px] font-medium text-[#45423b] transition-colors hover:bg-[#f0eeeb]"
                  >
                    Επεξεργασία
                  </Link>
                  <button
                    onClick={() => handleDelete(post.id)}
                    disabled={deleting === post.id}
                    className="border border-[#e2e0db] px-4 py-2 text-[12px] font-medium text-red-600 transition-colors hover:bg-red-50 disabled:opacity-50"
                  >
                    {deleting === post.id ? '...' : 'Διαγραφή'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
