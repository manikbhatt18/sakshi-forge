import React, { useState } from 'react';
import { 
  ChevronLeft, 
  ChevronRight, 
  Truck, 
  Droplet, 
  Car, 
  HardHat, 
  Factory, 
  Zap, 
  PlusCircle,
  Award, 
  Lightbulb, 
  ShieldCheck, 
  Users,
  Briefcase,     
  Search,        
  Rocket,        
  ClipboardCheck,
  Quote,        // For Testimonials
  CheckCircle2  // For "Why we're different" list
} from 'lucide-react';

// =========================================
// IMAGE IMPORT SETUP
// =========================================
const bannerImageSrc = "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=1920";

// =========================================
// SERVICES DATA
// =========================================
const services = [
  {
    id: 1,
    title: "Transportation & Distribution",
    description: "By specializing in the transportation of goods in and around the Midwestern United States, we are able to ensure timely delivery.",
    icon: <Truck className="w-12 h-12 text-zinc-700" />,
  },
  {
    id: 2,
    title: "Oil & Gas Exploited",
    description: "We are a leading explorer for new oil and gas fields. We do this not only to replenish the reserves we produce from current fields.",
    icon: <Droplet className="w-12 h-12 text-zinc-700" />,
  },
  {
    id: 3,
    title: "Automotive Manufacturing",
    description: "The automotive industry is now undergoing the greatest upheaval in its history due to the advancement of electric vehicles.",
    icon: <Car className="w-12 h-12 text-zinc-700" />,
  },
  {
    id: 4,
    title: "Industrial Construction",
    description: "Our industrial construction services focus on heavy manufacturing plants, helping build the infrastructure of tomorrow.",
    icon: <HardHat className="w-12 h-12 text-zinc-700" />,
  },
  {
    id: 5,
    title: "Manufacture",
    description: "With IoT business solutions, manufacturers have the power not only to improve and automate production but expand their value.",
    icon: <Factory className="w-12 h-12 text-zinc-700" />,
  },
  {
    id: 6,
    title: "Green Energy",
    description: "A wonderful serenity has taken possession of my entire soul, like these sweet mornings of spring which I enjoy wholeheartedly.",
    icon: <Zap className="w-12 h-12 text-zinc-700" />,
  },
];

// =========================================
// WHY CHOOSE US DATA
// =========================================
const whyChooseUsData = [
  {
    id: 1,
    title: 'Quality Assurance',
    description: 'We maintain rigorous quality control standards at every stage of production, ensuring that every component meets or exceeds industry specifications.',
    icon: <Award className="w-8 h-8 text-white" />,
  },
  {
    id: 2,
    title: 'Innovation & Technology',
    description: 'We invest in the latest forging technologies and automation to improve efficiency, precision, and consistency in our manufacturing processes.',
    icon: <Lightbulb className="w-8 h-8 text-white" />,
  },
  {
    id: 3,
    title: 'Reliability & Durability',
    description: 'Our forged components are renowned for their exceptional strength and durability, designed to withstand the most demanding industrial applications.',
    icon: <ShieldCheck className="w-8 h-8 text-white" />,
  },
  {
    id: 4,
    title: 'Expert Team',
    description: 'Our team of skilled engineers, metallurgists, and technicians brings decades of combined experience to solve complex manufacturing challenges.',
    icon: <Users className="w-8 h-8 text-white" />,
  },
];

// =========================================
// WORK PROCESS DATA
// =========================================
const workProcessData = [
  {
    id: 1,
    title: "Receive and Evaluate",
    subtitle: "the project overview",
    icon: <Briefcase className="w-8 h-8 text-zinc-300" />,
  },
  {
    id: 2,
    title: "Research and",
    subtitle: "detailed planning",
    icon: <Search className="w-8 h-8 text-zinc-300" />,
  },
  {
    id: 3,
    title: "Deploy and complete",
    subtitle: "the project",
    icon: <Rocket className="w-8 h-8 text-zinc-300" />,
  },
  {
    id: 4,
    title: "Evaluation and",
    subtitle: "project handover",
    icon: <ClipboardCheck className="w-8 h-8 text-zinc-300" />,
  },
];

// =========================================
// TESTIMONIALS DATA
// =========================================
const testimonials = [
  {
    id: 1,
    quote: "SakshiForge has been instrumental in scaling our production. Their precision components are consistently flawless, and their delivery times are unmatched in the industry.",
    name: "Micheal Sejuro",
    role: "Manager, Fusion Themes Co.",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=200&h=200"
  },
  {
    id: 2,
    title: "Reliable Partnership",
    quote: "We've worked with many suppliers, but SakshiForge stands out. Their attention to detail and ability to handle complex custom orders is why we've stayed with them for over a decade.",
    name: "Sarah Jenkins",
    role: "Operations Director, BuildTech",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200&h=200"
  },
  {
    id: 3,
    title: "Exceptional Quality",
    quote: "The durability of the forged parts we receive is incredible. They have significantly reduced our maintenance downtime. Truly a leader in power automation.",
    name: "David Chen",
    role: "Lead Engineer, AutoMotive Inc.",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200&h=200"
  }
];

// =========================================
// FEATURES LIST DATA
// =========================================
const differentialFeatures = [
  "Flexible manufacturing solutions",
  "Advanced metallurgy technology",
  "Improved operating conditions",
  "Transparent pricing & costs"
];

const Home = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [testimonialIndex, setTestimonialIndex] = useState(0); // State for testimonial slider
  const cardsToShow = 3;

  const nextSlide = () => {
    if (currentIndex >= services.length - cardsToShow) {
      setCurrentIndex(0);
    } else {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const prevSlide = () => {
    if (currentIndex === 0) {
      setCurrentIndex(services.length - cardsToShow);
    } else {
      setCurrentIndex(currentIndex - 1);
    }
  };

  return (
    <main className="flex-grow bg-white">
      
      {/* ========================
          HERO BANNER SECTION
      ======================== */}
      <section className="relative w-full h-[85vh] min-h-[600px] bg-black overflow-hidden">
        <img
          src={bannerImageSrc}
          alt="SakshiForge Factory Floor"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-60 grayscale-[40%] scale-105 animate-slow-pan"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-zinc-900/90 to-zinc-900/30"></div>

        <div className="relative z-10 h-full flex items-center">
          <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl animate-fade-in-up">
                <div className="inline-flex items-center gap-2 px-3 py-1 mb-6 border border-zinc-700 bg-black/50 backdrop-blur-md rounded-sm">
                    <span className="w-2 h-2 rounded-full bg-zinc-400"></span>
                    <span className="text-zinc-300 text-xs font-bold tracking-[0.2em] uppercase">
                        Premium Manufacturing
                    </span>
                </div>
                <h1 className="text-5xl sm:text-6xl md:text-7xl font-black text-white leading-none mb-6 tracking-tight drop-shadow-2xl">
                  FORGING <br/>
                  <span className="text-zinc-500">RESILIENCE.</span>
                </h1>
                <p className="text-lg sm:text-xl text-zinc-300 mb-10 leading-relaxed max-w-xl font-light border-l-4 border-zinc-700 pl-6">
                  SakshiForge delivers precision-engineered components for the world's most demanding industries. Built to last.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <a href="/contact" className="group relative inline-flex items-center justify-center px-8 py-4 text-base font-bold text-black bg-white hover:bg-zinc-200 transition-all duration-300 rounded-sm overflow-hidden">
                    <span className="relative z-10">GET A QUOTE</span>
                    <div className="absolute inset-0 bg-zinc-300 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300"></div>
                  </a>
                  <a href="/services" className="inline-flex items-center justify-center px-8 py-4 text-base font-bold text-white border border-zinc-600 hover:border-white hover:bg-white/5 transition-all duration-300 rounded-sm">
                    VIEW CATALOG
                  </a>
                </div>
            </div>
          </div>
        </div>

        {/* Bottom Metric Strip */}
        <div className="absolute bottom-0 w-full border-t border-zinc-800 bg-black/80 backdrop-blur-sm">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center md:text-left">
                    <div>
                        <p className="text-2xl font-bold text-white">25+</p>
                        <p className="text-xs text-zinc-500 uppercase tracking-wider">Years Exp.</p>
                    </div>
                    <div>
                        <p className="text-2xl font-bold text-white">ISO</p>
                        <p className="text-xs text-zinc-500 uppercase tracking-wider">9001:2015</p>
                    </div>
                </div>
            </div>
        </div>
      </section>


      {/* ========================
          SERVICES CAROUSEL SECTION
      ======================== */}
      <section className="py-20 bg-zinc-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col md:flex-row justify-between items-end mb-12">
            <div>
              <span className="text-zinc-500 font-bold tracking-wider uppercase text-sm mb-2 block">Our Services</span>
              <h2 className="text-4xl md:text-5xl font-bold text-slate-900">What we do</h2>
            </div>
            
            <div className="flex space-x-3 mt-6 md:mt-0">
              <button onClick={prevSlide} className="w-12 h-12 rounded-full border-2 border-slate-300 flex items-center justify-center text-slate-400 hover:text-slate-900 hover:border-slate-900 transition-colors duration-300">
                <ChevronLeft size={24} />
              </button>
              <button onClick={nextSlide} className="w-12 h-12 rounded-full border-2 border-slate-300 flex items-center justify-center text-slate-400 hover:text-slate-900 hover:border-slate-900 transition-colors duration-300">
                <ChevronRight size={24} />
              </button>
            </div>
          </div>

          <div className="overflow-hidden">
            <div 
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${currentIndex * (100 / cardsToShow)}%)` }}
            >
              {services.map((service) => (
                <div key={service.id} className="w-full md:w-1/2 lg:w-1/3 flex-shrink-0 px-4">
                  <div className="bg-white border border-slate-100 p-8 h-full shadow-sm hover:shadow-xl transition-shadow duration-300 group">
                    <div className="mb-6 bg-slate-50 w-24 h-24 rounded-full flex items-center justify-center mx-auto group-hover:scale-110 transition-transform duration-300">
                      {service.icon}
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 mb-4 text-center">{service.title}</h3>
                    <p className="text-slate-500 text-center mb-8 leading-relaxed">{service.description}</p>
                    <div className="text-center mt-auto">
                      <a href="#" className="inline-flex items-center text-sm font-bold text-slate-500 hover:text-zinc-900 uppercase tracking-wide transition-colors">
                        View Details
                        <PlusCircle size={16} className="ml-2" />
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>


      {/* ========================
          WHY CHOOSE US SECTION
      ======================== */}
      <section className="py-20 bg-zinc-900 border-b border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-12 lg:gap-20">
            <div className="lg:w-2/5 animate-fade-in-up">
              <span className="text-zinc-400 font-bold tracking-wider uppercase text-sm mb-2 block">
                Why Choose SakshiForge
              </span>
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
                Building Trust <br className="hidden md:block" /> Through Excellence.
              </h2>
              <p className="text-zinc-400 text-lg leading-relaxed mb-8">
                At SakshiForge, we are more than just a manufacturer; we are a strategic partner dedicated to your success. Our commitment to quality, innovation, and customer satisfaction sets us apart.
              </p>
              <a href="/about" className="inline-flex items-center justify-center px-8 py-4 text-base font-bold text-white border border-zinc-600 hover:border-white hover:bg-white/10 transition-all duration-300 rounded-sm">
                LEARN MORE ABOUT US
              </a>
            </div>
            <div className="lg:w-3/5 grid grid-cols-1 md:grid-cols-2 gap-6 animate-fade-in-up animation-delay-200">
              {whyChooseUsData.map((item) => (
                <div key={item.id} className="flex gap-4 bg-black/40 border border-zinc-800 p-6 rounded-sm hover:border-zinc-500 transition-all duration-300">
                  <div className="flex-shrink-0 mt-1">{item.icon}</div>
                  <div>
                    <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                    <p className="text-zinc-400 text-base leading-relaxed">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ========================
          WORK PROCESS SECTION
      ======================== */}
      <section className="py-24 bg-black relative overflow-hidden">
        {/* Subtle texture or gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-zinc-900 to-black opacity-80"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          {/* Header */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-24 gap-8 border-b border-zinc-800 pb-12">
            <h2 className="text-4xl md:text-5xl font-black text-white uppercase tracking-tight">
              Our work <span className="text-zinc-500">process</span>
            </h2>
            <p className="text-zinc-400 max-w-xl text-lg leading-relaxed text-left md:text-right">
              Over the course of more than 25 years of hard work with many large and small projects, we have worked out the best working process.
            </p>
          </div>

          {/* Timeline Container */}
          <div className="relative">
            {/* The Horizontal Line (Desktop Only) */}
            <div className="hidden md:block absolute top-[90px] left-0 w-full h-[2px] bg-zinc-800"></div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8">
              {workProcessData.map((step, index) => (
                <div key={step.id} className="relative flex flex-col items-center text-center group">
                  
                  {/* Icon Container */}
                  <div className="mb-12 p-5 bg-zinc-900 border border-zinc-700 rounded-lg shadow-lg z-10 group-hover:bg-zinc-800 group-hover:border-white transition-all duration-300 transform group-hover:-translate-y-2">
                    {step.icon}
                  </div>

                  {/* Dot on the line */}
                  <div className="hidden md:block absolute top-[84px] left-1/2 w-4 h-4 bg-black border-2 border-zinc-500 rounded-full -translate-x-1/2 z-20 group-hover:border-white group-hover:bg-zinc-700 transition-colors duration-300"></div>

                  {/* Text Content */}
                  <div className="mt-4">
                    <h3 className="text-lg font-bold text-white mb-1 group-hover:text-zinc-200 transition-colors">
                      {step.title}
                    </h3>
                    <p className="text-zinc-500 text-sm font-medium">
                      {step.subtitle}
                    </p>
                  </div>

                  {/* Mobile Connecting Line (Vertical) */}
                  {index !== workProcessData.length - 1 && (
                    <div className="md:hidden absolute top-20 left-1/2 w-[2px] h-16 bg-zinc-800 -translate-x-1/2"></div>
                  )}
                  
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* ========================
          TESTIMONIALS & FEATURES SECTION (NEW)
      ======================== */}
      <section className="py-24 bg-zinc-900 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            
            {/* LEFT SIDE: TESTIMONIAL SLIDER */}
            <div>
              <span className="text-zinc-500 font-bold tracking-wider uppercase text-sm mb-4 block">Testimonial</span>
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-10">What our customers say</h2>
              
              <div className="relative bg-black/30 border border-zinc-800 p-8 rounded-sm">
                {/* Large Quote Icon */}
                <Quote className="text-zinc-700 w-16 h-16 absolute -top-6 -left-2 opacity-50" />
                
                {/* Testimonial Content */}
                <div className="relative z-10">
                  <p className="text-zinc-300 text-lg leading-relaxed italic mb-8">
                    "{testimonials[testimonialIndex].quote}"
                  </p>
                  
                  <div className="flex items-center gap-4">
                    <img 
                      src={testimonials[testimonialIndex].image} 
                      alt={testimonials[testimonialIndex].name}
                      className="w-14 h-14 rounded-full object-cover border-2 border-zinc-700" 
                    />
                    <div>
                      <h4 className="text-white font-bold">{testimonials[testimonialIndex].name}</h4>
                      <p className="text-zinc-500 text-sm">{testimonials[testimonialIndex].role}</p>
                    </div>
                  </div>
                </div>

                {/* Slider Dots */}
                <div className="flex gap-2 mt-8 justify-end">
                  {testimonials.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setTestimonialIndex(index)}
                      className={`w-3 h-3 rounded-full transition-all duration-300 ${
                        index === testimonialIndex ? 'bg-white scale-110' : 'bg-zinc-700 hover:bg-zinc-500'
                      }`}
                      aria-label={`View testimonial ${index + 1}`}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* RIGHT SIDE: WHY WE'RE DIFFERENT */}
            <div className="lg:border-l lg:border-zinc-800 lg:pl-16">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Why we're different</h2>
              <p className="text-zinc-400 mb-8 leading-relaxed">
                As fellow entrepreneurs, we understand the need for space which gives your business room to grow. We provide reliable, high-grade solutions that scale with you.
              </p>
              
              <ul className="space-y-4 mb-10">
                {differentialFeatures.map((feature, idx) => (
                  <li key={idx} className="flex items-center gap-3 text-zinc-300 font-medium group">
                    <CheckCircle2 className="text-white w-5 h-5 flex-shrink-0 group-hover:text-zinc-400 transition-colors" />
                    {feature}
                  </li>
                ))}
              </ul>

              <a 
                href="/contact" 
                className="inline-flex items-center justify-center px-8 py-4 text-base font-bold text-black bg-white hover:bg-zinc-200 transition-all duration-300 rounded-sm"
              >
                Get a quote
              </a>
            </div>

          </div>
        </div>
      </section>

    </main>
  );
};

export default Home;