
import { PlaceHolderImages } from "@/lib/placeholder-images";
import Image from "next/image";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export function ContentGallery() {
  const galleryItems = PlaceHolderImages.filter(img => img.id.startsWith("gallery-"));

  return (
    <section id="gallery" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {galleryItems.map((item) => (
            <Card key={item.id} className="flex flex-col overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 bg-card">
              <Image
                src={item.imageUrl}
                alt={item.description}
                width={600}
                height={400}
                className="w-full h-auto object-cover"
                data-ai-hint={item.imageHint}
              />
              <CardHeader className="flex-grow">
                <CardTitle className="font-headline text-xl">{item.description}</CardTitle>
              </CardHeader>
              <CardFooter>
                <Button className="w-full uppercase">Acessar Conteúdo</Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
