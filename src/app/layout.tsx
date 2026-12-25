import type { Metadata } from 'next';
import { Berkshire_Swash } from 'next/font/google';
import './globals.css';

const festive = Berkshire_Swash({ weight: '400', subsets: ['latin'], variable: '--font-festive' });

export const metadata: Metadata = {
  title: 'God Jul Betty!',
  description: 'Tre julklappar att öppna, men bara en kan vara den rätta.',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en" className={festive.variable}>
      <body>{children}</body>
    </html>
  );
}
