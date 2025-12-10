export function HeroSection() {
  return (
    <section className="w-full py-24 md:py-32 lg:py-40 bg-gradient-to-b from-secondary to-accent relative overflow-hidden">
      <div className="absolute -top-20 -left-20 w-64 h-64 bg-white/20 rounded-full"></div>
      <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-white/20 rounded-full"></div>
      <div className="container mx-auto px-4 md:px-6 text-center relative">
        <h1 className="text-5xl font-bold tracking-tight sm:text-6xl md:text-7xl lg:text-8xl font-headline">
          <span className="text-pink-400">+3000 Moldes</span>
          <br />
          <span className="text-foreground">de E.V.A</span>
        </h1>
        <p className="mx-auto max-w-[700px] text-foreground/80 md:text-xl mt-6">
          Conquiste sua independência!
        </p>
      </div>
    </section>
  );
}
