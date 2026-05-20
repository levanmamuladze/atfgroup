import { NextResponse } from 'next/server';
import { isAuthenticated } from '@/lib/auth';

function extractMeta(html, property) {
  // Try og: tags first, then regular meta name, then twitter:
  const patterns = [
    new RegExp(`<meta[^>]+property=["']og:${property}["'][^>]+content=["']([^"']+)["']`, 'i'),
    new RegExp(`<meta[^>]+content=["']([^"']+)["'][^>]+property=["']og:${property}["']`, 'i'),
    new RegExp(`<meta[^>]+name=["']${property}["'][^>]+content=["']([^"']+)["']`, 'i'),
    new RegExp(`<meta[^>]+content=["']([^"']+)["'][^>]+name=["']${property}["']`, 'i'),
    new RegExp(`<meta[^>]+name=["']twitter:${property}["'][^>]+content=["']([^"']+)["']`, 'i'),
    new RegExp(`<meta[^>]+content=["']([^"']+)["'][^>]+name=["']twitter:${property}["']`, 'i'),
  ];

  for (const pattern of patterns) {
    const match = html.match(pattern);
    if (match?.[1]) return match[1].trim();
  }
  return null;
}

function extractTitle(html) {
  // Try og:title first, then <title> tag
  const ogTitle = extractMeta(html, 'title');
  if (ogTitle) return ogTitle;

  const titleMatch = html.match(/<title[^>]*>([^<]+)<\/title>/i);
  return titleMatch?.[1]?.trim() || null;
}

function resolveUrl(url, base) {
  if (!url) return null;
  try {
    return new URL(url, base).href;
  } catch {
    return url;
  }
}

function isValidUrl(string) {
  try {
    const url = new URL(string);
    return url.protocol === 'http:' || url.protocol === 'https:';
  } catch {
    return false;
  }
}

export async function POST(request) {
  const authed = await isAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const { url } = await request.json();

    if (!url || !isValidUrl(url)) {
      return NextResponse.json(
        { error: 'Μη έγκυρο URL. Χρησιμοποιήστε http:// ή https://' },
        { status: 400 }
      );
    }

    // Fetch the page with timeout
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 8000);

    const response = await fetch(url, {
      signal: controller.signal,
      headers: {
        'User-Agent': 'Mozilla/5.0 (compatible; ATFgroup-Bot/1.0)',
        'Accept': 'text/html',
      },
      redirect: 'follow',
    });

    clearTimeout(timeout);

    if (!response.ok) {
      return NextResponse.json(
        { error: `Δεν ήταν δυνατή η πρόσβαση στη σελίδα (${response.status})` },
        { status: 400 }
      );
    }

    const contentType = response.headers.get('content-type') || '';
    if (!contentType.includes('text/html')) {
      return NextResponse.json(
        { error: 'Το URL δεν οδηγεί σε ιστοσελίδα' },
        { status: 400 }
      );
    }

    // Read only first 50KB to avoid huge pages
    const reader = response.body.getReader();
    const chunks = [];
    let totalSize = 0;
    const maxSize = 50 * 1024;

    while (totalSize < maxSize) {
      const { done, value } = await reader.read();
      if (done) break;
      chunks.push(value);
      totalSize += value.length;
    }
    reader.cancel();

    const html = new TextDecoder().decode(
      Buffer.concat(chunks.map((c) => Buffer.from(c)))
    );

    // Extract metadata
    const title = extractTitle(html);
    const description = extractMeta(html, 'description');
    const image = resolveUrl(extractMeta(html, 'image'), url);
    const siteName = extractMeta(html, 'site_name');

    // Extract favicon
    const faviconMatch = html.match(
      /<link[^>]+rel=["'](?:shortcut )?icon["'][^>]+href=["']([^"']+)["']/i
    ) || html.match(
      /<link[^>]+href=["']([^"']+)["'][^>]+rel=["'](?:shortcut )?icon["']/i
    );
    const favicon = resolveUrl(faviconMatch?.[1], url);

    // Get domain for display
    const domain = new URL(url).hostname.replace('www.', '');

    return NextResponse.json({
      url,
      title: title || domain,
      description: description || null,
      image: image || null,
      site_name: siteName || domain,
      favicon: favicon || null,
      domain,
    });
  } catch (error) {
    if (error.name === 'AbortError') {
      return NextResponse.json(
        { error: 'Η σελίδα αργεί να απαντήσει' },
        { status: 408 }
      );
    }
    return NextResponse.json(
      { error: `Σφάλμα ανάκτησης: ${error.message || 'Unknown'}` },
      { status: 500 }
    );
  }
}
