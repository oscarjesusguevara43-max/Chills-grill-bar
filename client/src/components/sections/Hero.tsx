import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ChevronDown, ArrowRight } from "lucide-react";
import heroImage from "@assets/Screenshot_20260101-010049_(1)_1767243740253.jpg";

export function Hero() {
  const scrollToSection = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="hero" className="relative h-screen w-full overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src={heroImage}
          alt="Chili's Signature Burger" 
          className="w-full h-full object-cover"
        />
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/40" />
        {/* Gradient Overlay for bottom text readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 h-full flex flex-col justify-center items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-4xl"
        >
          <span className="inline-block py-1 px-3 rounded-full bg-secondary/90 text-foreground font-bold text-sm tracking-wider uppercase mb-6 backdrop-blur-sm">
            Bienvenido a Chili's Hobbs
          </span>
          <h1 className="font-serif font-bold text-5xl md:text-7xl lg:text-8xl text-white mb-6 leading-tight drop-shadow-xl">
            Sabor que Enciende <br/>
            <span className="text-secondary italic">tus Sentidos</span>
          </h1>
          <p className="text-xl md:text-2xl text-white/90 font-light mb-10 max-w-2xl mx-auto drop-shadow-md">
            Sabores auténticos, ingredientes frescos y una experiencia que te hará volver una y otra vez.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button 
              size="lg" 
              className="bg-primary hover:bg-primary/90 text-white font-bold text-lg px-8 py-6 rounded-full shadow-lg hover:shadow-primary/30 hover:-translate-y-1 transition-all"
              onClick={() => scrollToSection("#reservations")}
            >
              Reserva tu mesa
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-foreground font-bold text-lg px-8 py-6 rounded-full hover:-translate-y-1 transition-all backdrop-blur-sm"
              onClick={() => scrollToSection("#menu")}
            >
              Ver Menú
            </Button>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 cursor-pointer"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 10, 0] }}
        transition={{ delay: 1, duration: 2, repeat: Infinity }}
        onClick={() => scrollToSection("#about")}
      >
        <div className="flex flex-col items-center gap-2 text-white/80 hover:text-white transition-colors">
          <span className="text-xs uppercase tracking-widest font-medium">Descubre Más</span>
          <ChevronDown className="h-6 w-6" />
        </div>
      </motion.div>
    </section>
  );
}
