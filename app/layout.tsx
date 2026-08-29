import type { Metadata } from 'next';
import { Cormorant_Garamond, Manrope } from 'next/font/google';
import './globals.css';

const manrope = Manrope({ variable: '--font-manrope', subsets: ['latin'] });
const cormorant = Cormorant_Garamond({ variable: '--font-cormorant', subsets: ['latin'], weight: ['400', '500', '600', '700'], style: ['normal', 'italic'] });

export const metadata: Metadata = {
  metadataBase: new URL('https://bellapizzaeventos.com.br'),
  title: 'Bella Pizza Eventos | Pizza artesanal para momentos inesquecíveis',
  description: 'Experiência de pizza artesanal com forno a lenha para casamentos, aniversários e eventos corporativos.',
  openGraph: {
    title: 'Bella Pizza Eventos | Levamos o forno. Criamos momentos.',
    description: 'Pizza artesanal com forno a lenha e serviço completo para eventos inesquecíveis.',
    locale: 'pt_BR',
    type: 'website',
    images: [{ url: '/hero-pizza.png', width: 1536, height: 1024, alt: 'Pizza artesanal saindo do forno a lenha' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Bella Pizza Eventos',
    description: 'Levamos o forno. Criamos momentos.',
    images: ['/hero-pizza.png'],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="pt-BR"><body className={`${manrope.variable} ${cormorant.variable} antialiased`}>{children}</body></html>;
}
