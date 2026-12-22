import './globals.css'
import { BackToTop } from '../components/page-utilities'

const siteUrl = 'https://www.akoorwood.com'

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Akoor Wood - Furniture Jepara dan Mebel Minimalis Kayu Jati',
    template: '%s | Akoor Wood',
  },
  description:
    'Akoor Wood menghadirkan furniture kayu jati minimalis untuk rumah, kafe, restoran, dan hotel. Melayani pemesanan produk dan pembuatan mebel custom.',
  applicationName: 'Akoor Wood',
  keywords: [
    'furniture Jepara',
    'mebel Jepara',
    'furniture kayu',
    'kursi cafe',
    'kursi makan kayu',
    'meja kayu',
    'sofa custom',
    'furniture custom',
  ],
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'id_ID',
    url: siteUrl,
    siteName: 'Akoor Wood',
    title: 'Akoor Wood - Furniture Jepara dan Mebel Minimalis Kayu Jati',
    description:
      'Akoor Wood menghadirkan furniture kayu jati minimalis untuk rumah, kafe, restoran, dan hotel. Melayani pemesanan produk dan pembuatan mebel custom.',
    images: [
      {
        url: 'https://fzvatnaivygulzdxuegk.supabase.co/storage/v1/object/public/article-images/hero-desktop-natural-teak.webp',
        width: 1672,
        height: 941,
        alt: 'Furniture kayu Akoor Wood dalam interior ruang yang hangat',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Akoor Wood - Furniture Jepara dan Mebel Minimalis Kayu Jati',
    description:
      'Akoor Wood menghadirkan furniture kayu jati minimalis untuk rumah, kafe, restoran, dan hotel. Melayani pemesanan produk dan pembuatan mebel custom.',
    images: ['https://fzvatnaivygulzdxuegk.supabase.co/storage/v1/object/public/article-images/hero-desktop-natural-teak.webp'],
  },
  icons: {
    icon: [{ url: '/akoor-logo-transparant.png', type: 'image/png' }],
    shortcut: '/akoor-logo-transparant.png',
    apple: '/akoor-logo-transparant.png',
  },
}

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Akoor Wood',
  url: siteUrl,
  logo: `${siteUrl}/akoor-logo-transparant.png`,
  description:
    'Brand furniture Jepara yang menghadirkan furniture kayu dengan desain modern dan pengerjaan berkualitas.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="id" suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{__html:"try{if(localStorage.getItem('akoor-theme')==='dark')document.documentElement.dataset.theme='dark'}catch(e){}"}} /></head>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        {children}
        <BackToTop />
      </body>
    </html>
  )
}
