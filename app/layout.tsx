import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Ali Murad | Aspiring Cloud Data Engineer',
  description: 'Portfolio of Ali Murad, Computer Science student and aspiring Cloud Data Engineer based in Karachi, Pakistan.',
  metadataBase: new URL('https://example.com'),
  openGraph: { title: 'Ali Murad | Cloud Data Engineer', description: 'Building the future with data, cloud and technology.', type: 'website' }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
