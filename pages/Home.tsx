import React from 'react';
import { Link } from 'react-router-dom';
import { Cloud, HeartHandshake, Sun, ArrowRight, Stars, PawPrint } from 'lucide-react';

const Home = () => {
  return (
    <div className="w-full overflow-hidden">
      {/* Hero Section - Matching Reference Image */}
      <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden bg-brand-mauve text-white">
        
        {/* Abstract Rainbow Bridge Effect */}
        <div className="absolute bottom-0 w-[150%] h-[50vh] bg-gradient-to-t from-white/10 to-transparent rounded-[100%] blur-3xl transform translate-y-1/2 pointer-events-none"></div>
        <div className="absolute bottom-[-100px] left-1/2 -translate-x-1/2 w-[1200px] h-[600px] rounded-t-full border-[60px] border-white/10 blur-2xl opacity-60 pointer-events-none"></div>
        <div className="absolute bottom-[-80px] left-1/2 -translate-x-1/2 w-[1100px] h-[550px] rounded-t-full border-[40px] border-brand-secondary/30 blur-xl opacity-50 pointer-events-none"></div>
        <div className="absolute bottom-[-60px] left-1/2 -translate-x-1/2 w-[1000px] h-[500px] rounded-t-full border-[20px] border-brand-gold/20 blur-lg opacity-40 pointer-events-none"></div>

        {/* Floating Clouds & Creative Paw Prints */}
        <Cloud className="absolute top-1/4 left-10 text-white/20 w-32 h-32 animate-pulse duration-[5000ms]" />
        <Cloud className="absolute top-1/3 right-10 text-white/10 w-48 h-48 animate-pulse duration-[7000ms]" />
        <Cloud className="absolute bottom-1/4 left-1/4 text-white/10 w-24 h-24 animate-pulse duration-[6000ms]" />
        
        {/* Creative Paw Prints in Sky */}
        <PawPrint className="absolute top-32 right-[20%] text-white/10 w-16 h-16 rotate-12 opacity-50" />
        <PawPrint className="absolute bottom-40 left-[15%] text-white/5 w-24 h-24 -rotate-12 opacity-30" />
        <PawPrint className="absolute top-1/2 left-[10%] text-white/5 w-10 h-10 rotate-45 opacity-40" />
        <PawPrint className="absolute top-20 left-[30%] text-white/5 w-8 h-8 -rotate-6 opacity-20" />


        {/* Content */}
        <div className="relative max-w-4xl mx-auto px-6 text-center z-10 fade-in pt-10">
          <div className="mb-4 inline-flex items-center justify-center space-x-2 opacity-80">
             <Stars className="w-5 h-5 text-brand-gold" />
             <span className="text-xs font-sans uppercase tracking-[0.3em] text-brand-gold">Est. 2024</span>
             <Stars className="w-5 h-5 text-brand-gold" />
          </div>
          
          <h1 className="font-serif text-6xl md:text-8xl text-white mb-4 leading-tight drop-shadow-sm">
            Pet’s Paradise
          </h1>
          
          {/* Aligned Text (Removed Rotation) */}
          <p className="font-script text-4xl md:text-5xl text-brand-gold mb-12 opacity-90 drop-shadow-md">
            "Because They're Family"
          </p>

          <p className="font-body text-lg md:text-xl text-stone-100 mb-10 max-w-xl mx-auto leading-relaxed opacity-90">
             We walk with you across the rainbow bridge, honoring your faithful companion with the gentle dignity they deserve.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center font-sans">
            <Link to="/packages" className="bg-transparent border border-white/40 text-white px-10 py-4 rounded-full hover:bg-white hover:text-brand-mauve transition duration-300 backdrop-blur-sm uppercase tracking-wider text-xs font-semibold">
              View Packages
            </Link>
            <Link to="/booking" className="bg-brand-gold text-brand-dark px-10 py-4 rounded-full hover:bg-white hover:text-brand-dark transition duration-300 shadow-lg uppercase tracking-wider text-xs font-semibold">
              Arrange Pickup
            </Link>
          </div>
        </div>
      </section>



      {/* Values Section */}
      <section className="py-24 bg-white relative">
        {/* Background Paw Print */}
        <PawPrint className="absolute top-10 right-10 w-64 h-64 text-brand-bg opacity-50 -rotate-12 pointer-events-none" />
        <PawPrint className="absolute bottom-10 left-10 w-48 h-48 text-brand-bg opacity-50 rotate-6 pointer-events-none" />

        <div className="max-w-6xl mx-auto px-6 relative z-10">
            <div className="grid md:grid-cols-3 gap-12 text-center">
                <div className="p-8 rounded-2xl bg-brand-bg hover:shadow-xl transition duration-500 border border-stone-100 group">
                    <div className="w-16 h-16 bg-brand-mauve/10 rounded-full flex items-center justify-center mx-auto mb-6 text-brand-mauve group-hover:bg-brand-mauve group-hover:text-white transition">
                        <HeartHandshake size={32} />
                    </div>
                    <h3 className="font-serif text-2xl mb-4 text-brand-dark">Respectful Care</h3>
                    <p className="text-stone-600 leading-relaxed">Every pet is handled with gentle hands and absolute respect, from your home to our care.</p>
                </div>
                <div className="p-8 rounded-2xl bg-brand-bg hover:shadow-xl transition duration-500 border border-stone-100 group">
                    <div className="w-16 h-16 bg-brand-mauve/10 rounded-full flex items-center justify-center mx-auto mb-6 text-brand-mauve group-hover:bg-brand-mauve group-hover:text-white transition">
                        <Sun size={32} />
                    </div>
                    <h3 className="font-serif text-2xl mb-4 text-brand-dark">Clear Timelines</h3>
                    <p className="text-stone-600 leading-relaxed">We understand the need for closure. Our transparent process ensures you know exactly when your companion returns home.</p>
                </div>
                <div className="p-8 rounded-2xl bg-brand-bg hover:shadow-xl transition duration-500 border border-stone-100 group">
                    <div className="w-16 h-16 bg-brand-mauve/10 rounded-full flex items-center justify-center mx-auto mb-6 text-brand-mauve group-hover:bg-brand-mauve group-hover:text-white transition">
                        <Cloud size={32} />
                    </div>
                    <h3 className="font-serif text-2xl mb-4 text-brand-dark">Memorial Options</h3>
                    <p className="text-stone-600 leading-relaxed">From simple scattering to custom engraved urns, we offer many ways to honor a lifetime of love.</p>
                </div>
            </div>
        </div>
      </section>

      {/* Quote Section */}
      <section className="py-20 bg-brand-mauve text-white text-center px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="max-w-4xl mx-auto relative z-10">
            <p className="font-serif italic text-3xl md:text-5xl leading-relaxed opacity-90 mb-8">
                "Until one has loved an animal, a part of one's soul remains unawakened."
            </p>
            <p className="font-sans uppercase tracking-widest text-xs text-brand-gold">— Anatole France</p>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-16">
        <div className="md:w-1/2 text-left">
            <h2 className="font-serif text-4xl mb-6 text-brand-dark">Pre-Planning & Immediate Need</h2>
            <p className="text-stone-600 mb-8 leading-relaxed text-lg">
                Whether you are preparing for the future or facing a sudden loss, our team is here to guide you through the process with simplicity and kindness. We provide a shoulder to lean on.
            </p>
            <Link to="/contact" className="inline-flex items-center text-brand-mauve font-serif italic text-xl hover:text-brand-dark transition">
                Talk to a counselor <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
        </div>
        <div className="md:w-1/2 relative">
            {/* Decorative Frame for Photo */}
            <div className="absolute inset-0 border-2 border-brand-gold/30 rounded-t-[10rem] rounded-b-lg transform translate-x-4 translate-y-4"></div>
            <div className="aspect-[4/3] bg-stone-200 rounded-t-[10rem] rounded-b-lg overflow-hidden relative shadow-2xl">
                <img src="https://picsum.photos/id/237/800/600" alt="Black dog memorial" className="w-full h-full object-cover filter sepia-[0.3] contrast-[0.9]" />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-mauve/40 to-transparent mix-blend-multiply"></div>
            </div>
        </div>
      </section>
    </div>
  );
};

export default Home;