import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="border-t border-[#e2e0db]">
      {/* Upper footer */}
      <div className="mx-auto max-w-6xl px-6 py-16 lg:px-8">
        <div className="grid gap-12 md:grid-cols-3">
          {/* Brand */}
          <div>
            <p className="font-serif text-lg font-semibold text-[#111]">
              ATFgroup
            </p>
            <p className="mt-1 text-[13px] tracking-wide text-[#76726a]">
              Χαντές Μιχάλης
            </p>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#5c584f]">
              Ολοκληρωμένες λογιστικές και φοροτεχνικές υπηρεσίες
              για επιχειρήσεις και ιδιώτες.
            </p>
          </div>

          {/* Links */}
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#9e9a91]">
              Πλοήγηση
            </p>
            <nav className="mt-5 flex flex-col gap-3">
              <Link href="/" className="text-sm text-[#45423b] transition-colors hover:text-[#111]">
                Αρχική
              </Link>
              <Link href="/#υπηρεσίες" className="text-sm text-[#45423b] transition-colors hover:text-[#111]">
                Υπηρεσίες
              </Link>
              <Link href="/news" className="text-sm text-[#45423b] transition-colors hover:text-[#111]">
                Νέα & Ανακοινώσεις
              </Link>
              <Link href="/#επικοινωνία" className="text-sm text-[#45423b] transition-colors hover:text-[#111]">
                Επικοινωνία
              </Link>
            </nav>
          </div>

          {/* Contact */}
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#9e9a91]">
              Στοιχεία Επικοινωνίας
            </p>
            <div className="mt-5 space-y-3 text-sm text-[#45423b]">
              <p>Μακεδονομάχων 12</p>
              <p>Χαλάστρα 573 00</p>
              <a
                href="tel:2310729960"
                className="block transition-colors hover:text-[#111]"
              >
                231 072 9960
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-[#e2e0db]/60">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-6 py-5 text-[12px] text-[#9e9a91] md:flex-row lg:px-8">
          <p>© {new Date().getFullYear()} ATFgroup. Με επιφύλαξη παντός δικαιώματος.</p>
          <p>Χαντές Μιχάλης — Λογιστικές & Φοροτεχνικές Υπηρεσίες</p>
        </div>
      </div>
    </footer>
  );
}
