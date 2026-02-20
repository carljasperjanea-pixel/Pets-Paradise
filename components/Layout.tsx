import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Heart, Phone, PawPrint } from 'lucide-react';

const Layout = ({ children }: { children?: React.ReactNode }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path ? "text-brand-primary border-b-2 border-brand-primary" : "text-brand-dark hover:text-brand-primary";

  return (
    <div className="min-h-screen flex flex-col font-body bg-brand-bg">
      {/* Top Banner */}
      <div className="bg-brand-mauve text-white text-xs py-2 text-center font-sans tracking-widest uppercase">
        Compassionate Care Available 24/7 • Call Us: (555) 123-4567
      </div>

      {/* Navigation */}
      <nav className="bg-white/90 backdrop-blur-md sticky top-0 z-50 shadow-sm border-b border-stone-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-24">
            
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-3 group">
              <div className="relative w-12 h-12 flex items-center justify-center bg-brand-bg rounded-full group-hover:bg-brand-secondary/30 transition-colors">
                 <Heart className="text-brand-gold w-8 h-8 opacity-80" fill="#FCE1E4" />
                 <PawPrint className="absolute -bottom-1 -right-1 w-4 h-4 text-brand-primary opacity-60 transform rotate-12" />
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-2xl font-semibold tracking-wide block leading-none text-brand-dark">Pet’s Paradise</span>
                <span className="font-script text-lg text-brand-primary mt-1 transform -rotate-2">Because They're Family</span>
              </div>
            </Link>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8 font-sans text-sm font-medium tracking-wide">
              <Link to="/" className={isActive("/")}>Home</Link>
              <Link to="/about" className={isActive("/about")}>About Us</Link>
              <Link to="/services" className={isActive("/services")}>Services</Link>
              <Link to="/packages" className={isActive("/packages")}>Packages</Link>
              <Link to="/contact" className={isActive("/contact")}>Contact</Link>
              <Link to="/booking" className="bg-brand-primary text-white px-6 py-2.5 rounded-full hover:bg-brand-mauve transition-all shadow-md">
                Arrange Service
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-brand-dark p-2">
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Dropdown */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-stone-100 animate-in slide-in-from-top-5">
            <div className="px-4 pt-2 pb-6 space-y-4 font-sans text-center">
              <Link to="/" onClick={() => setIsMenuOpen(false)} className="block py-2 text-brand-dark">Home</Link>
              <Link to="/about" onClick={() => setIsMenuOpen(false)} className="block py-2 text-brand-dark">About Us</Link>
              <Link to="/services" onClick={() => setIsMenuOpen(false)} className="block py-2 text-brand-dark">Services</Link>
              <Link to="/packages" onClick={() => setIsMenuOpen(false)} className="block py-2 text-brand-dark">Packages</Link>
              <Link to="/contact" onClick={() => setIsMenuOpen(false)} className="block py-2 text-brand-dark">Contact</Link>
              <Link to="/booking" onClick={() => setIsMenuOpen(false)} className="block w-full bg-brand-primary text-white py-3 rounded-lg mt-4">
                Arrange Service
              </Link>
            </div>
          </div>
        )}
      </nav>

      {/* Main Content */}
      <main className="flex-grow">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-brand-dark text-stone-300 pt-16 pb-8 border-t-4 border-brand-gold relative overflow-hidden">
        {/* Decorative footer paw */}
        <PawPrint className="absolute -top-10 -right-10 w-64 h-64 text-white opacity-5 rotate-12 pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-12 relative z-10">
          <div className="col-span-1 md:col-span-1">
            <h3 className="font-serif text-2xl text-white mb-2">Pet’s Paradise</h3>
            <p className="font-script text-lg text-brand-gold mb-4">Because They're Family</p>
            <p className="text-sm leading-relaxed opacity-80 mb-6">
              A loving farewell for a faithful companion. Honoring their memory with dignity, grace, and respect.
            </p>
          </div>
          
          <div>
            <h4 className="font-sans text-xs uppercase tracking-widest text-brand-gold mb-6">Services</h4>
            <ul className="space-y-3 text-sm">
              <li><Link to="/services" className="hover:text-white transition">Private Cremation</Link></li>
              <li><Link to="/services" className="hover:text-white transition">Communal Care</Link></li>
              <li><Link to="/services" className="hover:text-white transition">Burial Coordination</Link></li>
              <li><Link to="/services" className="hover:text-white transition">Memorial Keepsakes</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-sans text-xs uppercase tracking-widest text-brand-gold mb-6">Support</h4>
            <ul className="space-y-3 text-sm">
              <li><Link to="/policies" className="hover:text-white transition">Our Policies</Link></li>
              <li><Link to="/contact" className="hover:text-white transition">Grief Resources</Link></li>
              <li><Link to="/admin" className="hover:text-white transition">Admin Login</Link></li>
            </ul>
          </div>

          <div>
             <h4 className="font-sans text-xs uppercase tracking-widest text-brand-gold mb-6">Contact Us</h4>
             <div className="space-y-4 text-sm">
                <div className="flex items-center space-x-3">
                  <Phone size={16} />
                  <span>(555) 123-4567</span>
                </div>
                <p>123 Serenity Lane, Peaceful Valley</p>
                <p>care@petsparadise.com</p>
             </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-6 mt-16 pt-8 border-t border-stone-700 text-center text-xs opacity-50 font-sans">
          &copy; {new Date().getFullYear()} Pet’s Paradise. All rights reserved.
        </div>
      </footer>
    </div>
  );
};

export default Layout;