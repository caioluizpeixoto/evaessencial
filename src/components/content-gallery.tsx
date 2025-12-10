
import { PlaceHolderImages } from "@/lib/placeholder-images";
import {
  Card,
  CardContent,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Image from "next/image";

export function ContentGallery() {
  const galleryItems = PlaceHolderImages;

  const getSubtitle = (description: string) => {
    if (description.toLowerCase().includes("bônus")) {
      return "Item Bônus.";
    }
    if (description.toLowerCase().includes("curso")) {
      return "Item de conteúdo (Curso).";
    }
    if (description.toLowerCase().includes("pacote")) {
      return "Pacote de Moldes de E.V.A.";
    }
    if (description.toLowerCase() === "molde lilo stitch") {
      return "Molde de E.V.A."
    }
    return "Moldes de E.V.A.";
  }

  return (
    <section id="gallery" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container mx-auto px-4 md:px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 justify-items-center">
        {galleryItems.map((item) => (
          <Card key={item.id} className="flex flex-col overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 bg-card max-w-sm rounded-3xl w-full">
            <CardContent className="p-6 text-center flex flex-col items-center flex-grow">
              <div className="w-48 h-48 relative mb-4 bg-muted rounded-md flex items-center justify-center">
                {item.src ? (
                  <Image src={item.src} alt={item.description} width={192} height={192} className="rounded-md object-cover" data-ai-hint={item.hint} />
                ) : (
                  <span className="text-muted-foreground text-sm">Imagem aqui</span>
                )}
              </div>
              <h3 className="font-bold text-xl text-foreground mb-2 flex-grow">{item.description}</h3>
              <p className="text-muted-foreground text-sm mb-4">{getSubtitle(item.description)}</p>
              <Button className="w-full uppercase font-bold rounded-full mt-auto" size="lg">Acessar Conteúdo</Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
