import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = { title: 'BookSpace — Find your next good read', description: 'A thoughtfully curated digital recommendation library.' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }
