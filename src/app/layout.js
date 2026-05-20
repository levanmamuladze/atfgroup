import './globals.css';

// NOTE: In production, replace with Google Fonts for premium typography:
// import { Source_Serif_4, DM_Sans } from 'next/font/google';
// const sourceSerif = Source_Serif_4({ variable: '--font-source-serif', subsets: ['latin', 'greek'], ... });
// const dmSans = DM_Sans({ variable: '--font-dm-sans', subsets: ['latin', 'latin-ext'], ... });

export const metadata = {
  title: {
    default: 'ATFgroup — Λογιστικές Υπηρεσίες | Χαντές Μιχάλης',
    template: '%s — ATFgroup',
  },
  description:
    'Ολοκληρωμένες λογιστικές και φοροτεχνικές υπηρεσίες για επιχειρήσεις και ιδιώτες. Μισθοδοσία, φορολογικές δηλώσεις, έναρξη επιχειρήσεων. Χαλάστρα, Θεσσαλονίκη.',
  keywords: [
    'λογιστικό γραφείο',
    'λογιστής Χαλάστρα',
    'φοροτεχνικές υπηρεσίες',
    'μισθοδοσία',
    'φορολογικές δηλώσεις',
    'ATFgroup',
    'Χαντές Μιχάλης',
    'λογιστής Θεσσαλονίκη',
  ],
  openGraph: {
    title: 'ATFgroup — Λογιστικές Υπηρεσίες',
    description:
      'Ολοκληρωμένες λογιστικές και φοροτεχνικές υπηρεσίες για επιχειρήσεις και ιδιώτες.',
    locale: 'el_GR',
    type: 'website',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="el">
      <head>
        {/* Premium Google Fonts — loaded via <link> for reliability */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Source+Serif+4:ital,opsz,wght@0,8..60,300;0,8..60,400;0,8..60,600;0,8..60,700;1,8..60,300;1,8..60,400&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;1,9..40,300;1,9..40,400&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-[#fafaf8] text-[#1a1a1a] antialiased" style={{ fontFamily: "'DM Sans', system-ui, sans-serif" }}>
        {children}
      </body>
    </html>
  );
}
