import type { Metadata } from 'next'
import { Cinzel_Decorative, IM_Fell_English, Courier_Prime } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { ThemeProvider } from '@/components/theme-provider'
import { MotionProvider } from '@/components/motion-provider'
import './globals.css'

const cinzel = Cinzel_Decorative({
  subsets: ['latin'],
  weight: ['400', '700', '900'],
  variable: '--font-cinzel',
})

const fell = IM_Fell_English({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-fell',
})

const courier = Courier_Prime({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-courier',
})

export const metadata: Metadata = {
  title: 'Ayman Gharib | DevOps & Cloud Engineer',
  description: 'AWS-certified DevOps and Cloud Infrastructure Engineer specializing in AI/ML pipelines, cloud-native microservices, and scalable infrastructure across AWS, Azure, and GCP.',
  keywords: ['DevOps', 'Cloud Engineer', 'AWS', 'Azure', 'GCP', 'Terraform', 'Kubernetes', 'AI/ML', 'Infrastructure'],
  authors: [{ name: 'Ayman Gharib' }],
  openGraph: {
    title: 'Ayman Gharib | DevOps & Cloud Engineer',
    description: 'AWS-certified engineer deploying AI/ML pipelines, cloud-native microservices, and scalable infrastructure.',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Ayman Gharib | DevOps & Cloud Engineer',
    description: 'AWS-certified engineer deploying AI/ML pipelines, cloud-native microservices, and scalable infrastructure.',
  },
  icons: {
    icon: [
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
      {
        url: '/icon.svg',
        sizes: '32x32',
      },
    ],
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${cinzel.variable} ${fell.variable} ${courier.variable} font-sans antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
          disableTransitionOnChange
        >
          <MotionProvider>
            {children}
          </MotionProvider>
        </ThemeProvider>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
