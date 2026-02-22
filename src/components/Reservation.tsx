import { motion } from 'motion/react';
import { useState, ChangeEvent, FormEvent } from 'react';

export default function Reservation() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    date: '',
    time: '',
    guests: '2',
  });

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    alert('Reservation request received! We will contact you shortly.');
  };

  return (
    <section id="reserve" className="py-24 bg-charcoal-950 relative overflow-hidden flex items-center justify-center min-h-screen">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=1920&auto=format&fit=crop"
          alt="Reservation Background"
          className="w-full h-full object-cover opacity-20"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950 via-charcoal-950/80 to-transparent" />
      </div>

      <div className="max-w-4xl mx-auto px-6 relative z-10 w-full">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-charcoal-900/80 backdrop-blur-md border border-gold-400/20 p-8 md:p-12 shadow-2xl rounded-sm"
        >
          <div className="text-center mb-10">
            <span className="text-gold-400 uppercase tracking-widest text-xs font-bold">Reservations</span>
            <h2 className="text-3xl md:text-5xl font-serif text-gold-50 mt-2">Book Your Table</h2>
            <p className="text-charcoal-300 mt-4 font-light">
              Experience an unforgettable evening at Aurum.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest text-gold-400">Name</label>
                <input
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full bg-charcoal-800 border-b border-charcoal-600 text-gold-50 px-4 py-3 focus:outline-none focus:border-gold-400 transition-colors placeholder-charcoal-500"
                  placeholder="John Doe"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest text-gold-400">Email</label>
                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full bg-charcoal-800 border-b border-charcoal-600 text-gold-50 px-4 py-3 focus:outline-none focus:border-gold-400 transition-colors placeholder-charcoal-500"
                  placeholder="john@example.com"
                />
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest text-gold-400">Date</label>
                <input
                  type="date"
                  name="date"
                  required
                  value={formData.date}
                  onChange={handleChange}
                  className="w-full bg-charcoal-800 border-b border-charcoal-600 text-gold-50 px-4 py-3 focus:outline-none focus:border-gold-400 transition-colors placeholder-charcoal-500"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest text-gold-400">Time</label>
                <select
                  name="time"
                  required
                  value={formData.time}
                  onChange={handleChange}
                  className="w-full bg-charcoal-800 border-b border-charcoal-600 text-gold-50 px-4 py-3 focus:outline-none focus:border-gold-400 transition-colors"
                >
                  <option value="" disabled>Select Time</option>
                  <option value="17:00">5:00 PM</option>
                  <option value="18:00">6:00 PM</option>
                  <option value="19:00">7:00 PM</option>
                  <option value="20:00">8:00 PM</option>
                  <option value="21:00">9:00 PM</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest text-gold-400">Guests</label>
                <select
                  name="guests"
                  value={formData.guests}
                  onChange={handleChange}
                  className="w-full bg-charcoal-800 border-b border-charcoal-600 text-gold-50 px-4 py-3 focus:outline-none focus:border-gold-400 transition-colors"
                >
                  {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
                    <option key={num} value={num}>{num} {num === 1 ? 'Guest' : 'Guests'}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="pt-6 text-center">
              <button
                type="submit"
                className="w-full md:w-auto px-12 py-4 bg-gold-400 text-charcoal-950 font-bold uppercase tracking-widest hover:bg-gold-300 transition-all duration-300 shadow-lg hover:shadow-gold-400/20"
              >
                Confirm Reservation
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
