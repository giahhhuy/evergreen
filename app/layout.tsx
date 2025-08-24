import type { Metadata } from 'next'
import './globals.css'
import AOSProvider from './components/AOSProvider'

export const metadata: Metadata = {
  title: 'EverGreen - Công nghệ Xanh cho Tương lai Bền vững',
  description: 'EverGreen chuyên về các công nghệ xanh và dự án xanh, mang đến giải pháp bền vững cho môi trường.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="vi">
      <body className="bg-white text-gray-900">
        <AOSProvider />
        {children}
      </body>
    </html>
  )
}
