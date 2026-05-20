import Link from 'next/link';
import { getLatestPosts } from '@/lib/db';
import { formatDate, categoryLabels } from '@/lib/utils';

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

export default async function NewsSection() {
  let posts = fallbackPosts;
  try {
    const dbPosts = await getLatestPosts(3);
    if (dbPosts && dbPosts.length > 0) posts = dbPosts;
  } catch {}

  return (
    <section className="border-b border-[#e2e0db]/60">
      <div className="mx-auto max-w-6xl px-6 py-20 lg:px-8 lg:py-28">
        <div className="mb-16 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.25em] text-[#9e9a91]">Ενημέρωση</p>
            <h2 className="mt-4 font-serif text-[clamp(1.75rem,3.5vw,2.75rem)] font-semibold leading-tight text-[#111]">
              Νέα & Ανακοινώσεις
            </h2>
          </div>
          <Link href="/news" className="editorial-link text-[13px] font-medium tracking-wider text-[#45423b] uppercase">
            Προβολή όλων
          </Link>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {posts.map((post) => {
            const image = post.image_url || post.link_image;
            const excerptText = post.excerpt || post.link_description;
            const isLink = !!post.link_url;
            const href = isLink ? post.link_url : `/news/${post.slug}`;

            return (
              <article key={post.id} className="group">
                <a href={href} target={isLink ? '_blank' : undefined} rel={isLink ? 'noopener noreferrer' : undefined}>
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
                        <span className="font-serif text-xl text-[#c8c5be]">ATF</span>
                      </div>
                    )}
                  </div>

                  <div className="mt-4">
                    <div className="flex flex-wrap items-center gap-2">
                      <time className="text-[11px] tabular-nums text-[#9e9a91]">
                        {formatDate(post.published_at)}
                      </time>
                      {post.category && (
                        <>
                          <span className="text-[#e2e0db]">·</span>
                          <span className="text-[10px] font-medium uppercase tracking-[0.15em] text-[#9e9a91]">
                            {categoryLabels[post.category] || post.category}
                          </span>
                        </>
                      )}
                      {isLink && (
                        <>
                          <span className="text-[#e2e0db]">·</span>
                          <span className="flex items-center gap-1 text-[10px] font-medium uppercase tracking-[0.15em] text-[#9e9a91]">
                            {post.link_domain}
                            <svg width="8" height="8" viewBox="0 0 20 20" fill="none">
                              <path d="M7 3h10m0 0v10m0-10L3 17" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                          </span>
                        </>
                      )}
                    </div>

                    <h3 className="mt-2 font-serif text-lg font-semibold leading-snug text-[#1a1a1a] transition-colors group-hover:text-[#1a3a5c]">
                      {post.title}
                    </h3>

                    {excerptText && (
                      <p className="mt-2 text-[13px] leading-relaxed text-[#76726a] line-clamp-2">
                        {excerptText}
                      </p>
                    )}
                  </div>
                </a>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
