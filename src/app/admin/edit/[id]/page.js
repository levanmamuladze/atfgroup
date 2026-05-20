'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import PostForm from '@/components/PostForm';

export default function EditPostPage() {
  const params = useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    async function fetchPost() {
      try {
        const res = await fetch(`/api/posts/${params.id}`);
        if (res.ok) {
          const data = await res.json();
          setPost(data);
        } else {
          setError(true);
        }
      } catch {
        setError(true);
      }
      setLoading(false);
    }
    fetchPost();
  }, [params.id]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#fafaf8]">
        <p className="text-[14px] text-[#9e9a91]">Φόρτωση...</p>
      </div>
    );
  }

  if (error || !post) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#fafaf8]">
        <p className="text-[15px] text-[#76726a]">Το άρθρο δεν βρέθηκε.</p>
        <Link href="/admin" className="mt-4 text-[13px] text-[#1a1a1a] underline underline-offset-4">
          Επιστροφή
        </Link>
      </div>
    );
  }

  return <PostForm initialData={post} />;
}
