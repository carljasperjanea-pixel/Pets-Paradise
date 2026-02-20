import React from 'react';
import { Link } from 'react-router-dom';

const Services = () => {
  return (
    <div className="w-full">
      <div className="py-20 px-6 text-center bg-brand-secondary/20">
        <h1 className="font-serif text-4xl text-brand-primary mb-4">Our Services</h1>
        <p className="text-stone-600 max-w-2xl mx-auto">Comprehensive aftercare options tailored to your wishes.</p>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-16 space-y-24">
        
        {/* Service 1 */}
        <div className="flex flex-col md:flex-row items-center gap-12">
           <div className="md:w-1/2 order-2 md:order-1 text-left">
             <h2 className="font-serif text-3xl text-brand-dark mb-4">Individual Cremation</h2>
             <p className="text-stone-600 mb-6 leading-relaxed">
               Your pet is gently placed into the cremation chamber alone. You are guaranteed to receive only your pet's ashes. This service includes a private time for final goodbyes if desired.
             </p>
             <ul className="space-y-2 mb-8 text-sm text-stone-500">
               <li>• Private chamber use</li>
               <li>• Metal ID tag tracking system</li>
               <li>• Choice of urn</li>
               <li>• Certificate of cremation</li>
             </ul>
             <Link to="/booking?package=standard" className="text-brand-primary font-medium hover:underline">Arrange Individual Service</Link>
           </div>
           <div className="md:w-1/2 order-1 md:order-2">
             <div className="relative rounded-2xl overflow-hidden shadow-xl border-4 border-white">
                <img src="https://picsum.photos/id/106/600/400" alt="Soft light flowers" className="w-full object-cover filter brightness-90 sepia-[0.2]" />
                <div className="absolute inset-0 bg-brand-mauve/10"></div>
             </div>
           </div>
        </div>

        {/* Service 2 */}
        <div className="flex flex-col md:flex-row items-center gap-12">
           <div className="md:w-1/2">
             <div className="relative rounded-2xl overflow-hidden shadow-xl border-4 border-white">
                <img src="https://picsum.photos/id/11/600/400" alt="Peaceful landscape" className="w-full object-cover filter contrast-[0.85]" />
                <div className="absolute inset-0 bg-brand-gold/10"></div>
             </div>
           </div>
           <div className="md:w-1/2 text-left">
             <h2 className="font-serif text-3xl text-brand-dark mb-4">Communal Cremation</h2>
             <p className="text-stone-600 mb-6 leading-relaxed">
               A respectful option for families who do not wish to have ashes returned. Pets are cremated together, and their ashes are spread in our "Field of Dreams" memorial garden.
             </p>
             <Link to="/booking?package=basic" className="text-brand-primary font-medium hover:underline">Arrange Communal Service</Link>
           </div>
        </div>

        {/* Service 3 */}
        <div className="flex flex-col md:flex-row items-center gap-12">
           <div className="md:w-1/2 order-2 md:order-1 text-left">
             <h2 className="font-serif text-3xl text-brand-dark mb-4">Witnessed Cremation & Memorials</h2>
             <p className="text-stone-600 mb-6 leading-relaxed">
               For those needing absolute closure, we offer a scheduled viewing where you can be present at the start of the cremation process. We also coordinate traditional burials at approved pet cemeteries.
             </p>
             <Link to="/contact" className="text-brand-primary font-medium hover:underline">Contact to Discuss</Link>
           </div>
           <div className="md:w-1/2 order-1 md:order-2">
             <div className="relative rounded-2xl overflow-hidden shadow-xl border-4 border-white">
                <img src="https://picsum.photos/id/292/600/400" alt="Memorial items" className="w-full object-cover filter sepia-[0.1]" />
                <div className="absolute inset-0 bg-brand-mauve/10"></div>
             </div>
           </div>
        </div>
        
      </div>
    </div>
  );
};

export default Services;