import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Star, MapPin, ArrowRight, Thermometer, Clock, Heart } from 'lucide-react';

const Destinations = ({ title, subtitle, data, theme, accentColor }) => {
  const [hoveredCard, setHoveredCard] = useState(null);
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const sectionId = title.toLowerCase().replace(' ', '-');

  return (
    <section 
      id={sectionId} 
      ref={sectionRef}
      className="relative section-padding overflow-hidden"
    >
      {/* Section Background */}
      <div className={`absolute inset-0 opacity-30 ${
        theme === 'orange' 
          ? 'bg-gradient-to-b from-orange-950/50 via-slate-900 to-slate-900' 
          : 'bg-gradient-to-b from-emerald-950/50 via-slate-900 to-slate-900'
      }`} />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section Header */}
        <div className={`text-center mb-16 transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 ${
            theme === 'orange' 
              ? 'bg-orange-500/10 border border-orange-500/20' 
              : 'bg-emerald-500/10 border border-emerald-500/20'
          }`}>
            <MapPin className={`w-4 h-4 ${theme === 'orange' ? 'text-orange-400' : 'text-emerald-400'}`} />
            <span className={`text-sm font-medium ${theme === 'orange' ? 'text-orange-300' : 'text-emerald-300'}`}>
              {title}
            </span>
          </div>

          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-4">
            {title}
          </h2>
          <p className={`text-lg ${theme === 'orange' ? 'text-orange-200/70' : 'text-emerald-200/70'}`}>
            {subtitle}
          </p>

          <div className={`w-24 h-1 mx-auto mt-6 rounded-full bg-gradient-to-r ${
            theme === 'orange' ? 'from-tamil-orange to-tamil-gold' : 'from-kerala-green to-teal-400'
          }`} />
        </div>

        {/* Destination Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {data.map((destination, index) => (
            <div
              key={destination.id}
              className={`group relative rounded-3xl overflow-hidden cursor-pointer transition-all duration-700 ${
                isVisible 
                  ? 'opacity-100 translate-y-0' 
                  : 'opacity-0 translate-y-20'
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
              onMouseEnter={() => setHoveredCard(destination.id)}
              onMouseLeave={() => setHoveredCard(null)}
            >
              <Link to={`/destination/${destination.id}`} className="block">
                {/* Image */}
                <div className="relative h-80 sm:h-96 overflow-hidden">
                  <img
                    src={destination.image}
                    alt={destination.name}
                    className="w-full h-full object-cover transition-transform duration-700 
                             group-hover:scale-110"
                  />

                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent" />

                  {/* Top Badges */}
                  <div className="absolute top-4 left-4 flex items-center gap-2">
                    <div className="flex items-center gap-1 px-3 py-1.5 bg-black/40 backdrop-blur-md 
                                  rounded-full border border-white/10">
                      <Star className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400" />
                      <span className="text-sm font-semibold text-white">{destination.rating}</span>
                    </div>
                    <button className="p-2 bg-black/40 backdrop-blur-md rounded-full border border-white/10
                                     hover:bg-white/20 transition-all duration-300">
                      <Heart className="w-3.5 h-3.5 text-white" />
                    </button>
                  </div>

                  {/* Content */}
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <div className="flex items-center gap-2 mb-2">
                      <MapPin className={`w-4 h-4 ${theme === 'orange' ? 'text-orange-400' : 'text-emerald-400'}`} />
                      <span className="text-sm text-slate-300">{destination.location}</span>
                    </div>

                    <h3 className="font-display text-2xl sm:text-3xl font-bold text-white mb-1">
                      {destination.name}
                    </h3>
                    <p className="text-sm text-slate-300 mb-4 italic">{destination.tagline}</p>

                    {/* Info Chips */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      <div className="flex items-center gap-1.5 px-3 py-1.5 bg-white/10 backdrop-blur-md 
                                    rounded-full text-xs text-slate-300">
                        <Thermometer className="w-3 h-3" />
                        {destination.temperature}
                      </div>
                      <div className="flex items-center gap-1.5 px-3 py-1.5 bg-white/10 backdrop-blur-md 
                                    rounded-full text-xs text-slate-300">
                        <Clock className="w-3 h-3" />
                        {destination.bestTime}
                      </div>
                    </div>

                    {/* Hover Reveal */}
                    <div className={`flex items-center justify-between transition-all duration-500 ${
                      hoveredCard === destination.id ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                    }`}>
                      <span className="text-sm font-medium text-white/80">
                        Starting from {destination.price}
                      </span>
                      <div className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold
                                    bg-gradient-to-r ${destination.color} text-white`}>
                        Explore
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Destinations;