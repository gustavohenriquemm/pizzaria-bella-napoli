import type { Metadata } from 'next';
import { Cormorant_Garamond, Manrope } from 'next/font/google';
import './globals.css';

const manrope = Manrope({ variable: '--font-manrope', subsets: ['latin'] });
const cormorant = Cormorant_Garamond({ variable: '--font-cormorant', subsets: ['latin'], weight: ['400', '500', '600', '700'], style: ['normal', 'italic'] });

export const metadata: Metadata = {
  metadataBase: new URL('https://bella-pizza-eventos.sassy-goat-9222.chatgpt.site'),
  title: 'Pizza Social | Rodízio de pizza no seu evento',
  description: 'Rodízio de pizza artesanal no seu evento com forno, pizzaiolo, equipe e três horas de serviço completo.',
  icons: { icon: '/pizza-social-logo.png' },
  openGraph: {
    title: 'Pizza Social | A gente cuida de tudo. Você só aproveita.',
    description: 'Rodízio artesanal com pizzas doces e salgadas assadas na hora no seu evento.',
    locale: 'pt_BR',
    type: 'website',
    images: [{ url: '/hero-pizza.png', width: 1536, height: 1024, alt: 'Pizza artesanal saindo do forno a lenha' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Pizza Social',
    description: 'Rodízio de pizza no seu evento. Boa companhia. Zero preocupação.',
    images: ['/hero-pizza.png'],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="pt-BR"><body className={`${manrope.variable} ${cormorant.variable} antialiased`}>{children}</body></html>;
}
