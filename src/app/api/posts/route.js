import { NextResponse } from 'next/server';
import { isAuthenticated } from '@/lib/auth';
import { getAllPostsAdmin, createPost } from '@/lib/db';
import { generateSlug } from '@/lib/utils';

export async function GET() {
  const authed = await isAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const posts = await getAllPostsAdmin();
    return NextResponse.json(posts);
  } catch (error) {
    return NextResponse.json(
      { error: 'Σφάλμα φόρτωσης άρθρων' },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  const authed = await isAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await request.json();
    const { title, excerpt, content, category, image_url, published,
            link_url, link_title, link_description, link_image, link_domain, link_favicon } = body;

    if (!title || !title.trim()) {
      return NextResponse.json(
        { error: 'Ο τίτλος είναι υποχρεωτικός' },
        { status: 400 }
      );
    }

    const slug = generateSlug(title);

    const post = await createPost({
      title: title.trim(),
      slug,
      excerpt: excerpt?.trim() || null,
      content: content?.trim() || null,
      category: category || 'general',
      image_url: image_url || null,
      published: published ?? true,
      published_at: published ? new Date().toISOString() : null,
      link_url: link_url || null,
      link_title: link_title || null,
      link_description: link_description || null,
      link_image: link_image || null,
      link_domain: link_domain || null,
      link_favicon: link_favicon || null,
    });

    return NextResponse.json(post, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: 'Σφάλμα δημιουργίας άρθρου' },
      { status: 500 }
    );
  }
}
