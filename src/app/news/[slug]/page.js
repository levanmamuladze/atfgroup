import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import LinkPreview from '@/components/LinkPreview';
import { getPostBySlug } from '@/lib/db';
import { formatDate, categoryLabels } from '@/lib/utils';

export const revalidate = 60;

export async function generateMetadata({ params }) {
  const { slug } = await params;
  try {
    const post = await getPostBySlug(slug);
    if (!post) return { title: 'Άρθρο' };
    const image = post.image_url || post.link_image;
    return {
      title: post.title,
      description: post.excerpt || post.link_description || post.title,
      openGraph: {
        title: post.title,
        description: post.excerpt || post.link_description || '',
        type: 'article',
        publishedTime: post.published_at,
        ...(image && { images: [{ url: image }] }),
      },
    };
  } catch {
    return { title: 'Άρθρο' };
  }
}

function renderContent(content) {
  if (!content) return null;
  return content.split('\n\n').map((paragraph, i) => {
    if (!paragraph.trim()) return null;
    return (
      <p key={i} className="mb-5 text-[16px] leading-[1.85] text-[#45423b]">
        {paragraph.split('\n').map((line, j) => (
          <span key={j}>
            {j > 0 && <br />}
            {line}
          </span>
        ))}
      </p>
    );
  });
}

export default async function ArticlePage({ params }) {
  const { slug } = await params;
  let post = null;

  try {
    post = await getPostBySlug(slug);
  } catch {}

  if (!post) {
    post = {
      title: 'Παράδειγμα Άρθρου',
      published_at: '2026-05-12',
      category: 'general',
      excerpt: 'Συνδέστε τη βάση δεδομένων για πραγματικό περιεχόμενο.',
      content: 'Αυτό είναι ένα παράδειγμα περιεχομένου.',
      slug,
    };
  }

  const isLinkPost = !!post.link_url;
  const heroImage = post.image_url || post.link_image;
  const description = post.excerpt || post.link_description;

  return (
    <>
      <Header />
      <main>
        <article>
          {/* Header */}
          <header className="border-b border-[#e2e0db]/60">
            <div className="mx-auto max-w-3xl px-6 pb-12 pt-16 lg:px-8 lg:pb-14 lg:pt-20">
              <nav className="mb-8 flex items-center gap-2 text-[12px] text-[#9e9a91]">
                <Link href="/" className="transition-colors hover:text-[#45423b]">Αρχική</Link>
                <span>/</span>
                <Link href="/news" className="transition-colors hover:text-[#45423b]">Νέα</Link>
              </nav>

              <div className="flex flex-wrap items-center gap-3">
                <time className="text-[13px] tabular-nums text-[#9e9a91]">
                  {formatDate(post.published_at)}
                </time>
                {post.category && (
                  <>
                    <span className="text-[#e2e0db]">·</span>
                    <span className="text-[11px] font-medium uppercase tracking-[0.15em] text-[#9e9a91]">
                      {categoryLabels[post.category] || post.category}
                    </span>
                  </>
                )}
                {isLinkPost && (
                  <>
                    <span className="text-[#e2e0db]">·</span>
                    <span className="text-[11px] font-medium uppercase tracking-[0.15em] text-[#9e9a91]">
                      Πηγή: {post.link_domain}
                    </span>
                  </>
                )}
              </div>

              <h1 className="mt-5 font-serif text-[clamp(1.75rem,4vw,2.75rem)] font-semibold leading-[1.2] text-[#111]">
                {post.title}
              </h1>

              {description && (
                <p className="mt-5 text-[17px] leading-relaxed text-[#5c584f]">
                  {description}
                </p>
              )}
            </div>
          </header>

          {/* Hero image */}
          {heroImage && (
            <div className="mx-auto max-w-4xl px-6 pt-10 lg:px-8">
              <img src={heroImage} alt={post.title} className="w-full" />
            </div>
          )}

          {/* Body */}
          <div className="mx-auto max-w-3xl px-6 py-12 lg:px-8 lg:py-16">
            {/* Custom article content */}
            {!isLinkPost && renderContent(post.content)}

            {/* Link post — show rich preview card */}
            {isLinkPost && (
              <LinkPreview
                url={post.link_url}
                title={post.link_title || post.title}
                description={post.link_description}
                image={post.link_image}
                domain={post.link_domain}
                favicon={post.link_favicon}
              />
            )}

            {/* If link post also has manual content, show it below */}
            {isLinkPost && post.content && renderContent(post.content)}
          </div>

          {/* Back */}
          <div className="mx-auto max-w-3xl border-t border-[#e2e0db] px-6 py-10 lg:px-8">
            <Link
              href="/news"
              className="editorial-link text-[13px] font-medium tracking-wider text-[#45423b] uppercase"
            >
              ← Επιστροφή στα Νέα
            </Link>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
