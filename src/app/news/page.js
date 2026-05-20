import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { getAllPosts } from '@/lib/db';
import { formatDate, categoryLabels } from '@/lib/utils';

export const metadata = {
  title: 'Νέα & Ανακοινώσεις',
  description:
    'Ενημερωθείτε για τις τελευταίες φορολογικές αλλαγές, προθεσμίες και ανακοινώσεις από την ATFgroup.',
};

const fallbackPosts = [
  {
    id: '1',
    title: 'Νέες Φορολογικές Αλλαγές 2026',
    published_at: '2026-05-12',
    excerpt: 'Ενημέρωση σχετικά με τις τελευταίες αλλαγές στις φορολογικές δηλώσεις.',
    category: 'tax',
    slug: 'nees-forologikes-allages-2026',
  },
];

export const revalidate = 60;

function getPostImage(post) {
  return post.image_url || post.link_image || null;
}

function getPostExcerpt(post) {
  return post.excerpt || post.link_description || null;
}

function isLinkPost(post) {
  return !!post.link_url;
}

export default async function NewsPage() {
  let posts = fallbackPosts;

  try {
    const dbPosts = await getAllPosts();
    if (dbPosts && dbPosts.length > 0) posts = dbPosts;
  } catch {}

  return (
    <>
      <Header />
      <main>
        <section className="border-b border-[#e2e0db]/60">
          <div className="mx-auto max-w-6xl px-6 pb-14 pt-16 lg:px-8 lg:pb-16 lg:pt-20">
            <p className="text-[11px] font-medium uppercase tracking-[0.25em] text-[#9e9a91]">
              Ενημέρωση
            </p>
            <h1 className="mt-4 font-serif text-[clamp(2rem,4vw,3.25rem)] font-semibold leading-tight text-[#111]">
              Νέα & Ανακοινώσεις
            </h1>
            <p className="mt-4 max-w-2xl text-[16px] leading-relaxed text-[#5c584f]">
              Φορολογικές αλλαγές, σημαντικές προθεσμίες και ανακοινώσεις
              από το γραφείο μας.
            </p>
          </div>
        </section>

        <section>
          <div className="mx-auto max-w-6xl px-6 py-12 lg:px-8 lg:py-16">
            {posts.length === 0 ? (
              <p className="py-20 text-center text-[15px] text-[#9e9a91]">
                Δεν υπάρχουν άρθρα ακόμα.
              </p>
            ) : (
              <div className="grid gap-0 border-t border-[#e2e0db]">
                {posts.map((post) => {
                  const image = getPostImage(post);
                  const excerptText = getPostExcerpt(post);
                  const linkPost = isLinkPost(post);
                  const href = linkPost ? post.link_url : `/news/${post.slug}`;
                  const target = linkPost ? '_blank' : undefined;
                  const rel = linkPost ? 'noopener noreferrer' : undefined;

                  return (
                    <article key={post.id} className="group border-b border-[#e2e0db]">
                      <a
                        href={href}
                        target={target}
                        rel={rel}
                        className="grid gap-6 py-10 md:grid-cols-[1fr_2fr] md:gap-10"
                      >
                        {/* Image */}
                        <div className="aspect-[16/10] overflow-hidden bg-[#f0eeeb]">
                          {image ? (
                            <img
                              src={image}
                              alt={post.title}
                              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                            />
                          ) : (
                            <div className="flex h-full items-center justify-center">
                              <span className="font-serif text-2xl text-[#c8c5be]">ATF</span>
                            </div>
                          )}
                        </div>

                        {/* Content */}
                        <div className="flex flex-col justify-center">
                          <div className="flex flex-wrap items-center gap-3">
                            <time className="text-[12px] tabular-nums text-[#9e9a91]">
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
                            {linkPost && (
                              <>
                                <span className="text-[#e2e0db]">·</span>
                                <span className="flex items-center gap-1 text-[11px] font-medium uppercase tracking-[0.15em] text-[#9e9a91]">
                                  {post.link_domain}
                                  <svg width="10" height="10" viewBox="0 0 20 20" fill="none">
                                    <path d="M7 3h10m0 0v10m0-10L3 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                  </svg>
                                </span>
                              </>
                            )}
                          </div>

                          <h2 className="mt-3 font-serif text-[clamp(1.25rem,2.5vw,1.75rem)] font-semibold leading-snug text-[#1a1a1a] transition-colors group-hover:text-[#1a3a5c]">
                            {post.title}
                          </h2>

                          {excerptText && (
                            <p className="mt-3 max-w-xl text-[14px] leading-relaxed text-[#76726a] line-clamp-2">
                              {excerptText}
                            </p>
                          )}

                          <span className="mt-5 text-[12px] font-medium uppercase tracking-wider text-[#9e9a91] transition-colors group-hover:text-[#1a1a1a]">
                            {linkPost ? 'Διαβάστε στο ' + post.link_domain + ' →' : 'Διαβάστε περισσότερα →'}
                          </span>
                        </div>
                      </a>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
