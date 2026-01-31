import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

export const HeroBanner = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden">
      {/* Background gradient effects */}
      <div className="absolute inset-0 bg-gradient-dark" />
      <div className="absolute top-1/4 -left-1/4 w-[600px] h-[600px] rounded-full bg-primary/10 blur-[120px]" />
      <div className="absolute bottom-1/4 -right-1/4 w-[500px] h-[500px] rounded-full bg-accent/10 blur-[100px]" />
      
      {/* Grid pattern overlay */}
      <div 
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(hsl(var(--foreground)) 1px, transparent 1px),
                           linear-gradient(90deg, hsl(var(--foreground)) 1px, transparent 1px)`,
          backgroundSize: '60px 60px'
        }}
      />

      <div className="container relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="space-y-8"
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20"
            >
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-primary">New Collection 2024</span>
            </motion.div>

            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-[0.9]">
              <span className="block text-foreground">DEFINE</span>
              <span className="block text-gradient">YOUR STYLE</span>
            </h1>

            <p className="text-lg md:text-xl text-muted-foreground max-w-md">
              Discover curated collections that blend urban aesthetics with premium craftsmanship. 
              Elevate your wardrobe today.
            </p>

            <div className="flex flex-wrap gap-4">
              <Button size="xl" variant="hero">
                Shop Collection
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button size="xl" variant="hero-outline">
                Explore Lookbook
              </Button>
            </div>

            {/* Stats */}
            <div className="flex gap-12 pt-8 border-t border-border">
              {[
                { value: "50K+", label: "Happy Customers" },
                { value: "200+", label: "Premium Products" },
                { value: "4.9", label: "Average Rating" },
              ].map((stat) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                >
                  <div className="text-2xl md:text-3xl font-bold text-foreground">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Hero Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative hidden lg:block"
          >
            <div className="relative aspect-[3/4] rounded-3xl overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&h=1200&fit=crop"
                alt="Fashion model wearing modern streetwear"
                className="w-full h-full object-cover"
              />
              {/* Overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
            </div>

            {/* Floating card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="absolute -left-8 bottom-24 bg-card/90 backdrop-blur-xl border border-border rounded-2xl p-5 shadow-lg"
            >
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-xl overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=100&h=100&fit=crop"
                    alt="Product"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <div className="font-semibold text-foreground">Urban Tech Hoodie</div>
                  <div className="text-primary font-bold">RS189</div>
                </div>
              </div>
            </motion.div>

            {/* Promo badge */}
            <motion.div
              initial={{ opacity: 0, rotate: -12 }}
              animate={{ opacity: 1, rotate: -12 }}
              transition={{ delay: 1 }}
              className="absolute -right-4 top-12 bg-primary text-primary-foreground font-bold px-6 py-3 rounded-xl shadow-glow"
            >
              UP TO 40% OFF
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

