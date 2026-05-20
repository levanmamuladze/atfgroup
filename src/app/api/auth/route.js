import { NextResponse } from 'next/server';
import { checkPassword, createToken, COOKIE_NAME } from '@/lib/auth';

export async function POST(request) {
  try {
    const { password, action } = await request.json();

    // Logout
    if (action === 'logout') {
      const response = NextResponse.json({ success: true });
      response.cookies.set(COOKIE_NAME, '', {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        maxAge: 0,
        path: '/',
      });
      return response;
    }

    // Login
    if (!checkPassword(password)) {
      return NextResponse.json(
        { error: 'Λάθος κωδικός πρόσβασης' },
        { status: 401 }
      );
    }

    const token = createToken();
    const response = NextResponse.json({ success: true });
    response.cookies.set(COOKIE_NAME, token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 * 7, // 7 days
      path: '/',
    });

    return response;
  } catch {
    return NextResponse.json(
      { error: 'Σφάλμα σύνδεσης' },
      { status: 500 }
    );
  }
}
