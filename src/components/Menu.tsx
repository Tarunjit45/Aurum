import { motion } from 'motion/react';
import { useState } from 'react';
import { Search } from 'lucide-react';

const allMenuItems = [
  {
    category: 'Starters',
    items: [
      { name: 'Foie Gras Terrine', description: 'Fig jam, toasted brioche, truffle oil', price: '$24' },
      { name: 'Scallop Carpaccio', description: 'Yuzu pearls, micro greens, citrus vinaigrette', price: '$22' },
      { name: 'Wild Mushroom Soup', description: 'Porcini dust, truffle cream, crispy sage', price: '$18' },
      { name: 'Beef Tartare', description: 'Capers, shallots, quail egg, crostini', price: '$26' },
    ],
  },
  {
    category: 'Mains',
    items: [
      { name: 'Wagyu Ribeye', description: 'Pomme purée, charred asparagus, red wine jus', price: '$85' },
      { name: 'Pan-Seared Sea Bass', description: 'Saffron risotto, fennel confit, beurre blanc', price: '$42' },
      { name: 'Duck Confit', description: 'Braised red cabbage, orange glaze, roasted potatoes', price: '$38' },
      { name: 'Truffle Risotto', description: 'Arborio rice, black truffle, parmesan crisp', price: '$34' },
    ],
  },
  {
    category: 'Desserts',
    items: [
      { name: 'Dark Chocolate Soufflé', description: 'Raspberry coulis, vanilla bean ice cream', price: '$16' },
      { name: 'Lemon Basil Tart', description: 'Meringue shards, basil syrup, candied zest', price: '$14' },
      { name: 'Artisan Cheese Board', description: 'Selection of local cheeses, honeycomb, crackers', price: '$28' },
    ],
  },
];

export default function Menu() {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredMenu = allMenuItems.map(section => ({
    ...section,
    items: section.items.filter(item => 
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase())
    )
  })).filter(section => section.items.length > 0);

  return (
    <section id="menu" className="py-24 bg-charcoal-950 text-gold-50 relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('/noise.png')] opacity-5 pointer-events-none mix-blend-overlay"></div>
      
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <span className="text-gold-400 uppercase tracking-widest text-sm font-semibold">Our Selection</span>
          <h2 className="text-4xl md:text-5xl font-serif mt-4 mb-6">Seasonal Menu</h2>
          <div className="w-24 h-[1px] bg-gold-400 mx-auto opacity-50 mb-10"></div>

          {/* Search Bar */}
          <div className="max-w-md mx-auto relative">
            <input
              type="text"
              placeholder="Search dishes..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-charcoal-900/50 border border-charcoal-700 rounded-full py-3 px-12 text-gold-50 placeholder-charcoal-500 focus:outline-none focus:border-gold-400 transition-colors"
            />
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-charcoal-500" size={20} />
          </div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-16 lg:gap-24">
          {filteredMenu.length > 0 ? (
            filteredMenu.map((section, index) => (
              <motion.div
                key={section.category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
              >
                <h3 className="text-2xl font-serif text-gold-300 mb-8 border-b border-charcoal-800 pb-4 inline-block pr-12">
                  {section.category}
                </h3>
                <div className="space-y-10">
                  {section.items.map((item) => (
                    <div key={item.name} className="group cursor-pointer">
                      <div className="flex justify-between items-baseline mb-2">
                        <h4 className="text-xl font-medium text-gold-50 group-hover:text-gold-300 transition-colors">
                          {item.name}
                        </h4>
                        <span className="text-gold-400 font-serif italic text-lg">{item.price}</span>
                      </div>
                      <p className="text-charcoal-400 text-sm font-light leading-relaxed group-hover:text-charcoal-300 transition-colors">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))
          ) : (
            <div className="col-span-full text-center py-12 text-charcoal-400">
              <p>No dishes found matching "{searchQuery}"</p>
            </div>
          )}
        </div>
        
        <div className="text-center mt-20">
          <a href="#reserve" className="inline-block border border-gold-400 px-8 py-3 text-gold-400 hover:bg-gold-400 hover:text-charcoal-950 transition-all duration-300 uppercase tracking-widest text-xs font-bold">
            Download Full Menu
          </a>
        </div>
      </div>
    </section>
  );
}
