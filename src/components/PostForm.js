'use client';

import { useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { categoryOptions } from '@/lib/utils';

export default function PostForm({ initialData = null }) {
  const router = useRouter();
  const fileRef = useRef(null);
  const isEditing = !!initialData;

  // Determine initial post type
  const initialType = initialData?.link_url ? 'link' : 'article';

  const [postType, setPostType] = useState(initialType);
  const [title, setTitle] = useState(initialData?.title || '');
  const [excerpt, setExcerpt] = useState(initialData?.excerpt || '');
  const [content, setContent] = useState(initialData?.content || '');
  const [category, setCategory] = useState(initialData?.category || 'general');
  const [published, setPublished] = useState(initialData?.published ?? true);
  const [imageUrl, setImageUrl] = useState(initialData?.image_url || '');
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  // Link state
  const [linkInput, setLinkInput] = useState(initialData?.link_url || '');
  const [linkData, setLinkData] = useState(
    initialData?.link_url
      ? {
          url: initialData.link_url,
          title: initialData.link_title,
          description: initialData.link_description,
          image: initialData.link_image,
          domain: initialData.link_domain,
          favicon: initialData.link_favicon,
        }
      : null
  );
  const [fetchingLink, setFetchingLink] = useState(false);

  async function handleImageUpload(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setError('');
    try {
      const formData = new FormData();
      formData.append('file', file);
      const res = await fetch('/api/upload', { method: 'POST', body: formData });
      if (res.ok) {
        const data = await res.json();
        setImageUrl(data.url);
      } else {
        const data = await res.json();
        setError(data.error || 'Σφάλμα μεταφόρτωσης');
      }
    } catch {
      setError('Σφάλμα μεταφόρτωσης εικόνας');
    }
    setUploading(false);
  }

  async function handleFetchLink() {
    if (!linkInput.trim()) return;

    let url = linkInput.trim();
    if (!/^https?:\/\//i.test(url)) {
      url = 'https://' + url;
      setLinkInput(url);
    }

    setFetchingLink(true);
    setError('');

    try {
      const res = await fetch('/api/link-preview', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url }),
      });

      if (res.ok) {
        const data = await res.json();
        setLinkData(data);

        // Auto-fill empty fields from metadata
        if (!title.trim() && data.title) setTitle(data.title);
        if (!excerpt.trim() && data.description) setExcerpt(data.description);
      } else {
        const data = await res.json();
        setError(data.error || 'Σφάλμα ανάκτησης συνδέσμου');
      }
    } catch {
      setError('Σφάλμα ανάκτησης συνδέσμου');
    }
    setFetchingLink(false);
  }

  function handleLinkKeyDown(e) {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleFetchLink();
    }
  }

  function handleRemoveLink() {
    setLinkInput('');
    setLinkData(null);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setSaving(true);
    setError('');

    // For link posts, title is required
    const finalTitle = title.trim() || linkData?.title;
    if (!finalTitle) {
      setError('Ο τίτλος είναι υποχρεωτικός');
      setSaving(false);
      return;
    }

    if (postType === 'link' && !linkData?.url) {
      setError('Προσθέστε έναν σύνδεσμο και πατήστε Προεπισκόπηση');
      setSaving(false);
      return;
    }

    const payload = {
      title: finalTitle,
      excerpt: excerpt.trim() || null,
      content: postType === 'article' ? content.trim() || null : null,
      category,
      published,
      image_url: imageUrl || null,
      link_url: postType === 'link' ? (linkData?.url || null) : null,
      link_title: postType === 'link' ? (linkData?.title || null) : null,
      link_description: postType === 'link' ? (linkData?.description || null) : null,
      link_image: postType === 'link' ? (linkData?.image || null) : null,
      link_domain: postType === 'link' ? (linkData?.domain || null) : null,
      link_favicon: postType === 'link' ? (linkData?.favicon || null) : null,
    };

    try {
      const url = isEditing ? `/api/posts/${initialData.id}` : '/api/posts';
      const method = isEditing ? 'PUT' : 'POST';
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        router.push('/admin');
        router.refresh();
      } else {
        const data = await res.json();
        setError(data.error || 'Σφάλμα αποθήκευσης');
      }
    } catch {
      setError('Σφάλμα αποθήκευσης');
    }
    setSaving(false);
  }

  // Display image: manual upload takes priority, then link OG image
  const displayImage = imageUrl || linkData?.image;

  return (
    <div className="min-h-screen bg-[#fafaf8]">
      {/* Top bar */}
      <header className="border-b border-[#e2e0db] bg-white">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-6 py-4">
          <Link href="/admin" className="text-[13px] text-[#9e9a91] transition-colors hover:text-[#45423b]">
            ← Πίσω στη λίστα
          </Link>
          <div className="flex items-center gap-3">
            <label className="flex cursor-pointer items-center gap-2 text-[13px] text-[#45423b]">
              <input
                type="checkbox"
                checked={published}
                onChange={(e) => setPublished(e.target.checked)}
                className="accent-[#1a1a1a]"
              />
              Δημοσιευμένο
            </label>
            <button
              onClick={handleSubmit}
              disabled={saving}
              className="bg-[#1a1a1a] px-6 py-2.5 text-[12px] font-medium tracking-wider text-white uppercase transition-colors hover:bg-[#333] disabled:opacity-50"
            >
              {saving ? 'Αποθήκευση...' : isEditing ? 'Ενημέρωση' : 'Δημοσίευση'}
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-6 py-10">
        <h1 className="mb-8 font-serif text-2xl font-semibold text-[#111]">
          {isEditing ? 'Επεξεργασία Άρθρου' : 'Νέο Άρθρο'}
        </h1>

        {error && (
          <div className="mb-6 border border-red-200 bg-red-50 px-4 py-3 text-[13px] text-red-700">
            {error}
          </div>
        )}

        {/* ── POST TYPE SELECTOR ── */}
        <div className="mb-8">
          <label className="block text-[12px] font-medium uppercase tracking-wider text-[#9e9a91]">
            Τύπος Δημοσίευσης
          </label>
          <div className="mt-3 flex gap-0 border border-[#e2e0db]">
            <button
              type="button"
              onClick={() => setPostType('article')}
              className={`flex-1 py-3 text-[13px] font-medium transition-colors ${
                postType === 'article'
                  ? 'bg-[#1a1a1a] text-white'
                  : 'bg-white text-[#45423b] hover:bg-[#f0eeeb]'
              }`}
            >
              Πλήρες Άρθρο
            </button>
            <button
              type="button"
              onClick={() => setPostType('link')}
              className={`flex-1 border-l border-[#e2e0db] py-3 text-[13px] font-medium transition-colors ${
                postType === 'link'
                  ? 'bg-[#1a1a1a] text-white'
                  : 'bg-white text-[#45423b] hover:bg-[#f0eeeb]'
              }`}
            >
              Σύνδεσμος
            </button>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">

          {/* ── LINK INPUT (link type only) ── */}
          {postType === 'link' && (
            <div>
              <label className="block text-[12px] font-medium uppercase tracking-wider text-[#9e9a91]">
                Σύνδεσμος *
              </label>
              <div className="mt-2 flex gap-2">
                <input
                  type="text"
                  value={linkInput}
                  onChange={(e) => setLinkInput(e.target.value)}
                  onKeyDown={handleLinkKeyDown}
                  className="flex-1 border border-[#e2e0db] bg-white px-4 py-3 text-[14px] text-[#1a1a1a] outline-none transition-colors placeholder:text-[#c8c5be] focus:border-[#1a1a1a]"
                  placeholder="https://example.com/article..."
                />
                <button
                  type="button"
                  onClick={handleFetchLink}
                  disabled={fetchingLink || !linkInput.trim()}
                  className="shrink-0 border border-[#e2e0db] bg-white px-5 py-3 text-[12px] font-medium uppercase tracking-wider text-[#45423b] transition-colors hover:bg-[#f0eeeb] disabled:opacity-40"
                >
                  {fetchingLink ? 'Φόρτωση...' : 'Προεπισκόπηση'}
                </button>
              </div>

              {/* Preview card */}
              {linkData && (
                <div className="mt-4 overflow-hidden border border-[#e2e0db] bg-white">
                  {linkData.image && (
                    <div className="aspect-[1.91/1] w-full overflow-hidden bg-[#f0eeeb]">
                      <img
                        src={linkData.image}
                        alt={linkData.title || ''}
                        className="h-full w-full object-cover"
                        onError={(e) => { e.target.style.display = 'none'; }}
                      />
                    </div>
                  )}
                  <div className="px-5 py-4">
                    <div className="flex items-center gap-2">
                      {linkData.favicon && (
                        <img src={linkData.favicon} alt="" className="h-3.5 w-3.5" onError={(e) => { e.target.style.display = 'none'; }} />
                      )}
                      <span className="text-[11px] uppercase tracking-wider text-[#9e9a91]">
                        {linkData.domain}
                      </span>
                    </div>
                    {linkData.title && (
                      <h4 className="mt-2 font-serif text-[16px] font-semibold leading-snug text-[#1a1a1a]">
                        {linkData.title}
                      </h4>
                    )}
                    {linkData.description && (
                      <p className="mt-1.5 line-clamp-2 text-[13px] leading-relaxed text-[#76726a]">
                        {linkData.description}
                      </p>
                    )}
                  </div>
                  <div className="border-t border-[#e2e0db] px-5 py-2">
                    <button type="button" onClick={handleRemoveLink} className="text-[12px] text-red-600 hover:underline">
                      Αφαίρεση συνδέσμου
                    </button>
                  </div>
                </div>
              )}

              {linkData && (
                <p className="mt-3 text-[11px] text-[#9e9a91]">
                  Τα παρακάτω πεδία συμπληρώθηκαν αυτόματα. Μπορείτε να τα αλλάξετε.
                </p>
              )}
            </div>
          )}

          {/* Title */}
          <div>
            <label className="block text-[12px] font-medium uppercase tracking-wider text-[#9e9a91]">
              Τίτλος {postType === 'article' ? '*' : '(προαιρετικό αν υπάρχει σύνδεσμος)'}
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="mt-2 w-full border border-[#e2e0db] bg-white px-4 py-3 font-serif text-xl text-[#1a1a1a] outline-none transition-colors focus:border-[#1a1a1a]"
              placeholder={postType === 'link' && linkData?.title ? linkData.title : 'Τίτλος άρθρου...'}
            />
          </div>

          {/* Category */}
          <div>
            <label className="block text-[12px] font-medium uppercase tracking-wider text-[#9e9a91]">
              Κατηγορία
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="mt-2 w-full border border-[#e2e0db] bg-white px-4 py-3 text-[15px] text-[#1a1a1a] outline-none focus:border-[#1a1a1a]"
            >
              {categoryOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>
          </div>

          {/* Image upload — optional for both types */}
          <div>
            <label className="block text-[12px] font-medium uppercase tracking-wider text-[#9e9a91]">
              Εικόνα {postType === 'link' ? '(προαιρετικό — αν δεν ανεβάσετε, χρησιμοποιείται η εικόνα του συνδέσμου)' : ''}
            </label>

            {displayImage && (
              <div className="mt-3 mb-3">
                <img src={displayImage} alt="Preview" className="h-48 w-full object-cover" />
                {imageUrl && (
                  <button type="button" onClick={() => setImageUrl('')} className="mt-2 text-[12px] text-red-600 hover:underline">
                    Αφαίρεση εικόνας
                  </button>
                )}
                {!imageUrl && linkData?.image && (
                  <p className="mt-2 text-[11px] text-[#9e9a91]">Εικόνα από τον σύνδεσμο</p>
                )}
              </div>
            )}

            <input ref={fileRef} type="file" accept="image/jpeg,image/png,image/webp,image/gif" onChange={handleImageUpload} className="hidden" />
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              disabled={uploading}
              className="mt-2 border border-dashed border-[#c8c5be] px-6 py-3 text-[13px] text-[#76726a] transition-colors hover:border-[#9e9a91] hover:text-[#45423b] disabled:opacity-50"
            >
              {uploading ? 'Μεταφόρτωση...' : imageUrl ? 'Αλλαγή εικόνας' : 'Ανέβασμα εικόνας'}
            </button>
          </div>

          {/* Excerpt */}
          <div>
            <label className="block text-[12px] font-medium uppercase tracking-wider text-[#9e9a91]">
              Περίληψη {postType === 'link' ? '(προαιρετικό)' : ''}
            </label>
            <textarea
              value={excerpt}
              onChange={(e) => setExcerpt(e.target.value)}
              rows={2}
              className="mt-2 w-full border border-[#e2e0db] bg-white px-4 py-3 text-[15px] text-[#1a1a1a] outline-none transition-colors focus:border-[#1a1a1a]"
              placeholder={postType === 'link' && linkData?.description ? linkData.description : 'Σύντομη περιγραφή...'}
            />
          </div>

          {/* Content — only for full articles */}
          {postType === 'article' && (
            <div>
              <label className="block text-[12px] font-medium uppercase tracking-wider text-[#9e9a91]">
                Περιεχόμενο
              </label>
              <textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                rows={16}
                className="mt-2 w-full border border-[#e2e0db] bg-white px-4 py-3 font-mono text-[14px] leading-relaxed text-[#1a1a1a] outline-none transition-colors focus:border-[#1a1a1a]"
                placeholder="Γράψτε το περιεχόμενο του άρθρου..."
              />
              <p className="mt-2 text-[11px] text-[#c8c5be]">
                Χρησιμοποιήστε κενές γραμμές για παραγράφους.
              </p>
            </div>
          )}
        </form>
      </main>
    </div>
  );
}
