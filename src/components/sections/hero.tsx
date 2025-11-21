import { heroData } from '@/lib/data';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowDown } from 'lucide-react';

export function Hero() {
  return (
    <section id="home" className="relative min-h-[calc(100vh-5rem)] flex items-center justify-center text-center py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 z-10">
        <h1 className="text-5xl md:text-7xl font-headline font-extrabold text-primary tracking-tighter animate-fade-in-down">
          {heroData.name}
        </h1>
        <p className="mt-4 text-xl md:text-2xl font-headline font-medium text-foreground/80 animate-fade-in-down delay-200">
          {heroData.title}
        </p>
        <p className="mt-6 max-w-2xl mx-auto text-lg text-muted-foreground animate-fade-in-up delay-400">
          {heroData.statement}
        </p>
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up delay-600">
          <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
            <Link href="#projects">View My Work</Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href="#contact">Get in Touch</Link>
          </Button>
        </div>
      </div>
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2">
        <Link href="#about" aria-label="Scroll to about section">
          <ArrowDown className="h-8 w-8 text-primary animate-bounce"/>
        </Link>
      </div>
    </section>
  );
}
