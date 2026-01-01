import { Facebook, Instagram, Twitter, MapPin, Phone, Mail, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function Footer() {
  return (
    <footer className="bg-[hsl(25,29%,20%)] text-white pt-16 pb-8 border-t-4 border-secondary">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand Column */}
          <div className="space-y-4">
            <div className="mb-4">
               <h2 className="font-serif font-bold text-3xl tracking-tight text-white">
                 Chili's
               </h2>
               <span className="text-xs font-sans font-bold tracking-widest uppercase text-secondary">
                 Grill & Bar
               </span>
            </div>
            <p className="text-white/80 leading-relaxed max-w-sm">
              Sabor auténtico Tex-Mex en un ambiente acogedor. 
              Ven a disfrutar de nuestros famosos baby back ribs, hamburguesas artesanales y margaritas refrescantes.
            </p>
            <div className="flex gap-4 pt-4">
              <a href="#" className="bg-white/10 p-2 rounded-full hover:bg-secondary hover:text-foreground transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="bg-white/10 p-2 rounded-full hover:bg-secondary hover:text-foreground transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="bg-white/10 p-2 rounded-full hover:bg-secondary hover:text-foreground transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-serif text-xl font-bold text-secondary mb-6">Enlaces Rápidos</h3>
            <ul className="space-y-3">
              <li>
                <a href="#hero" className="text-white/80 hover:text-white hover:translate-x-1 transition-all inline-block">Inicio</a>
              </li>
              <li>
                <a href="#menu" className="text-white/80 hover:text-white hover:translate-x-1 transition-all inline-block">Nuestro Menú</a>
              </li>
              <li>
                <a href="#reservations" className="text-white/80 hover:text-white hover:translate-x-1 transition-all inline-block">Reservaciones</a>
              </li>
              <li>
                <a href="#gallery" className="text-white/80 hover:text-white hover:translate-x-1 transition-all inline-block">Galería</a>
              </li>
              <li>
                <a href="#contact" className="text-white/80 hover:text-white hover:translate-x-1 transition-all inline-block">Contacto</a>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="font-serif text-xl font-bold text-secondary mb-6">Boletín</h3>
            <p className="text-white/80 mb-4">
              Recibe nuestras promociones especiales y noticias exclusivas.
            </p>
            <form className="space-y-2">
              <Input 
                type="email" 
                placeholder="Tu correo electrónico" 
                className="bg-white/10 border-white/20 text-white placeholder:text-white/50 focus:border-secondary"
              />
              <Button className="w-full bg-secondary text-foreground hover:bg-secondary/90 font-bold">
                Suscribirse
              </Button>
            </form>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/60 text-sm">
            &copy; {new Date().getFullYear()} Chili's Grill & Bar. Todos los derechos reservados.
          </p>
          
          <div className="flex gap-4 items-center">
            <span className="text-white/60 text-xs uppercase tracking-wider">Aceptamos:</span>
            {/* Payment Icons Placeholder */}
            <div className="flex gap-2 opacity-70 grayscale hover:grayscale-0 transition-all">
               <div className="h-6 w-10 bg-white rounded flex items-center justify-center text-[10px] text-black font-bold">VISA</div>
               <div className="h-6 w-10 bg-white rounded flex items-center justify-center text-[10px] text-black font-bold">MC</div>
               <div className="h-6 w-10 bg-white rounded flex items-center justify-center text-[10px] text-black font-bold">PAYPAL</div>
            </div>
          </div>
          
          <p className="text-white/40 text-xs">
            Diseñado con pasión
          </p>
        </div>
      </div>
    </footer>
  );
}
