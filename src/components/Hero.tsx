import { motion } from 'motion/react';

export default function Hero() {
  return (
    <section className="relative h-screen w-full overflow-hidden flex items-center justify-center">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1920&auto=format&fit=crop"
          alt="Restaurant Ambience"
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal-950/60 via-charcoal-950/40 to-charcoal-950/90" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <span className="block text-gold-400 text-sm md:text-base uppercase tracking-[0.3em] mb-4">
            Est. 2024
          </span>
          <h1 className="text-4xl md:text-7xl lg:text-8xl font-serif font-medium text-gold-50 mb-6 leading-tight">
            Taste the <br />
            <span className="italic text-gold-300">Extraordinary</span>
          </h1>
          <p className="text-charcoal-200 text-lg md:text-xl font-light max-w-2xl mx-auto mb-10 leading-relaxed">
            A culinary sanctuary where modern innovation meets timeless tradition.
            Experience the art of fine dining in the heart of the city.
          </p>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.8 }}
            className="flex flex-col md:flex-row gap-4 justify-center"
          >
            <a
              href="#menu"
              className="px-8 py-4 bg-transparent border border-gold-400 text-gold-400 hover:bg-gold-400 hover:text-charcoal-950 transition-all duration-300 uppercase tracking-widest text-sm font-semibold"
            >
              View Menu
            </a>
            <a
              href="#reserve"
              className="px-8 py-4 bg-gold-400 text-charcoal-950 hover:bg-gold-300 transition-all duration-300 uppercase tracking-widest text-sm font-semibold"
            >
              Book a Table
            </a>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] uppercase tracking-widest text-gold-400/60">Scroll</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-gold-400/0 via-gold-400/50 to-gold-400/0" />
      </motion.div>
    </section>
  );
}
