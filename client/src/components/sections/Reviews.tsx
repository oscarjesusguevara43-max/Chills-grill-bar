import Autoplay from "embla-carousel-autoplay";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Star, Quote } from "lucide-react";

const reviews = [
  {
    name: "Sarah Jenkins",
    rating: 5,
    text: "La mejor experiencia Tex-Mex que he tenido en años. Las costillas estaban increíbles y el servicio fue impecable.",
    avatar: "SJ"
  },
  {
    name: "Miguel Rodríguez",
    rating: 4,
    text: "Excelente ambiente para ir con la familia. A mis hijos les encantaron las hamburguesas y a mí las margaritas.",
    avatar: "MR"
  },
  {
    name: "Emily Chen",
    rating: 5,
    text: "Celebramos nuestro aniversario aquí y fue perfecto. El chef Carlos incluso salió a saludar. ¡Muy recomendado!",
    avatar: "EC"
  },
  {
    name: "John Doe",
    rating: 5,
    text: "La atención al detalle en cada plato es notable. Definitivamente volveré pronto.",
    avatar: "JD"
  }
];

export function Reviews() {
  return (
    <section id="reviews" className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h4 className="text-primary font-bold tracking-widest uppercase mb-2">Testimoniales</h4>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground">
            Lo Que Dicen Nuestros Clientes
          </h2>
        </div>

        <Carousel
          plugins={[
            Autoplay({
              delay: 5000,
            }),
          ]}
          className="w-full max-w-5xl mx-auto"
        >
          <CarouselContent>
            {reviews.map((review, index) => (
              <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3 p-4">
                <Card className="h-full border-none shadow-lg bg-[hsl(30,20%,98%)] hover:-translate-y-1 transition-transform duration-300">
                  <CardContent className="p-8 flex flex-col items-center text-center h-full">
                    <Quote className="h-8 w-8 text-secondary mb-6 opacity-50" />
                    
                    <div className="flex gap-1 mb-4">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star 
                          key={i} 
                          className={`h-4 w-4 ${i < review.rating ? "fill-secondary text-secondary" : "text-gray-300"}`} 
                        />
                      ))}
                    </div>
                    
                    <p className="text-muted-foreground text-sm italic mb-8 flex-grow">
                      "{review.text}"
                    </p>
                    
                    <div className="flex items-center gap-3 mt-auto">
                      <Avatar className="h-10 w-10 border-2 border-white shadow-sm">
                        <AvatarFallback className="bg-primary text-white font-bold">{review.avatar}</AvatarFallback>
                      </Avatar>
                      <div className="text-left">
                        <p className="font-bold text-foreground text-sm">{review.name}</p>
                        <p className="text-xs text-muted-foreground">Cliente Verificado</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </CarouselItem>
            ))}
          </CarouselContent>
          <div className="hidden md:block">
            <CarouselPrevious className="left-[-50px]" />
            <CarouselNext className="right-[-50px]" />
          </div>
        </Carousel>

        <div className="text-center mt-12">
          <Button variant="ghost" className="text-primary hover:text-primary/80 font-bold gap-2 group">
            Ver más en Google Reviews <Star className="h-4 w-4 fill-primary group-hover:scale-110 transition-transform" />
          </Button>
        </div>
      </div>
    </section>
  );
}
