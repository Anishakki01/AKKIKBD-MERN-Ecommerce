import { motion } from "framer-motion";
import { Zap, Clock, Tag } from "lucide-react";

export const PromoBanner = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-gradient-primary text-primary-foreground"
    >
      <div className="container py-3">
        <div className="flex items-center justify-center gap-6 md:gap-12 text-sm md:text-base font-medium overflow-x-auto whitespace-nowrap">
          <div className="flex items-center gap-2">
            <Zap className="w-4 h-4" />
            <span>Flash Sale: 40% OFF Everything</span>
          </div>
          <div className="hidden md:flex items-center gap-2">
            <Clock className="w-4 h-4" />
            <span>Ends in 24:00:00</span>
          </div>
          <div className="flex items-center gap-2">
            <Tag className="w-4 h-4" />
            <span>Code: AKKIKBD40</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

