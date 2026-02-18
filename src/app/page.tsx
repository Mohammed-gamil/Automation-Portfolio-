import { Hero } from "@/components/home/Hero";

export default function Home() {
  return (
    <main className="min-h-screen bg-bg-base relative">
      <Hero />
      <footer className="border-t border-white/5 bg-bg-base py-12">
        <div className="container mx-auto px-4 text-center text-sm text-text-subtle font-mono">
          <p>&copy; {new Date().getFullYear()} NinjaDevs. Engineered for resilience.</p>
        </div>
      </footer>
    </main>
  );
}
