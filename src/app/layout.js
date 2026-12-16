import './globals.css';
import './gradient.scss';
import { Roboto_Mono } from 'next/font/google';

const robotoMono = Roboto_Mono({
  subsets: ['latin'],
  variable: '--font-roboto-mono',
  weight: ['300', '400', '500', '600', '700'],
  display: 'swap',
});

export const metadata = {
  title: 'Pratik Fandade - Software Engineer',
  description:
    'Pratik Fandade is a Software Engineer building AI developer tooling at Meta, with experience in distributed systems, cloud infrastructure, and production reliability.',
  keywords: [
    'Pratik Fandade',
    'Software Engineer',
    'Distributed Systems',
    'Go',
    'Python',
    'Open-Source Contributor',
    'Portfolio',
  ],
  authors: [{ name: 'Pratik Fandade' }],
  verification: {
    google: 'BjVhy_yw7k0zpqLS_jgKMJxfE-CqUjIbOnW7ZGTcl0k',
  },
  openGraph: {
    title: 'Pratik Fandade - Software Engineer',
    description:
      'Pratik Fandade is a Software Engineer building AI developer tooling at Meta, with experience in distributed systems, cloud infrastructure, and production reliability.',
    url: 'https://pratikfandade.vercel.app',
    images: [
      'https://pratikfandade.vercel.app/_next/image?url=%2Fimages%2Fhero.png&w=1080&q=75',
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Pratik Fandade - Software Engineer',
    description:
      'Pratik Fandade is a Software Engineer building AI developer tooling at Meta, with experience in distributed systems, cloud infrastructure, and production reliability.',
    images: [
      'https://pratikfandade.vercel.app/_next/image?url=%2Fimages%2Fhero.png&w=1080&q=75',
    ],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark">
      <body className={`${robotoMono.variable} antialiased`}>{children}</body>
    </html>
  );
}
