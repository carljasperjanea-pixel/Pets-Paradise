import React from 'react';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';

const Contact = () => {
  return (
    <div className="max-w-6xl mx-auto px-6 py-20">
      <h1 className="font-serif text-4xl text-brand-primary text-center mb-16">We Are Here For You</h1>
      
      <div className="grid md:grid-cols-2 gap-12">
        {/* Info */}
        <div className="space-y-8">
           <p className="text-lg text-stone-600 font-body leading-relaxed">
             Whether you have an immediate need or are planning for the future, our compassionate staff is ready to listen and guide you.
           </p>

           <div className="space-y-6">
             <div className="flex items-start">
               <Phone className="w-6 h-6 text-brand-gold mt-1 mr-4" />
               <div>
                 <h3 className="font-sans font-semibold text-brand-dark uppercase tracking-wide text-sm">Phone (24/7)</h3>
                 <p className="text-stone-600">(555) 123-4567</p>
                 <p className="text-xs text-stone-400 mt-1">For immediate pickup, please call us anytime.</p>
               </div>
             </div>

             <div className="flex items-start">
               <Mail className="w-6 h-6 text-brand-gold mt-1 mr-4" />
               <div>
                 <h3 className="font-sans font-semibold text-brand-dark uppercase tracking-wide text-sm">Email</h3>
                 <p className="text-stone-600">care@petsparadise.com</p>
               </div>
             </div>

             <div className="flex items-start">
               <MapPin className="w-6 h-6 text-brand-gold mt-1 mr-4" />
               <div>
                 <h3 className="font-sans font-semibold text-brand-dark uppercase tracking-wide text-sm">Facility Location</h3>
                 <p className="text-stone-600">123 Serenity Lane, Peaceful Valley, PH</p>
               </div>
             </div>

             <div className="flex items-start">
               <Clock className="w-6 h-6 text-brand-gold mt-1 mr-4" />
               <div>
                 <h3 className="font-sans font-semibold text-brand-dark uppercase tracking-wide text-sm">Office Hours</h3>
                 <p className="text-stone-600">Mon-Sat: 8:00 AM - 6:00 PM</p>
                 <p className="text-stone-600">Sun: 10:00 AM - 4:00 PM</p>
               </div>
             </div>
           </div>
        </div>

        {/* Map Placeholder / Form */}
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-stone-100">
           <h3 className="font-serif text-2xl text-brand-dark mb-6">Send a Message</h3>
           <form className="space-y-4">
             <input type="text" placeholder="Your Name" className="w-full p-3 bg-brand-bg rounded border border-stone-200 focus:outline-brand-primary" />
             <input type="email" placeholder="Email Address" className="w-full p-3 bg-brand-bg rounded border border-stone-200 focus:outline-brand-primary" />
             <textarea rows={4} placeholder="How can we help?" className="w-full p-3 bg-brand-bg rounded border border-stone-200 focus:outline-brand-primary"></textarea>
             <button className="bg-brand-primary text-white px-6 py-3 rounded hover:bg-opacity-90 transition w-full">Send Message</button>
           </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;