import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Contact() {
  return (
    <section id="contact" className="py-24 bg-[hsl(30,20%,94%)]">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 shadow-2xl rounded-2xl overflow-hidden">
          
          {/* Info Side */}
          <div className="bg-white p-12 flex flex-col justify-center">
            <div className="mb-8">
              <h4 className="text-primary font-bold tracking-widest uppercase mb-2">Visítanos</h4>
              <h2 className="font-serif text-4xl font-bold text-foreground">
                Ubicación & Contacto
              </h2>
            </div>

            <div className="space-y-8">
              <div className="flex items-start gap-4 group">
                <div className="p-3 bg-secondary/20 rounded-full text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                  <MapPin className="h-6 w-6" />
                </div>
                <div>
                  <h5 className="font-bold text-lg text-foreground mb-1">Dirección</h5>
                  <p className="text-muted-foreground">1810 Joe Harvey Blvd, Hobbs, NM 88240, Estados Unidos</p>
                  <a 
                    href="https://maps.google.com/?q=1810+Joe+Harvey+Blvd,+Hobbs,+NM+88240" 
                    target="_blank" 
                    rel="noreferrer"
                    className="text-primary text-sm font-medium hover:underline mt-1 inline-block"
                  >
                    Ver en mapa
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 group">
                <div className="p-3 bg-secondary/20 rounded-full text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                  <Phone className="h-6 w-6" />
                </div>
                <div>
                  <h5 className="font-bold text-lg text-foreground mb-1">Teléfono</h5>
                  <p className="text-muted-foreground mb-1">Haz tu pedido o reservación</p>
                  <a href="tel:041643320" className="text-xl font-bold text-foreground hover:text-primary transition-colors">
                    041643320
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 group">
                <div className="p-3 bg-secondary/20 rounded-full text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                  <Mail className="h-6 w-6" />
                </div>
                <div>
                  <h5 className="font-bold text-lg text-foreground mb-1">Email</h5>
                  <a href="mailto:chill grill@mail.com" className="text-muted-foreground hover:text-primary transition-colors">
                    chill grill@mail.com
                  </a>
                </div>
              </div>
            </div>
            
            <div className="mt-10">
               <Button className="w-full bg-primary text-white font-bold py-6 hover:bg-primary/90">
                 Llamar Ahora
               </Button>
            </div>
          </div>

          {/* Map Side */}
          <div className="h-[400px] lg:h-auto bg-gray-200 relative min-h-[400px]">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3363.3456789012345!2d-103.1234567!3d32.7890123!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzLCsDQ3JzIwLjQiTiAxMDPCsDA3JzI0LjQiVw!5e0!3m2!1sen!2sus!4v1620000000000!5m2!1sen!2sus" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen={true} 
              loading="lazy"
              className="absolute inset-0 grayscale hover:grayscale-0 transition-all duration-500"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
}
