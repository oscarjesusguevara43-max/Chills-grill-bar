import { useState } from "react";
import { motion } from "framer-motion";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { ZoomIn } from "lucide-react";

// Imports
import img1 from "@assets/Screenshot_20260101-012142_(1)_1767245344380.jpg";
import img2 from "@assets/Screenshot_20260101-012145_(1)_1767245344444.jpg";
import img3 from "@assets/Screenshot_20260101-012147_(1)_1767245344477.jpg";
import img4 from "@assets/Screenshot_20260101-012148_(1)_1767245344511.jpg";
import img5 from "@assets/Screenshot_20260101-012149_(1)_1767245344543.jpg";
import img6 from "@assets/Screenshot_20260101-012151_(1)_1767245344578.jpg";
import img7 from "@assets/Screenshot_20260101-012155_(1)_1767245343895.jpg";
import img8 from "@assets/Screenshot_20260101-012201_(1)_1767245344133.jpg";
import img9 from "@assets/Screenshot_20260101-012200_(1)_1767245344165.jpg";
import img10 from "@assets/Screenshot_20260101-012202_(1)_1767245344199.jpg";
import img11 from "@assets/Screenshot_20260101-012216_(1)_1767245344268.jpg";

const galleryImages = [
  { src: img1, alt: "Fachada Chili's", span: "md:col-span-2 md:row-span-2" },
  { src: img2, alt: "Bandeja Mixta", span: "md:col-span-1 md:row-span-1" },
  { src: img3, alt: "Burger con Papas", span: "md:col-span-1 md:row-span-1" },
  { src: img4, alt: "Double Burger", span: "md:col-span-1 md:row-span-2" },
  { src: img5, alt: "Fajitas Mixtas", span: "md:col-span-1 md:row-span-1" },
  { src: img6, alt: "Slidder Burgers", span: "md:col-span-2 md:row-span-1" },
  { src: img7, alt: "Corte de Carne", span: "md:col-span-1 md:row-span-1" },
  { src: img8, alt: "Chicken Fingers", span: "md:col-span-1 md:row-span-1" },
  { src: img9, alt: "Steak con Camarones", span: "md:col-span-1 md:row-span-1" },
  { src: img10, alt: "Ensalada", span: "md:col-span-1 md:row-span-1" },
  { src: img11, alt: "Chicken Crispers", span: "md:col-span-1 md:row-span-1" },
];

export function Gallery() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <section id="gallery" className="py-24 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <h4 className="text-primary font-bold tracking-widest uppercase mb-2">Galería</h4>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground">
            Momentos Chili's
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 grid-rows-auto gap-4 auto-rows-[200px]">
          {galleryImages.map((img, index) => (
            <Dialog key={index}>
              <DialogTrigger asChild>
                <motion.div 
                  className={`relative group cursor-pointer overflow-hidden rounded-xl ${img.span}`}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <img 
                    src={img.src} 
                    alt={img.alt} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
                    <ZoomIn className="text-white h-10 w-10 drop-shadow-md" />
                  </div>
                </motion.div>
              </DialogTrigger>
              <DialogContent className="max-w-4xl bg-transparent border-none p-0 shadow-none">
                <img 
                  src={img.src} 
                  alt={img.alt} 
                  className="w-full h-auto max-h-[85vh] object-contain rounded-md shadow-2xl"
                />
              </DialogContent>
            </Dialog>
          ))}
        </div>
      </div>
    </section>
  );
}
