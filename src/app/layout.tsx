import type { Metadata } from 'next';
import { Gasoek_One, Alumni_Sans, Onest } from 'next/font/google';
import '@/styles/tokens.css';
import '@/styles/globals.css';
import { AppShell } from '@/components/chrome/AppShell';
import { OWNER } from '@/data/portfolio';

const gasoekOne = Gasoek_One({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-gasoek-one',
  display: 'swap',
});

const alumniSans = Alumni_Sans({
  weight: ['500', '700'],
  subsets: ['latin'],
  variable: '--font-alumni-sans',
  display: 'swap',
});

const onest = Onest({
  weight: ['400', '500', '600', '700'],
  subsets: ['latin'],
  variable: '--font-onest',
  display: 'swap',
});

export const metadata: Metadata = {
  title: `${OWNER.name} (${OWNER.handle}) · Creative Web & AI Systems`,
  description:
    'Portfolio of Ayush Kumar Jha (ayujha-dev): 1st-year B.Tech CSE (AI) student building calm minimalist web apps, browser AI experiments, and software alongside BL4NK.',
  icons: {
    icon: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' fill='%23D6E7FF'/%3E%3Crect x='2' y='2' width='60' height='60' fill='none' stroke='%230B1221' stroke-width='4'/%3E%3Ctext x='50%25' y='55%25' dominant-baseline='middle' text-anchor='middle' font-family='sans-serif' font-weight='900' font-size='24' fill='%230B1221'%3EAYJ%3C/text%3E%3C/svg%3E",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      data-theme="normal"
      suppressHydrationWarning
      className={`${gasoekOne.variable} ${alumniSans.variable} ${onest.variable}`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem('ayujha-theme');if(t==='gold')document.documentElement.dataset.theme='gold';}catch(e){}`,
          }}
        />
      </head>
      <body>
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
