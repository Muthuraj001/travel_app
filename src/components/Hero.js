import React, { useEffect, useRef } from 'react';
import { ChevronDown, MapPin, Calendar, Users } from 'lucide-react';

const Hero = () => {
  const heroRef = useRef(null);
  const [mousePosition, setMousePosition] = React.useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 20;
      const y = (e.clientY / window.innerHeight - 0.5) * 20;
      setMousePosition({ x, y });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const scrollToContent = () => {
    document.querySelector('#tamil-nadu').scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" ref={heroRef} className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <div 
          className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900"
          style={{
            transform: `translate(${mousePosition.x}px, ${mousePosition.y}px) scale(1.1)`,
            transition: 'transform 0.3s ease-out'
          }}
        />

        {/* Floating Orbs */}
        <div className="absolute top-20 left-20 w-72 h-72 bg-tamil-orange/20 rounded-full blur-[100px] animate-float" />
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-kerala-teal/20 rounded-full blur-[120px] animate-float" style={{ animationDelay: '2s' }} />
        <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-tamil-gold/10 rounded-full blur-[80px] animate-float" style={{ animationDelay: '4s' }} />

        {/* Grid Pattern */}
        <div className="absolute inset-0 opacity-[0.03]" 
             style={{
               backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                                linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
               backgroundSize: '50px 50px'
             }} 
        />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
        <div className="mb-6 inline-flex items-center gap-2 px-4 py-2 rounded-full 
                      bg-white/5 border border-white/10 backdrop-blur-sm">
          <MapPin className="w-4 h-4 text-tamil-gold" />
          <span className="text-sm text-slate-300">Discover South India</span>
        </div>

        <h1 className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold mb-6 leading-tight">
          <span className="text-white">Tamil Nadu</span>
          <span className="block text-transparent bg-clip-text bg-gradient-to-r 
                         from-tamil-gold via-orange-400 to-tamil-orange">
            & Kerala
          </span>
        </h1>

        <p className="text-lg sm:text-xl text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed">
          Journey through ancient temple towns, misty hill stations, serene backwaters, 
          and lush tea plantations. Experience the soul of South India.
        </p>

        {/* Stats */}
        <div className="flex flex-wrap justify-center gap-8 mb-12">
          {[
            { icon: MapPin, label: 'Destinations', value: '8+' },
            { icon: Calendar, label: 'Best Season', value: 'Oct-Jun' },
            { icon: Users, label: 'Travelers', value: '50K+' },
          ].map((stat, index) => (
            <div key={index} className="flex items-center gap-3 glass-card px-5 py-3 hover-lift">
              <stat.icon className="w-5 h-5 text-tamil-gold" />
              <div className="text-left">
                <div className="text-lg font-bold text-white">{stat.value}</div>
                <div className="text-xs text-slate-400">{stat.label}</div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button 
            onClick={scrollToContent}
            className="px-8 py-4 bg-gradient-to-r from-tamil-orange to-orange-600 
                     text-white font-semibold rounded-full hover:shadow-xl 
                     hover:shadow-tamil-orange/30 transition-all duration-300 
                     transform hover:scale-105 flex items-center justify-center gap-2"
          >
            Explore Destinations
            <ChevronDown className="w-5 h-5 animate-bounce" />
          </button>
          <button className="px-8 py-4 border border-white/20 text-white font-semibold 
                          rounded-full hover:bg-white/10 transition-all duration-300 
                          backdrop-blur-sm">
            Watch Video
          </button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span className="text-xs text-slate-500">Scroll to explore</span>
        <div className="w-6 h-10 border-2 border-white/20 rounded-full flex justify-center p-2">
          <div className="w-1.5 h-1.5 bg-tamil-gold rounded-full animate-bounce" />
        </div>
      </div>
    </section>
  );
};

export default Hero;