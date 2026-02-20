import React from 'react';
import { Link } from 'react-router-dom';
import { Check } from 'lucide-react';
import { ServicePackage } from '../types';

const packages: ServicePackage[] = [
  {
    id: 'basic',
    name: "Basic Aftercare",
    price: "₱3,500",
    description: "A dignified communal farewell for families seeking simplicity.",
    features: ["Home Pickup Service", "Communal Cremation", "Digital Memorial Certificate", "Scattering in Memorial Garden", "Grief Support Guide"],
  },
  {
    id: 'standard',
    name: "Standard Memorial",
    price: "₱6,500",
    description: "Our most chosen option. Individual care to bring them home.",
    features: ["Gentle Home Pickup", "Individual Private Cremation", "Standard Hardwood Urn", "Printed Paw Print Certificate", "Clay Paw Print Impression"],
    isPopular: true
  },
  {
    id: 'premium',
    name: "Premium Tribute",
    price: "₱9,500",
    description: "The complete honoring of a life well-lived with premium keepsakes.",
    features: ["Priority Pickup Service", "Individual Private Cremation", "Premium Marble or Metal Urn", "Fur Clipping Keepsake", "Ink & Clay Paw Prints", "Video Tribute Montage"],
  },
  {
    id: 'burial',
    name: "Burial Coordination",
    price: "₱12,000+",
    description: "Full assistance for traditional burial at our partner pet cemetery.",
    features: ["Transportation to Cemetery", "Burial Plot Coordination", "Casket Selection Assistance", "Graveside Service Coordination", "Permanent Marker Ordering"],
  }
];

const Packages = () => {
  return (
    <div className="py-20 px-6 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h1 className="font-serif text-4xl md:text-5xl text-brand-primary mb-6">Memorial Packages</h1>
        <p className="max-w-2xl mx-auto text-stone-600">
          Transparent pricing with no hidden fees. We have designed these packages to make your decision easier during this difficult time.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
        {packages.map((pkg) => (
          <div 
            key={pkg.id} 
            className={`relative flex flex-col p-8 rounded-2xl transition-all duration-300 ${
              pkg.isPopular 
                ? 'bg-white border-2 border-brand-gold shadow-xl transform scale-105 z-10' 
                : 'bg-white/60 border border-stone-200 hover:shadow-lg'
            }`}
          >
            {pkg.isPopular && (
              <span className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-brand-primary text-white text-[10px] font-sans uppercase tracking-[0.2em] px-4 py-2 rounded-full shadow-sm">
                Most Chosen
              </span>
            )}

            <div className="mb-6">
              <h3 className="font-serif text-2xl text-brand-dark mb-2">{pkg.name}</h3>
              <p className="text-stone-500 text-sm italic min-h-[40px]">{pkg.description}</p>
            </div>

            <div className="font-sans text-3xl font-semibold text-brand-primary mb-8 border-b border-stone-100 pb-8">
              {pkg.price}
            </div>

            <ul className="space-y-4 mb-8 flex-grow">
              {pkg.features.map((feat, index) => (
                <li key={index} className="flex items-start text-sm text-stone-600">
                  <Check className="w-5 h-5 text-brand-gold mr-3 flex-shrink-0" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>

            <Link 
              to={`/booking?package=${pkg.id}`} 
              className={`w-full py-3 rounded-lg font-sans text-sm font-medium tracking-wide text-center transition ${
                pkg.isPopular
                  ? 'bg-brand-primary text-white hover:bg-opacity-90'
                  : 'border border-brand-primary text-brand-primary hover:bg-brand-primary hover:text-white'
              }`}
            >
              Select Package
            </Link>
          </div>
        ))}
      </div>

      <div className="mt-20 p-8 bg-brand-secondary/30 rounded-2xl text-center max-w-3xl mx-auto">
        <h3 className="font-serif text-2xl text-brand-dark mb-4">Financial Assistance</h3>
        <p className="text-stone-600 mb-6">
          We believe every pet deserves a dignified farewell regardless of budget. Please reach out to us privately if you need to discuss payment plans.
        </p>
        <Link to="/contact" className="text-brand-primary underline underline-offset-4 hover:text-brand-dark transition">
          Contact us for assistance
        </Link>
      </div>
    </div>
  );
};

export default Packages;