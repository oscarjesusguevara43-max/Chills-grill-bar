import { useState } from "react";
import { motion } from "framer-motion";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { ZoomIn } from "lucide-react";

// Imports
import img1 from "@assets/stock_images/delicious_tex_mex_fo_3d5f7075.jpg";
import img2 from "@assets/stock_images/chili's_signature_bu_d2c5583c.jpg";
import img3 from "@assets/stock_images/sizzling_fajitas_ski_d745b593.jpg";
import img4 from "@assets/stock_images/molten_chocolate_cak_48718504.jpg";
import img5 from "@assets/stock_images/refreshing_margarita_8bff08b4.jpg";
import img6 from "@assets/stock_images/happy_friends_eating_57a58fb9.jpg";

const galleryImages = [
  { src: img3, alt: "Fajitas", span: "md:col-span-2 md:row-span-2" },
  { src: img5, alt: "Margaritas", span: "md:col-span-1 md:row-span-1" },
  { src: img2, alt: "Burger", span: "md:col-span-1 md:row-span-1" },
  { src: img6, alt: "Amigos", span: "md:col-span-1 md:row-span-2" },
  { src: img4, alt: "Postre", span: "md:col-span-1 md:row-span-1" },
  { src: img1, alt: "Mesa", span: "md:col-span-2 md:row-span-1" },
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
