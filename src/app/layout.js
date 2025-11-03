import './globals.css';
import './stylesheet.css';

export const metadata = {
  title: 'Mini-Storefront',
  description: 'A React + Next.js e-commerce storefront',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}