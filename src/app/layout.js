import 'bootstrap/dist/css/bootstrap.min.css';
import './globals.css';
import Navigation from '@/components/Navigation';

export const metadata = {
  title: 'Sabarni Mukherjee | Web Developer',
  description: 'Portfolio of Sabarni Mukherjee, Web Developer and student at Brainware University.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navigation />
        {children}
      </body>
    </html>
  );
}
