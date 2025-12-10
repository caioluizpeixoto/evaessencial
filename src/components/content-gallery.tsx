import { PlaceHolderImages } from "@/lib/placeholder-images";
import Image from "next/image";
import {
  Card,
  CardContent,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export function ContentGallery() {
  const galleryItems = PlaceHolderImages.filter(img => img.id.startsWith("gallery-"));

  return (
    <section id="gallery" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container mx-auto px-4 md:px-6 flex justify-center">
        <Card className="flex flex-col overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 bg-card max-w-sm rounded-3xl">
          <CardContent className="p-8 text-center flex flex-col items-center">
            <Image
              src={galleryItems[0].imageUrl}
              alt={galleryItems[0].description}
              width={250}
              height={250}
              className="w-48 h-48 object-contain mb-6"
              data-ai-hint={galleryItems[0].imageHint}
            />
            <h3 className="font-bold text-2xl text-foreground mb-2">{galleryItems[0].description}</h3>
            <p className="text-muted-foreground mb-6">Acesso liberado - Baixe agora!</p>
            <Button className="w-full uppercase font-bold rounded-full" size="lg">Acessar Conteúdo</Button>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
