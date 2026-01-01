import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Download, Flame, Wheat, Leaf } from "lucide-react";

// Mock data
const menuCategories = [
  { id: "starters", label: "Entradas" },
  { id: "mains", label: "Platos Fuertes" },
  { id: "desserts", label: "Postres" },
  { id: "drinks", label: "Bebidas" },
];

// Mock data with provided images
const menuItems = {
  starters: [
    { name: "Texas Cheese Fries", description: "Papas fritas cubiertas con queso cheddar fundido, tocino crujiente y jalapeños.", price: "$12.99", tags: ["spicy"], image: "/attached_assets/Screenshot_20260101-012214_(1)_1767245344302.jpg" },
    { name: "Nachos Clásicos", description: "Totopos frescos, frijoles refritos, queso, pico de gallo y guacamole.", price: "$14.50", tags: ["vegetarian"], image: "/attached_assets/Screenshot_20260101-012210_(1)_1767245344415.jpg" },
  ],
  mains: [
    { name: "Baby Back Ribs", description: "Costillas tiernas cocinadas a fuego lento con nuestra salsa BBQ original.", price: "$24.99", tags: ["signature"], image: "/attached_assets/Screenshot_20260101-012153_(1)_1767245344617.jpg" },
    { name: "Fajitas Mix", description: "Pollo y carne asada servidos en sartén caliente con cebollas y pimientos.", price: "$22.50", tags: ["gluten-free"], image: "/attached_assets/Screenshot_20260101-012158_(1)_1767245344105.jpg" },
  ],
  desserts: [
    { name: "Molten Chocolate Cake", description: "Pastel de chocolate relleno de fudge caliente, servido con helado de vainilla.", price: "$10.99", tags: ["signature", "vegetarian"], image: "/attached_assets/Screenshot_20260101-012230_(1)_1767245344234.jpg" },
  ],
  drinks: [
    { name: "Presidente Margarita", description: "Tequila añejo, brandy y triple sec, agitado a mano 25 veces.", price: "$11.00", tags: ["signature"], image: "/attached_assets/Screenshot_20260101-012213_(1)_1767245344333.jpg" },
  ]
};

const TagIcon = ({ type }: { type: string }) => {
  switch (type) {
    case "spicy": return <Flame className="h-4 w-4 text-primary" />;
    case "vegetarian": return <Leaf className="h-4 w-4 text-green-600" />;
    case "gluten-free": return <Wheat className="h-4 w-4 text-amber-600" />;
    default: return null;
  }
};

export function Menu() {
  const [activeTab, setActiveTab] = useState("mains");

  return (
    <section id="menu" className="py-24 bg-[hsl(30,20%,96%)]">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h4 className="text-primary font-bold tracking-widest uppercase mb-2">Nuestro Menú</h4>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4">
            Sabores Explosivos
          </h2>
          <p className="text-muted-foreground text-lg">
            Desde nuestras legendarias costillas hasta nuestras margaritas artesanales, 
            cada plato está preparado para deleitar tu paladar.
          </p>
        </div>

        <Tabs defaultValue="mains" value={activeTab} onValueChange={setActiveTab} className="w-full max-w-4xl mx-auto">
          <div className="flex justify-center mb-10">
            <TabsList className="bg-white p-1 rounded-full shadow-md border border-border/50 h-auto flex-wrap justify-center">
              {menuCategories.map((cat) => (
                <TabsTrigger 
                  key={cat.id} 
                  value={cat.id}
                  className="rounded-full px-6 py-3 text-base font-medium data-[state=active]:bg-primary data-[state=active]:text-white transition-all duration-300"
                >
                  {cat.label}
                </TabsTrigger>
              ))}
            </TabsList>
          </div>

          <div className="min-h-[400px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {menuItems[activeTab as keyof typeof menuItems].map((item, index) => (
                    <Card key={index} className="border-none shadow-sm hover:shadow-md transition-shadow bg-white overflow-hidden group flex flex-col sm:flex-row">
                      {item.image && (
                        <div className="w-full sm:w-1/3 h-40 sm:h-auto overflow-hidden">
                          <img 
                            src={item.image} 
                            alt={item.name} 
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                        </div>
                      )}
                      <CardContent className="p-6 flex-1">
                        <div className="flex justify-between items-start mb-2">
                          <h3 className="font-serif text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                            {item.name}
                          </h3>
                          <span className="font-bold text-lg text-primary">{item.price}</span>
                        </div>
                        <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                          {item.description}
                        </p>
                        <div className="flex gap-2">
                          {item.tags.map((tag) => (
                            <div key={tag} className="flex items-center gap-1 text-xs font-medium text-muted-foreground bg-muted px-2 py-1 rounded-md">
                              <TagIcon type={tag} />
                              <span className="capitalize">{tag.replace("-", " ")}</span>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </Tabs>

        <div className="text-center mt-12">
          <Button variant="outline" size="lg" className="border-primary text-primary hover:bg-primary hover:text-white transition-colors gap-2">
            <Download className="h-4 w-4" />
            Descargar Menú Completo
          </Button>
        </div>
      </div>
    </section>
  );
}
