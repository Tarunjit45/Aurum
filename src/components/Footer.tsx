import { Facebook, Instagram, Twitter, MapPin, Phone, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-charcoal-950 text-charcoal-300 py-16 border-t border-charcoal-800">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-12">
        
        {/* Brand */}
        <div className="space-y-6">
          <a href="#" className="text-3xl font-serif font-bold tracking-widest text-gold-400 block mb-4">
            AURUM
          </a>
          <p className="text-sm leading-relaxed max-w-xs">
            A modern culinary experience defined by elegance, innovation, and the finest ingredients.
          </p>
          <div className="flex space-x-4 pt-2">
            <a href="#" className="text-gold-400 hover:text-gold-300 transition-colors"><Instagram size={20} /></a>
            <a href="#" className="text-gold-400 hover:text-gold-300 transition-colors"><Facebook size={20} /></a>
            <a href="#" className="text-gold-400 hover:text-gold-300 transition-colors"><Twitter size={20} /></a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-gold-50 font-serif text-lg mb-6">Explore</h4>
          <ul className="space-y-3 text-sm">
            <li><a href="#story" className="hover:text-gold-400 transition-colors">Our Story</a></li>
            <li><a href="#menu" className="hover:text-gold-400 transition-colors">Menu</a></li>
            <li><a href="#gallery" className="hover:text-gold-400 transition-colors">Gallery</a></li>
            <li><a href="#reserve" className="hover:text-gold-400 transition-colors">Reservations</a></li>
            <li><a href="#" className="hover:text-gold-400 transition-colors">Gift Cards</a></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-gold-50 font-serif text-lg mb-6">Contact</h4>
          <ul className="space-y-4 text-sm">
            <li className="flex items-start gap-3">
              <MapPin size={18} className="text-gold-400 mt-0.5 shrink-0" />
              <span>123 Culinary Avenue,<br />Metropolis, NY 10012</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone size={18} className="text-gold-400 shrink-0" />
              <span>+1 (555) 123-4567</span>
            </li>
            <li className="flex items-center gap-3">
              <Mail size={18} className="text-gold-400 shrink-0" />
              <span>reservations@aurumbistro.com</span>
            </li>
          </ul>
        </div>

        {/* Hours */}
        <div>
          <h4 className="text-gold-50 font-serif text-lg mb-6">Hours</h4>
          <ul className="space-y-2 text-sm">
            <li className="flex justify-between">
              <span>Mon - Thu</span>
              <span className="text-gold-50">5:00 PM - 10:00 PM</span>
            </li>
            <li className="flex justify-between">
              <span>Fri - Sat</span>
              <span className="text-gold-50">5:00 PM - 11:00 PM</span>
            </li>
            <li className="flex justify-between">
              <span>Sunday</span>
              <span className="text-gold-50">4:00 PM - 9:30 PM</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 mt-16 pt-8 border-t border-charcoal-800 flex flex-col md:flex-row justify-between items-center text-xs text-charcoal-500 gap-4">
        <p>&copy; {new Date().getFullYear()} Aurum Bistro. All rights reserved.</p>
        <div className="flex flex-col md:flex-row items-center gap-2 md:gap-6">
          <p>
            Developed by <a href="https://conflux.ai" target="_blank" rel="noopener noreferrer" className="text-gold-400 hover:text-gold-300 transition-colors">Conflux.ai</a>
          </p>
          <a href="mailto:confluxdotai@gmail.com" className="hover:text-gold-400 transition-colors">
            confluxdotai@gmail.com
          </a>
        </div>
      </div>
    </footer>
  );
}
