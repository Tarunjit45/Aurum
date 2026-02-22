import { motion } from 'motion/react';

export default function Story() {
  return (
    <section id="story" className="py-24 bg-charcoal-900 text-gold-50">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
        {/* Image Side */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <div className="absolute -top-4 -left-4 w-24 h-24 border-t-2 border-l-2 border-gold-400/30" />
          <div className="absolute -bottom-4 -right-4 w-24 h-24 border-b-2 border-r-2 border-gold-400/30" />
          <img
            src="https://images.unsplash.com/photo-1577106263724-2c8e03bfe9cf?q=80&w=800&auto=format&fit=crop"
            alt="Chef plating a dish"
            className="w-full h-auto object-cover grayscale-[20%] hover:grayscale-0 transition-all duration-700 shadow-2xl"
            referrerPolicy="no-referrer"
          />
        </motion.div>

        {/* Text Side */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <span className="text-gold-400 uppercase tracking-widest text-sm font-semibold">Our Philosophy</span>
          <h2 className="text-4xl md:text-5xl font-serif mt-4 mb-8 leading-tight">
            Crafting Memories <br /> Through Flavor
          </h2>
          <p className="text-charcoal-300 text-lg font-light leading-relaxed mb-6">
            At Aurum, we believe that dining is not just about sustenance, but about connection. 
            Our kitchen is a laboratory of taste, where traditional techniques meet avant-garde innovation.
          </p>
          <p className="text-charcoal-300 text-lg font-light leading-relaxed mb-8">
            Every ingredient is sourced with intention, every dish plated with precision. 
            We invite you to slow down, savor the moment, and indulge in a symphony of flavors designed to surprise and delight.
          </p>
          
          <div className="flex items-center gap-4 mt-8">
            <div className="font-serif italic text-3xl text-gold-400 opacity-80" style={{ fontFamily: '"Playfair Display", serif' }}>
              Julian Vane
            </div>
            <div className="border-l border-gold-400/30 pl-4">
              <p className="text-gold-50 font-serif text-lg">Julian Vane</p>
              <p className="text-gold-400 text-xs uppercase tracking-widest">Executive Chef</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
