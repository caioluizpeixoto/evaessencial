
import { Button } from "@/components/ui/button";
import { CheckCircle2 } from "lucide-react";
import Link from "next/link";

const features = [
  "Acesso vitalício e ilimitado",
  "Mais de 750 moldes exclusivos e premium",
  "Todo o material em PDF organizado por categorias",
  "Lista completa de materiais para iniciar",
  "Aulas detalhadas em vídeo com passo a passo",
  "Acesso ao Grupo VIP de alunas no WhatsApp",
  "Certificado de conclusão exclusivo",
];

export function PremiumDetails() {
  return (
    <section id="premium" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container mx-auto px-4 md:px-6 max-w-3xl">
        <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold font-headline">
                O que mais você recebe no Acesso Premium?
            </h2>
        </div>
        <ul className="grid gap-4">
          {features.map((feature, index) => (
            <li key={index} className="flex items-start gap-4 p-4 rounded-lg bg-card shadow-sm border border-border/50">
              <CheckCircle2 className="h-6 w-6 text-green-500 shrink-0 mt-1" />
              <span className="text-lg text-foreground">{feature}</span>
            </li>
          ))}
        </ul>
        <div className="text-center mt-12">
            <Button asChild size="lg" className="w-full max-w-md uppercase text-base md:text-lg h-14 font-bold tracking-wide">
                <Link href="#offer">Garantir Acesso Premium</Link>
            </Button>
        </div>
      </div>
    </section>
  );
}
