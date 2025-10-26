import './globals.css'
import React from 'react'
export const metadata = {
  title: 'CleanMind AI',
  description: 'AI-powered data cleaning assistant'
}
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  )
}
