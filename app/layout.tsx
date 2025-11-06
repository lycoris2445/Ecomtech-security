import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin', 'vietnamese'] })

export const metadata: Metadata = {
  title: 'Self-Check Security Tool - Công cụ tự kiểm tra bảo mật website',
  description: 'Công cụ giúp chủ website SME tự kiểm tra mức độ bảo mật và nhận khuyến nghị cải thiện',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="vi">
      <body className={inter.className}>
        {children}
      </body>
    </html>
  )
}
