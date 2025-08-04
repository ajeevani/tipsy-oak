import '../styles/globals.css'

export const metadata = {
  title: 'Tipsy Oak',
  description: 'Liquor and Cigar Store - Tipsy Oak',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body>{children}</body>
    </html>
  )
}
