'use client';

export default function LinkPreview({ url, title, description, image, domain, favicon }) {
  if (!url) return null;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="group my-8 block overflow-hidden border border-[#e2e0db] transition-colors hover:border-[#9e9a91]"
    >
      {/* Image */}
      {image && (
        <div className="aspect-[1.91/1] w-full overflow-hidden bg-[#f0eeeb]">
          <img
            src={image}
            alt={title || ''}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
            onError={(e) => { e.target.parentElement.style.display = 'none'; }}
          />
        </div>
      )}

      <div className="px-5 py-4">
        {/* Domain */}
        <div className="flex items-center gap-2">
          {favicon && (
            <img
              src={favicon}
              alt=""
              className="h-4 w-4"
              onError={(e) => { e.target.style.display = 'none'; }}
            />
          )}
          <span className="text-[11px] uppercase tracking-wider text-[#9e9a91]">
            {domain}
          </span>
          <svg width="14" height="14" viewBox="0 0 20 20" fill="none" className="ml-auto text-[#c8c5be] transition-transform group-hover:translate-x-0.5">
            <path d="M7 3h10m0 0v10m0-10L3 17" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>

        {/* Title */}
        {title && (
          <h4 className="mt-2 font-serif text-[17px] font-semibold leading-snug text-[#1a1a1a] group-hover:text-[#1a3a5c]">
            {title}
          </h4>
        )}

        {/* Description */}
        {description && (
          <p className="mt-1.5 line-clamp-2 text-[13px] leading-relaxed text-[#76726a]">
            {description}
          </p>
        )}
      </div>
    </a>
  );
}
