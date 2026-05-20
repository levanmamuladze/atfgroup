import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import NewsSection from '@/components/NewsSection';
import ContactForm from '@/components/ContactForm';

export const revalidate = 60;

const services = [
  {
    title: 'Μισθοδοσία',
    description: 'Πλήρης διαχείριση μισθοδοσίας, εργοδοτικών εισφορών και μηνιαίων υποχρεώσεων.',
  },
  {
    title: 'Φοροτεχνικές Υπηρεσίες',
    description: 'Φορολογικός σχεδιασμός, δηλώσεις εισοδήματος και εκπροσώπηση ενώπιον αρχών.',
  },
  {
    title: 'Ηλεκτρονικές Δηλώσεις',
    description: 'Υποβολή δηλώσεων μέσω TAXISnet, e-ΕΦΚΑ και λοιπών ηλεκτρονικών πλατφορμών.',
  },
  {
    title: 'Έναρξη Επιχειρήσεων',
    description: 'Ίδρυση εταιρειών, επιλογή νομικής μορφής και ολοκλήρωση γραφειοκρατικών διαδικασιών.',
  },
  {
    title: 'Εργατικά Θέματα',
    description: 'Συμβάσεις εργασίας, ωράρια, άδειες και διαχείριση εργατικών σχέσεων.',
  },
  {
    title: 'Συμβουλευτική Επιχειρήσεων',
    description: 'Στρατηγική καθοδήγηση για οικονομικές αποφάσεις, ανάπτυξη και βελτιστοποίηση.',
  },
];

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        {/* ─── HERO ─── */}
        <section className="relative border-b border-[#e2e0db]/60">
          <div className="mx-auto max-w-6xl px-6 pb-20 pt-20 lg:px-8 lg:pb-28 lg:pt-24">
            <div className="max-w-3xl">
              <p className="animate-fade-up text-[11px] font-medium uppercase tracking-[0.25em] text-[#9e9a91]">
                Λογιστικό Γραφείο · Χαλάστρα, Θεσσαλονίκη
              </p>

              <h1 className="animate-fade-up animation-delay-100 mt-6 font-serif text-[clamp(2.25rem,5vw,3.75rem)] font-semibold leading-[1.15] tracking-tight text-[#111]">
                Αξιόπιστη λογιστική υποστήριξη για επιχειρήσεις και ιδιώτες.
              </h1>

              <p className="animate-fade-up animation-delay-200 mt-8 max-w-xl text-[17px] leading-relaxed text-[#5c584f]">
                Η ATFgroup προσφέρει ολοκληρωμένες λογιστικές, φοροτεχνικές
                και συμβουλευτικές υπηρεσίες με συνέπεια, εμπιστοσύνη
                και προσωπική εξυπηρέτηση.
              </p>

              <div className="animate-fade-up animation-delay-300 mt-10 flex flex-wrap items-center gap-5">
                <a
                  href="tel:2310729960"
                  className="bg-[#1a1a1a] px-7 py-3.5 text-[13px] font-medium tracking-wider text-white uppercase transition-colors hover:bg-[#333]"
                >
                  Καλέστε μας
                </a>
                <Link
                  href="/news"
                  className="editorial-link text-[13px] font-medium tracking-wider text-[#45423b] uppercase"
                >
                  Δείτε τα νέα μας
                </Link>
              </div>
            </div>
          </div>

          {/* Decorative line */}
          <div className="absolute bottom-0 right-8 top-20 hidden w-px bg-[#e2e0db]/60 lg:block" style={{ right: '20%' }} />
        </section>

        {/* ─── SERVICES ─── */}
        <section id="υπηρεσίες" className="border-b border-[#e2e0db]/60">
          <div className="mx-auto max-w-6xl px-6 py-20 lg:px-8 lg:py-28">
            <div className="mb-16 max-w-2xl">
              <p className="text-[11px] font-medium uppercase tracking-[0.25em] text-[#9e9a91]">
                Υπηρεσίες
              </p>
              <h2 className="mt-4 font-serif text-[clamp(1.75rem,3.5vw,2.75rem)] font-semibold leading-tight text-[#111]">
                Ολοκληρωμένες λύσεις για κάθε λογιστική ανάγκη.
              </h2>
            </div>

            <div className="grid gap-0 md:grid-cols-2">
              {services.map((service, i) => (
                <div
                  key={service.title}
                  className="group border-t border-[#e2e0db] py-8 pr-8 md:odd:pr-12 md:even:pl-12 md:even:border-l"
                >
                  <div className="flex items-start gap-5">
                    <span className="mt-1 text-[13px] tabular-nums text-[#c8c5be]">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <div>
                      <h3 className="font-serif text-lg font-semibold text-[#1a1a1a] transition-colors group-hover:text-[#1a3a5c]">
                        {service.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#76726a]">
                        {service.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ─── TRUST / ABOUT ─── */}
        <section className="bg-[#111] text-white">
          <div className="mx-auto max-w-6xl px-6 py-20 lg:px-8 lg:py-28">
            <div className="grid gap-16 lg:grid-cols-[1fr_1px_1fr]">
              {/* Left — Philosophy */}
              <div>
                <p className="text-[11px] font-medium uppercase tracking-[0.25em] text-[#76726a]">
                  Η φιλοσοφία μας
                </p>
                <h2 className="mt-5 font-serif text-[clamp(1.5rem,3vw,2.25rem)] font-light leading-snug text-white/90">
                  Πιστεύουμε ότι η λογιστική δεν είναι απλά αριθμοί —
                  είναι η βάση για σωστές επιχειρηματικές αποφάσεις.
                </h2>
                <p className="mt-6 text-[15px] leading-relaxed text-white/50">
                  Με πάνω από μία δεκαετία εμπειρίας, η ATFgroup συνδυάζει
                  τεχνική κατάρτιση με ανθρώπινη προσέγγιση. Κάθε πελάτης
                  αντιμετωπίζεται με προσοχή, εμπιστευτικότητα και δέσμευση
                  στην ποιότητα.
                </p>
              </div>

              {/* Divider */}
              <div className="hidden bg-white/10 lg:block" />

              {/* Right — Stats + testimonial */}
              <div className="flex flex-col justify-between">
                <blockquote>
                  <p className="font-serif text-xl font-light leading-relaxed text-white/80 italic">
                    «Εξαιρετικό επίπεδο επαγγελματισμού και πάντα
                    διαθέσιμοι για οτιδήποτε χρειαστήκαμε.»
                  </p>
                  <footer className="mt-5 text-[13px] text-white/40">
                    — Αξιολόγηση πελάτη, Google Reviews
                  </footer>
                </blockquote>

                <div className="mt-12 grid grid-cols-3 gap-6 border-t border-white/10 pt-8">
                  <div>
                    <p className="font-serif text-3xl font-semibold text-white">
                      5.0
                    </p>
                    <p className="mt-1 text-[12px] text-white/40">
                      Google Rating
                    </p>
                  </div>
                  <div>
                    <p className="font-serif text-3xl font-semibold text-white">
                      10+
                    </p>
                    <p className="mt-1 text-[12px] text-white/40">
                      Χρόνια εμπειρίας
                    </p>
                  </div>
                  <div>
                    <p className="font-serif text-3xl font-semibold text-white">
                      100%
                    </p>
                    <p className="mt-1 text-[12px] text-white/40">
                      Αφοσίωση
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ─── NEWS SECTION ─── */}
        <NewsSection />

        {/* ─── CONTACT ─── */}
        <section id="επικοινωνία" className="border-t border-[#e2e0db]/60">
          <div className="mx-auto max-w-6xl px-6 py-20 lg:px-8 lg:py-28">
            <div className="grid gap-16 lg:grid-cols-[1fr_1fr]">
              {/* Left — Info */}
              <div>
                <p className="text-[11px] font-medium uppercase tracking-[0.25em] text-[#9e9a91]">
                  Επικοινωνία
                </p>
                <h2 className="mt-5 font-serif text-[clamp(1.75rem,3.5vw,2.75rem)] font-semibold leading-tight text-[#111]">
                  Είμαστε εδώ για κάθε ερώτηση ή ανάγκη σας.
                </h2>

                <div className="mt-12 space-y-10">
                  <div>
                    <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#9e9a91]">
                      Διεύθυνση
                    </p>
                    <p className="mt-3 font-serif text-xl leading-relaxed text-[#1a1a1a]">
                      Μακεδονομάχων 12<br />
                      Χαλάστρα 573 00
                    </p>
                  </div>

                  <div>
                    <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#9e9a91]">
                      Τηλέφωνο
                    </p>
                    <a
                      href="tel:2310729960"
                      className="mt-3 block font-serif text-xl text-[#1a1a1a] transition-colors hover:text-[#1a3a5c]"
                    >
                      231 072 9960
                    </a>
                  </div>

                  <div>
                    <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#9e9a91]">
                      Ωράριο
                    </p>
                    <p className="mt-3 text-[15px] leading-relaxed text-[#5c584f]">
                      Δευτέρα – Παρασκευή<br />
                      08:30 – 17:00
                    </p>
                  </div>
                </div>
              </div>

              {/* Right — Form */}
              <div className="border-t border-[#e2e0db] pt-10 lg:border-l lg:border-t-0 lg:pl-16 lg:pt-0">
                <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#9e9a91]">
                  Φόρμα Επικοινωνίας
                </p>
                <h3 className="mt-3 font-serif text-2xl font-semibold text-[#111]">
                  Στείλτε μας μήνυμα
                </h3>

                <ContactForm />
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
