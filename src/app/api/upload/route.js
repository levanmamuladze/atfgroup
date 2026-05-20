import { NextResponse } from 'next/server';
import { isAuthenticated } from '@/lib/auth';
import { supabase } from '@/lib/supabase';

export async function POST(request) {
  const authed = await isAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const formData = await request.formData();
    const file = formData.get('file');

    if (!file) {
      return NextResponse.json({ error: 'Δεν βρέθηκε αρχείο' }, { status: 400 });
    }

    // Validate file type
    const allowedTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];
    if (!allowedTypes.includes(file.type)) {
      return NextResponse.json(
        { error: 'Μη αποδεκτός τύπος αρχείου. Χρησιμοποιήστε JPG, PNG, WebP ή GIF.' },
        { status: 400 }
      );
    }

    // Max 5MB
    if (file.size > 5 * 1024 * 1024) {
      return NextResponse.json(
        { error: 'Το αρχείο δεν πρέπει να ξεπερνά τα 5MB' },
        { status: 400 }
      );
    }

    const ext = file.name.split('.').pop();
    const fileName = `posts/${Date.now()}-${Math.random().toString(36).substring(7)}.${ext}`;

    const buffer = Buffer.from(await file.arrayBuffer());

    const { data, error } = await supabase.storage
      .from('images')
      .upload(fileName, buffer, {
        contentType: file.type,
        cacheControl: '31536000',
      });

    if (error) {
      console.error('Upload error:', error);
      return NextResponse.json(
        { error: 'Σφάλμα μεταφόρτωσης' },
        { status: 500 }
      );
    }

    const { data: urlData } = supabase.storage
      .from('images')
      .getPublicUrl(data.path);

    return NextResponse.json({ url: urlData.publicUrl });
  } catch (error) {
    console.error('Upload error:', error);
    return NextResponse.json(
      { error: 'Σφάλμα μεταφόρτωσης' },
      { status: 500 }
    );
  }
}
