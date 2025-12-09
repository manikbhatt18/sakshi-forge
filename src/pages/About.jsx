import React from 'react';
import { 
  Linkedin, 
  Twitter, 
  Slack, 
  Trophy,     // For Awards card
  Briefcase,  // For Work card
  Users       // For Members card
} from 'lucide-react';

// =========================================
// IMAGE PLACEHOLDERS
// =========================================
// 1. Header Background (Industrial Architecture)
const headerBg = "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=2000";

// 2. Signature Image (Placeholder)
const signatureImage = "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e4/Signature_sample.svg/1200px-Signature_sample.svg.png"; 

// 3. "History" Team Image (Group of people)
const teamImage = "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=800";

const About = () => {
  return (
    <main className="flex-grow bg-white">
      
      {/* =========================================
          1. ABOUT US HEADER BANNER
      ========================================= */}
      <section className="relative w-full h-[50vh] min-h-[400px] bg-zinc-900 flex items-center overflow-hidden">
        <img 
          src={headerBg} 
          alt="Modern Architecture" 
          className="absolute inset-0 w-full h-full object-cover opacity-40 grayscale"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent"></div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <h1 className="text-5xl md:text-6xl font-black text-white mb-4 tracking-tight">
              About Us
            </h1>
            <div className="flex items-center space-x-2 text-sm text-zinc-400 font-medium uppercase tracking-wider">
              <span className="hover:text-white cursor-pointer transition-colors">Home</span>
              <span>/</span>
              <span className="text-white">About Us</span>
            </div>
        </div>
      </section>

      {/* =========================================
          2. OUR STORY SECTION
          (Updated: No Image, Centered, Lighter Background)
      ========================================= */}
      <section className="py-24 bg-zinc-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center">
            
            <span className="text-zinc-400 font-bold tracking-[0.2em] uppercase text-xs mb-6 block">
              Our Story
            </span>

            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-8 leading-tight">
              Connecting things, <br />
              It’s all about people.
            </h2>

            <p className="text-zinc-300 text-lg leading-relaxed mb-10 font-light">
              When, while the lovely valley teems with vapour around me, and the meridian sun strikes the upper surface of the impenetrable foliage of my trees, and but a few stray gleams steal into the inner sanctuary, I throw myself down among the tall grass by the trickling stream; and, as I lie close to the earth, a thousand unknown plants are noticed...
            </p>

            <div className="mb-10">
                <img 
                    src={signatureImage} 
                    alt="Signature" 
                    className="h-16 w-auto opacity-80 filter invert" 
                />
            </div>

            {/* Founder Info & Socials */}
            <div className="flex flex-col items-center gap-6">
                <div className="text-center">
                    <h4 className="text-white font-bold text-lg">Arya Star</h4>
                    <span className="text-zinc-400 text-sm uppercase tracking-wide">CEO, Founder</span>
                </div>
                
                <div className="flex gap-4">
                    <a href="#" className="w-10 h-10 flex items-center justify-center rounded-sm bg-black/50 border border-zinc-700 text-zinc-400 hover:text-white hover:border-zinc-500 transition-all">
                        <Linkedin size={18} />
                    </a>
                    <a href="#" className="w-10 h-10 flex items-center justify-center rounded-sm bg-black/50 border border-zinc-700 text-zinc-400 hover:text-white hover:border-zinc-500 transition-all">
                        <Twitter size={18} />
                    </a>
                    <a href="#" className="w-10 h-10 flex items-center justify-center rounded-sm bg-black/50 border border-zinc-700 text-zinc-400 hover:text-white hover:border-zinc-500 transition-all">
                        <Slack size={18} />
                    </a>
                </div>
            </div>

        </div>
      </section>

      {/* =========================================
          3. HISTORY & MILESTONES SECTION
          (Matches image_add47b.png layout but Dark Theme)
      ========================================= */}
      <section className="py-24 bg-black relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col lg:flex-row gap-16 items-center mb-24">
            
            {/* LEFT: TEXT CONTENT */}
            <div className="lg:w-1/2">
              <span className="text-zinc-500 font-bold tracking-[0.2em] uppercase text-xs mb-4 block">
                Our History
              </span>
              <h2 className="text-4xl md:text-5xl font-black text-white mb-6">
                SakshiForge 1994-2025
              </h2>
              <p className="text-zinc-400 leading-relaxed mb-6">
                We're SakshiForge, a broad energy manufacturing company with a proud history. We are 2,000 committed colleagues developing critical components for oil, gas, wind, and solar energy in more than 30 countries worldwide.
              </p>
              <p className="text-zinc-400 leading-relaxed mb-8">
                We're the largest operator in our region, and a growing force in renewables. Driven by our urge to explore beyond the horizon and dedication to safety, equality, and sustainability, we're developing the energy of the future.
              </p>
              
              <div className="mb-8">
                <p className="text-white font-medium mb-2">Contacting SakshiForge —</p>
                <p className="text-zinc-500 text-sm">addresses and information on how best to contact us.</p>
              </div>

              <a 
                href="/contact" 
                className="inline-flex items-center justify-center px-8 py-4 text-base font-bold text-black bg-white hover:bg-zinc-200 transition-all duration-300 rounded-sm"
              >
                Contact us
              </a>
            </div>

            {/* RIGHT: IMAGE WITH OVERLAY */}
            <div className="lg:w-1/2 relative">
              <div className="relative z-10">
                <img 
                  src={teamImage} 
                  alt="SakshiForge Team" 
                  className="w-full h-auto rounded-sm grayscale-[20%] shadow-2xl"
                />
              </div>
              
              {/* Circular Overlay Badge */}
              <div className="absolute -bottom-12 -left-8 md:-left-12 w-40 h-40 md:w-48 md:h-48 bg-zinc-900 border-8 border-black rounded-full flex flex-col items-center justify-center z-20 shadow-xl">
                <span className="text-3xl md:text-4xl font-black text-white">25+</span>
                <span className="text-xs md:text-sm text-zinc-400 uppercase tracking-wider mt-1">Years of</span>
                <span className="text-xs md:text-sm text-zinc-400 uppercase tracking-wider">Experience</span>
              </div>
            </div>
          </div>

          {/* BOTTOM: STAT CARDS */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Card 1 */}
            <div className="bg-zinc-900 border border-zinc-800 p-8 hover:border-zinc-600 transition-colors group">
              <div className="flex items-center gap-4 mb-4">
                <Trophy className="w-8 h-8 text-white group-hover:scale-110 transition-transform" />
                <h3 className="text-xl font-bold text-white">Our Awards 12+</h3>
              </div>
              <p className="text-zinc-400 text-sm leading-relaxed">
                Over 25 years with 12 different industry awards, we are extremely proud of that recognition.
              </p>
            </div>

            {/* Card 2 */}
            <div className="bg-zinc-900 border border-zinc-800 p-8 hover:border-zinc-600 transition-colors group">
              <div className="flex items-center gap-4 mb-4">
                <Briefcase className="w-8 h-8 text-white group-hover:scale-110 transition-transform" />
                <h3 className="text-xl font-bold text-white">Our Work 100+</h3>
              </div>
              <p className="text-zinc-400 text-sm leading-relaxed">
                More than 100 large and small projects are completed. It is an attempt to work with effort and passion.
              </p>
            </div>

            {/* Card 3 */}
            <div className="bg-zinc-900 border border-zinc-800 p-8 hover:border-zinc-600 transition-colors group">
              <div className="flex items-center gap-4 mb-4">
                <Users className="w-8 h-8 text-white group-hover:scale-110 transition-transform" />
                <h3 className="text-xl font-bold text-white">Members 1000+</h3>
              </div>
              <p className="text-zinc-400 text-sm leading-relaxed">
                The team of more than 1000 engineers and leading experts are working day and night.
              </p>
            </div>

          </div>

        </div>
      </section>

    </main>
  );
};

export default About;