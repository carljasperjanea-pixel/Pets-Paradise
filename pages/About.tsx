import React from 'react';
import { Shield, Heart, Anchor } from 'lucide-react';

const About = () => {
  return (
    <div className="bg-white">
      {/* Header */}
      <div className="bg-brand-bg py-20 px-6 text-center">
        <h1 className="font-serif text-4xl md:text-5xl text-brand-primary mb-6">About Pet’s Paradise</h1>
        <p className="max-w-2xl mx-auto text-stone-600 text-lg leading-relaxed font-body">
          Founded on the belief that our animal companions are family, and their final journey deserves the same dignity as any other family member.
        </p>
      </div>

      {/* Main Content */}
      <div className="max-w-5xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-16 items-center">
        <div>
           <div className="aspect-[4/5] bg-stone-200 rounded-t-full rounded-b-2xl overflow-hidden relative border-8 border-white shadow-2xl">
              <img src="https://picsum.photos/id/1025/600/800" alt="Pug in blanket" className="w-full h-full object-cover filter sepia-[0.2]" />
              <div className="absolute inset-0 bg-brand-primary/10 mix-blend-multiply"></div>
           </div>
        </div>
        <div>
          <h2 className="font-serif text-3xl text-brand-dark mb-6">Our Mission</h2>
          <p className="text-stone-600 mb-6 leading-relaxed">
            Pet’s Paradise was established to provide a sanctuary for grief and a respectful handling service for passed pets. We noticed a lack of transparent, gentle options for pet owners in our community, and we sought to change that.
          </p>
          <p className="text-stone-600 mb-8 leading-relaxed">
            Our facility includes a private viewing room, a state-of-the-art crematory that ensures individual tracking, and a quiet memorial garden for reflection.
          </p>
          
          <div className="space-y-6">
            <div className="flex">
              <Shield className="w-8 h-8 text-brand-gold mr-4 flex-shrink-0" />
              <div>
                <h4 className="font-serif text-lg text-brand-dark">Ethical Standards</h4>
                <p className="text-sm text-stone-500">We adhere to strict identification protocols to ensure the ashes you receive are solely those of your pet.</p>
              </div>
            </div>
            <div className="flex">
              <Heart className="w-8 h-8 text-brand-gold mr-4 flex-shrink-0" />
              <div>
                <h4 className="font-serif text-lg text-brand-dark">Grief Support</h4>
                <p className="text-sm text-stone-500">We provide resources and counseling referrals because we know the loss is real and deep.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;