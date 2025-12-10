
import { Button } from "@/components/ui/button";
import Link from "next/link";

export function PaywallSection() {
  return (
    <section id="offer" className="w-full py-12 md:py-24 lg:py-32 bg-secondary/30">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto max-w-2xl text-center bg-card/80 backdrop-blur-sm p-8 md:p-12 rounded-2xl shadow-2xl border border-primary/20">
          <p className="text-lg font-semibold text-foreground">
            ⏳ Seu acesso gratuito terminou 💖
          </p>
          <h2 className="text-3xl md:text-4xl font-bold font-headline mt-4">
            Kit Completo com +3000 Moldes de E.V.A
          </h2>
          <div className="my-8">
            <p className="text-5xl md:text-6xl font-bold text-foreground">R$ 97,00</p>
            <p className="text-muted-foreground mt-2">Acesso vitalício • Pagamento único</p>
          </div>
          <div className="border-dashed border-2 border-muted-foreground/50 rounded-lg p-4 md:p-6 bg-muted/50">
            <p className="font-semibold uppercase text-sm tracking-wider">Chave PIX (copia e cola)</p>
            <p className="text-lg md:text-xl font-mono bg-background p-3 rounded-md mt-2 break-all shadow-inner">
              moldechic.pix@email.com
            </p>
          </div>
          <Button asChild size="lg" className="mt-8 w-full max-w-sm uppercase text-base md:text-lg h-14 bg-[#25D366] hover:bg-[#128C7E] text-white font-bold tracking-wide">
            <Link href="https://wa.me/5511999999999?text=Ol%C3%A1!%20Gostaria%20de%20confirmar%20meu%20pagamento%20para%20o%20Kit%20de%20Moldes.">
              Confirmar pagamento no WhatsApp
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
