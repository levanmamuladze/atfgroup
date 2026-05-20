'use client';

export default function ContactForm() {
  function handleSubmit(e) {
    e.preventDefault();
  }

  return (
    <form className="mt-10 space-y-8" onSubmit={handleSubmit}>
      <div className="grid gap-8 md:grid-cols-2">
        <div>
          <label className="block text-[12px] font-medium uppercase tracking-wider text-[#9e9a91]">
            Ονοματεπώνυμο
          </label>
          <input
            type="text"
            className="mt-2 w-full border-b border-[#c8c5be] bg-transparent pb-3 text-[15px] text-[#1a1a1a] outline-none transition-colors placeholder:text-[#c8c5be] focus:border-[#1a1a1a]"
          />
        </div>
        <div>
          <label className="block text-[12px] font-medium uppercase tracking-wider text-[#9e9a91]">
            Email
          </label>
          <input
            type="email"
            className="mt-2 w-full border-b border-[#c8c5be] bg-transparent pb-3 text-[15px] text-[#1a1a1a] outline-none transition-colors placeholder:text-[#c8c5be] focus:border-[#1a1a1a]"
          />
        </div>
      </div>

      <div>
        <label className="block text-[12px] font-medium uppercase tracking-wider text-[#9e9a91]">
          Τηλέφωνο
        </label>
        <input
          type="tel"
          className="mt-2 w-full border-b border-[#c8c5be] bg-transparent pb-3 text-[15px] text-[#1a1a1a] outline-none transition-colors placeholder:text-[#c8c5be] focus:border-[#1a1a1a]"
        />
      </div>

      <div>
        <label className="block text-[12px] font-medium uppercase tracking-wider text-[#9e9a91]">
          Μήνυμα
        </label>
        <textarea
          rows={5}
          className="mt-2 w-full border-b border-[#c8c5be] bg-transparent pb-3 text-[15px] text-[#1a1a1a] outline-none transition-colors placeholder:text-[#c8c5be] focus:border-[#1a1a1a]"
        />
      </div>

      <div className="flex items-center justify-between pt-4">
        <p className="max-w-xs text-[12px] leading-relaxed text-[#9e9a91]">
          Θα επικοινωνήσουμε μαζί σας το συντομότερο δυνατό.
        </p>
        <button
          type="submit"
          className="bg-[#1a1a1a] px-8 py-3.5 text-[12px] font-medium tracking-wider text-white uppercase transition-colors hover:bg-[#333]"
        >
          Αποστολή
        </button>
      </div>
    </form>
  );
}
