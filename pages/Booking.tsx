import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { Calendar, CheckCircle } from 'lucide-react';

const Booking = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const preSelectedPackage = searchParams.get('package') || '';
  
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    ownerName: '',
    phone: '',
    email: '',
    petName: '',
    petType: 'Dog',
    packageId: preSelectedPackage,
    date: '',
    notes: '',
    consent: false
  });

  // Effect to update package if URL param changes
  useEffect(() => {
    if (preSelectedPackage) {
      setFormData(prev => ({ ...prev, packageId: preSelectedPackage }));
    }
  }, [preSelectedPackage]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleCheckbox = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({ ...prev, consent: e.target.checked }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would submit to backend
    console.log("Submitting booking:", formData);
    
    // Simulate API delay
    setTimeout(() => {
      setIsSubmitted(true);
      window.scrollTo(0, 0);
    }, 1000);
  };

  if (isSubmitted) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center px-6 text-center">
        <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mb-6">
          <CheckCircle className="w-10 h-10 text-green-500" />
        </div>
        <h2 className="font-serif text-4xl text-brand-dark mb-4">Arrangement Received</h2>
        <p className="max-w-md text-stone-600 mb-8 leading-relaxed">
          Thank you for trusting Pet’s Paradise. We have received your request for {formData.petName}. A care coordinator will call you at {formData.phone} within 1 hour to confirm details.
        </p>
        <button onClick={() => navigate('/')} className="text-brand-primary underline underline-offset-4">
          Return Home
        </button>
      </div>
    );
  }

  return (
    <div className="py-16 px-6 max-w-3xl mx-auto">
      <div className="text-center mb-12">
        <h1 className="font-serif text-4xl text-brand-dark mb-4">Arrange a Service</h1>
        <p className="text-stone-600">
          Please fill out the details below. We know this is difficult, so we kept the form simple.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="bg-white p-8 md:p-12 rounded-2xl shadow-sm border border-stone-100">
        
        {/* Section 1: Pet Details */}
        <div className="mb-10">
          <h3 className="font-serif text-xl text-brand-primary mb-6 border-b border-stone-100 pb-2">About Your Companion</h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs font-sans uppercase tracking-wider text-stone-500 mb-2">Pet Name</label>
              <input 
                type="text" 
                name="petName" 
                required
                className="w-full bg-brand-bg border border-stone-200 rounded-lg p-3 focus:outline-none focus:border-brand-primary transition"
                placeholder="e.g. Bella"
                value={formData.petName}
                onChange={handleChange}
              />
            </div>
            <div>
              <label className="block text-xs font-sans uppercase tracking-wider text-stone-500 mb-2">Pet Type</label>
              <select 
                name="petType" 
                className="w-full bg-brand-bg border border-stone-200 rounded-lg p-3 focus:outline-none focus:border-brand-primary transition"
                value={formData.petType}
                onChange={handleChange}
              >
                <option value="Dog">Dog</option>
                <option value="Cat">Cat</option>
                <option value="Bird">Bird</option>
                <option value="Small Mammal">Small Mammal</option>
                <option value="Other">Other</option>
              </select>
            </div>
          </div>
        </div>

        {/* Section 2: Service Selection */}
        <div className="mb-10">
          <h3 className="font-serif text-xl text-brand-primary mb-6 border-b border-stone-100 pb-2">Service Details</h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs font-sans uppercase tracking-wider text-stone-500 mb-2">Selected Package</label>
              <select 
                name="packageId" 
                required
                className="w-full bg-brand-bg border border-stone-200 rounded-lg p-3 focus:outline-none focus:border-brand-primary transition"
                value={formData.packageId}
                onChange={handleChange}
              >
                <option value="" disabled>Select a package...</option>
                <option value="basic">Basic Aftercare (₱3,500)</option>
                <option value="standard">Standard Memorial (₱6,500)</option>
                <option value="premium">Premium Tribute (₱9,500)</option>
                <option value="burial">Burial Coordination (₱12,000+)</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-sans uppercase tracking-wider text-stone-500 mb-2">Preferred Date</label>
              <div className="relative">
                <input 
                  type="date" 
                  name="date" 
                  required
                  className="w-full bg-brand-bg border border-stone-200 rounded-lg p-3 focus:outline-none focus:border-brand-primary transition"
                  value={formData.date}
                  onChange={handleChange}
                />
                <Calendar className="absolute right-3 top-3 w-5 h-5 text-stone-400 pointer-events-none" />
              </div>
            </div>
          </div>
        </div>

        {/* Section 3: Owner Details */}
        <div className="mb-10">
          <h3 className="font-serif text-xl text-brand-primary mb-6 border-b border-stone-100 pb-2">Your Information</h3>
          <div className="space-y-6">
            <div>
              <label className="block text-xs font-sans uppercase tracking-wider text-stone-500 mb-2">Full Name</label>
              <input 
                type="text" 
                name="ownerName" 
                required
                className="w-full bg-brand-bg border border-stone-200 rounded-lg p-3 focus:outline-none focus:border-brand-primary transition"
                value={formData.ownerName}
                onChange={handleChange}
              />
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-sans uppercase tracking-wider text-stone-500 mb-2">Phone Number</label>
                <input 
                  type="tel" 
                  name="phone" 
                  required
                  className="w-full bg-brand-bg border border-stone-200 rounded-lg p-3 focus:outline-none focus:border-brand-primary transition"
                  placeholder="(09XX) XXX XXXX"
                  value={formData.phone}
                  onChange={handleChange}
                />
              </div>
              <div>
                <label className="block text-xs font-sans uppercase tracking-wider text-stone-500 mb-2">Email Address</label>
                <input 
                  type="email" 
                  name="email" 
                  required
                  className="w-full bg-brand-bg border border-stone-200 rounded-lg p-3 focus:outline-none focus:border-brand-primary transition"
                  value={formData.email}
                  onChange={handleChange}
                />
              </div>
            </div>
            <div>
                <label className="block text-xs font-sans uppercase tracking-wider text-stone-500 mb-2">Special Notes / Address</label>
                <textarea 
                  name="notes"
                  rows={3}
                  className="w-full bg-brand-bg border border-stone-200 rounded-lg p-3 focus:outline-none focus:border-brand-primary transition"
                  placeholder="Pickup address, specific wishes, or questions..."
                  value={formData.notes}
                  onChange={handleChange}
                ></textarea>
            </div>
          </div>
        </div>

        {/* Consent */}
        <div className="mb-8">
           <label className="flex items-start cursor-pointer">
              <input 
                type="checkbox" 
                required 
                className="mt-1 w-4 h-4 text-brand-primary border-stone-300 rounded focus:ring-brand-primary"
                checked={formData.consent}
                onChange={handleCheckbox}
              />
              <span className="ml-3 text-sm text-stone-600">
                I authorize Pet’s Paradise to handle the aftercare of my pet. I understand the selected services and pricing.
              </span>
           </label>
        </div>

        <button 
          type="submit" 
          className="w-full bg-brand-primary text-white font-sans text-sm font-medium tracking-wide py-4 rounded-lg hover:bg-opacity-90 transition shadow-md"
        >
          Confirm Arrangement
        </button>
      </form>
    </div>
  );
};

export default Booking;