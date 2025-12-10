
import { PlaceHolderImages } from "@/lib/placeholder-images";
import {
  Card,
  CardContent,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";
import Link from 'next/link';

export function ContentGallery() {
  const galleryItems = PlaceHolderImages;

  return (
    <section id="gallery" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container mx-auto px-4 md:px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 justify-items-center">
        {galleryItems.map((item) => (
          <Card key={item.id} className="flex flex-col overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 bg-card max-w-sm rounded-3xl w-full">
            <CardContent className="p-6 text-center flex flex-col items-center flex-grow">
              <h3 className="font-bold text-xl text-foreground mb-2 flex-grow">{item.description}</h3>
              <div className="text-green-500 text-sm mb-4 flex items-center">
                <span className="mr-2">Acesso liberado • Baixar agora!</span>
                <Download className="w-4 h-4" />
              </div>
              <Link href={item.link || '#'} target="_blank" rel="noopener noreferrer" className="w-full mt-auto">
                <Button className="w-full uppercase font-bold rounded-full bg-gradient-to-r from-green-500 to-green-700 hover:from-green-600 hover:to-green-800 text-white" size="lg">Acessar Conteúdo</Button>
              </Link>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
