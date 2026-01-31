import { motion } from "framer-motion";
import { useSEO } from "@/hooks/useSEO";

const About = () => {
  useSEO({
    title: "About Us | AKKIKBD",
    description:
      "Learn about AKKIKBD — a modern fashion brand focused on quality, comfort, and honest design."
  });

  return (
    <div className="container py-20">
      {/* Heading */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-3xl mx-auto text-center mb-16"
      >
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
          About AKKIKBD
        </h1>
        <p className="text-muted-foreground text-lg">
          We build products that balance modern style, everyday comfort, and
          long-term durability — without overcomplicating things.
        </p>
      </motion.div>

      {/* Content Sections */}
      <div className="grid gap-16 max-w-4xl mx-auto">
        {/* Who We Are */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-2xl font-semibold mb-4">Who We Are</h2>
          <p className="text-muted-foreground leading-relaxed">
            AKKIKBD started with a simple idea — create fashion products that
            feel premium, look modern, and actually last. We focus on clean
            design, practical details, and materials that make sense for daily
            wear.
            <br />
            <br />
            We are not driven by fast trends. Our goal is to offer pieces that
            stay relevant season after season.
          </p>
        </motion.section>

        {/* What We Believe */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-2xl font-semibold mb-4">What We Believe</h2>
          <ul className="space-y-3 text-muted-foreground list-disc list-inside">
            <li>Quality should never be optional.</li>
            <li>Design should be clean, functional, and timeless.</li>
            <li>Comfort matters just as much as appearance.</li>
            <li>Honest pricing builds long-term trust.</li>
          </ul>
        </motion.section>

        {/* Our Approach */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-2xl font-semibold mb-4">Our Approach</h2>
          <p className="text-muted-foreground leading-relaxed">
            Every product goes through a careful selection process — from fabric
            choice to fit and finish. We keep our collections focused so that
            each item gets the attention it deserves.
            <br />
            <br />
            Instead of chasing volume, we focus on delivering value and
            consistency.
          </p>
        </motion.section>

        {/* Closing */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <p className="text-lg font-medium">
            AKKIKBD is built for people who appreciate simplicity,
            quality, and thoughtful design.
          </p>
        </motion.section>
      </div>
    </div>
  );
};

export default About;
