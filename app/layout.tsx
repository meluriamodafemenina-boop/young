import './globals.css';
import type { Metadata } from 'next';
export const metadata: Metadata = {
 title: 'Harrison & Loft | Medical & Psychological Department',
 description: 'Plataforma de evaluación cognitiva — Harrison & Loft'
};
export default function RootLayout({children}:{children:React.ReactNode}) {
 return <html lang="es"><body>{children}</body></html>;
}
