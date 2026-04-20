import Hero from '@/components/Hero';
import About from '@/components/About';
import Achievements from '@/components/Achievements';

export default function Home() {
  return (
    <main>
      <Hero />
      <About />
      <Achievements />
      
      <footer className="py-4 text-center border-top border-secondary border-opacity-10 mt-5">
        <p className="text-muted mb-0 small">
          © {new Date().getFullYear()} Sabarni Mukherjee. Designed & Built with Next.js
        </p>
      </footer>
    </main>
  );
}
