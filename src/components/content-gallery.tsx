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
      <div className="container mx-auto px-4 md:px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center">
        {galleryItems.map((item) => (
          <Card key={item.id} className="flex flex-col overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 bg-card max-w-sm rounded-3xl w-full">
            <CardContent className="p-8 text-center flex flex-col items-center flex-grow">
              <div className="w-48 h-48 relative mb-6">
                <Image
                  src={item.imageUrl}
                  alt={item.description}
                  fill
                  className="object-contain"
                  data-ai-hint={item.imageHint}
                />
              </div>
              <h3 className="font-bold text-2xl text-foreground mb-2 flex-grow">{item.description}</h3>
              <p className="text-muted-foreground mb-6">Acesso liberado - Baixe agora!</p>
              <Button className="w-full uppercase font-bold rounded-full" size="lg">Acessar Conteúdo</Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
