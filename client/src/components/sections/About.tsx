import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Award, Users, Utensils } from "lucide-react";
import chefImage from "@assets/Screenshot_20260101-005849_(1)_1767243572513.jpg";

export function About() {
  const stats = [
    { icon: Award, value: "15+", label: "Años de Tradición" },
    { icon: Utensils, value: "50+", label: "Platillos Únicos" },
    { icon: Users, value: "10k+", label: "Clientes Felices" },
  ];

  return (
    <section id="about" className="py-24 bg-background overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Text Content */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <div>
              <h4 className="text-primary font-bold tracking-widest uppercase mb-2">Nuestra Historia</h4>
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-6">
                Pasión por la Comida <br/> 
                <span className="text-primary">Tex-Mex Auténtica</span>
              </h2>
              <div className="h-1 w-20 bg-secondary rounded-full"></div>
            </div>

            <div className="space-y-4 text-muted-foreground text-lg leading-relaxed">
              <p>
                Desde nuestros inicios, Chili’s Grill & Bar ha sido mucho más que un restaurante: somos el sabor que une a la comunidad.
                Ubicados en el corazón vibrante de Hobbs, NM, nos hemos convertido en el lugar donde las risas fluyen, los brindis se multiplican y cada plato cuenta una historia.
              </p>
              <p>
                Nuestra filosofía es sencilla, pero poderosa:
                Seleccionamos solo los ingredientes más frescos, cocinamos con pasión y servimos con una sonrisa que nace del alma. Porque creemos que la buena comida no solo alimenta el cuerpo… también reconforta el corazón.
              </p>
              <p>
                Aquí, cada visita es una celebración.
                Ya sea una cena familiar, una salida con amigos o ese momento especial que merece algo más, Chili’s es el escenario perfecto para crear recuerdos inolvidables.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 pt-4 border-t border-border">
              {stats.map((stat, index) => (
                <div key={index} className="text-center md:text-left">
                  <div className="flex items-center justify-center md:justify-start gap-2 mb-1 text-primary">
                    <stat.icon className="h-5 w-5" />
                    <span className="font-bold text-2xl md:text-3xl">{stat.value}</span>
                  </div>
                  <p className="text-xs md:text-sm text-muted-foreground font-medium uppercase tracking-wide">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Image Content */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl aspect-[4/5] md:aspect-square">
              <img 
                src={chefImage} 
                alt="Chef Ejecutivo" 
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
              
              {/* Chef Info Card */}
              <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-md p-6 rounded-xl shadow-lg border-l-4 border-primary">
                <div className="flex justify-between items-end">
                  <div>
                    <h3 className="font-serif text-xl font-bold text-foreground">Alfredo Pireles</h3>
                    <p className="text-primary font-medium text-sm uppercase tracking-wider">Chef Ejecutivo</p>
                  </div>
                  <Badge variant="secondary" className="bg-secondary text-foreground font-bold">
                    20 Años Exp.
                  </Badge>
                </div>
              </div>
            </div>

            {/* Decorative Element */}
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-pattern-dots opacity-20 z-[-1]" />
            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-secondary/20 rounded-full blur-3xl z-[-1]" />
          </motion.div>

        </div>
      </div>
    </section>
  );
}
