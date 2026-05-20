import { NextResponse } from 'next/server';
import { isAuthenticated } from '@/lib/auth';
import { getPostById, updatePost, deletePost } from '@/lib/db';
import { generateSlug } from '@/lib/utils';

export async function GET(request, { params }) {
  const authed = await isAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const { id } = await params;
    const post = await getPostById(id);
    if (!post) {
      return NextResponse.json({ error: 'Δεν βρέθηκε' }, { status: 404 });
    }
    return NextResponse.json(post);
  } catch {
    return NextResponse.json({ error: 'Σφάλμα' }, { status: 500 });
  }
}

export async function PUT(request, { params }) {
  const authed = await isAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const { id } = await params;
    const body = await request.json();
    const { title, excerpt, content, category, image_url, published,
            link_url, link_title, link_description, link_image, link_domain, link_favicon } = body;

    if (!title || !title.trim()) {
      return NextResponse.json(
        { error: 'Ο τίτλος είναι υποχρεωτικός' },
        { status: 400 }
      );
    }

    const existing = await getPostById(id);
    if (!existing) {
      return NextResponse.json({ error: 'Δεν βρέθηκε' }, { status: 404 });
    }

    const updates = {
      title: title.trim(),
      slug: generateSlug(title),
      excerpt: excerpt?.trim() || null,
      content: content?.trim() || null,
      category: category || 'general',
      image_url: image_url || existing.image_url,
      published: published ?? existing.published,
      updated_at: new Date().toISOString(),
      link_url: link_url ?? null,
      link_title: link_title ?? null,
      link_description: link_description ?? null,
      link_image: link_image ?? null,
      link_domain: link_domain ?? null,
      link_favicon: link_favicon ?? null,
    };

    // Set published_at when first published
    if (published && !existing.published_at) {
      updates.published_at = new Date().toISOString();
    }

    const post = await updatePost(id, updates);
    return NextResponse.json(post);
  } catch {
    return NextResponse.json(
      { error: 'Σφάλμα ενημέρωσης' },
      { status: 500 }
    );
  }
}

export async function DELETE(request, { params }) {
  const authed = await isAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const { id } = await params;
    await deletePost(id);
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      { error: 'Σφάλμα διαγραφής' },
      { status: 500 }
    );
  }
}
