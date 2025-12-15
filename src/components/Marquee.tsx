import { motion } from 'framer-motion';

const Marquee = () => {
  const items = [
    'Editorial',
    'Fashion',
    'Portrait',
    'Architecture',
    'Landscape',
    'Street',
    'Fine Art',
    'Documentary',
  ];

  return (
    <section className="py-16 overflow-hidden border-y border-border">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="flex"
      >
        <div className="animate-marquee flex shrink-0">
          {[...items, ...items].map((item, index) => (
            <div key={index} className="flex items-center shrink-0 px-8">
              <span className="font-display text-4xl md:text-6xl lg:text-7xl text-muted-foreground/30 whitespace-nowrap">
                {item}
              </span>
              <span className="w-2 h-2 rounded-full bg-primary mx-8" />
            </div>
          ))}
        </div>
        <div className="animate-marquee flex shrink-0" aria-hidden>
          {[...items, ...items].map((item, index) => (
            <div key={index} className="flex items-center shrink-0 px-8">
              <span className="font-display text-4xl md:text-6xl lg:text-7xl text-muted-foreground/30 whitespace-nowrap">
                {item}
              </span>
              <span className="w-2 h-2 rounded-full bg-primary mx-8" />
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Marquee;
