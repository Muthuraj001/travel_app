import React, { useState, useRef, useEffect } from 'react';
import { Train, Waves, Mountain, Palmtree, Utensils, Music, Camera, Tent } from 'lucide-react';

const experiences = [
  {
    id: 1,
    title: 'Toy Train Journey',
    description: 'Ride the UNESCO World Heritage Nilgiri Mountain Railway through misty tunnels and tea estates.',
    icon: Train,
    location: 'Ooty, Tamil Nadu',
    color: 'from-orange-500 to-amber-500',
    bgColor: 'bg-orange-500/10',
    iconColor: 'text-orange-400'
  },
  {
    id: 2,
    title: 'Backwater Cruise',
    description: 'Drift through palm-fringed canals on a traditional houseboat in Alleppey.',
    icon: Waves,
    location: 'Alleppey, Kerala',
    color: 'from-teal-500 to-cyan-500',
    bgColor: 'bg-teal-500/10',
    iconColor: 'text-teal-400'
  },
  {
    id: 3,
    title: 'Tea Plantation Trek',
    description: 'Walk through endless rows of tea bushes with stunning mountain views in Munnar.',
    icon: Mountain,
    location: 'Munnar, Kerala',
    color: 'from-emerald-500 to-green-500',
    bgColor: 'bg-emerald-500/10',
    iconColor: 'text-emerald-400'
  },
  {
    id: 4,
    title: 'Temple Architecture Tour',
    description: 'Marvel at the intricate Dravidian architecture of ancient temples.',
    icon: Palmtree,
    location: 'Madurai, Tamil Nadu',
    color: 'from-amber-500 to-yellow-500',
    bgColor: 'bg-amber-500/10',
    iconColor: 'text-amber-400'
  },
  {
    id: 5,
    title: 'Culinary Experience',
    description: 'Learn to cook authentic South Indian dishes with local chefs.',
    icon: Utensils,
    location: 'Kochi, Kerala',
    color: 'from-red-500 to-orange-500',
    bgColor: 'bg-red-500/10',
    iconColor: 'text-red-400'
  },
  {
    id: 6,
    title: 'Kathakali Performance',
    description: 'Witness the classical dance-drama with elaborate costumes and makeup.',
    icon: Music,
    location: 'Kochi, Kerala',
    color: 'from-purple-500 to-pink-500',
    bgColor: 'bg-purple-500/10',
    iconColor: 'text-purple-400'
  },
  {
    id: 7,
    title: 'Wildlife Photography',
    description: 'Spot elephants, tigers, and exotic birds in their natural habitat.',
    icon: Camera,
    location: 'Wayanad, Kerala',
    color: 'from-lime-500 to-green-500',
    bgColor: 'bg-lime-500/10',
    iconColor: 'text-lime-400'
  },
  {
    id: 8,
    title: 'Camping Under Stars',
    description: 'Experience the magic of camping in the Western Ghats with bonfire nights.',
    icon: Tent,
    location: 'Kodaikanal, Tamil Nadu',
    color: 'from-blue-500 to-indigo-500',
    bgColor: 'bg-blue-500/10',
    iconColor: 'text-blue-400'
  }
];

const Experiences = () => {
  const [hoveredId, setHoveredId] = useState(null);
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

  return (
    <section id="experiences" ref={sectionRef} className="relative section-padding overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-900 via-slate-800/50 to-slate-900" />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Header */}
        <div className={`text-center mb-16 transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 
                        bg-gradient-to-r from-tamil-orange/10 to-kerala-teal/10 
                        border border-white/10">
            <Tent className="w-4 h-4 text-tamil-gold" />
            <span className="text-sm font-medium text-slate-300">Unique Experiences</span>
          </div>

          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-4">
            Unforgettable <span className="gradient-text">Experiences</span>
          </h2>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            From mountain railways to backwater cruises, discover activities that make 
            South India truly special.
          </p>
        </div>

        {/* Experience Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {experiences.map((exp, index) => (
            <div
              key={exp.id}
              className={`group relative rounded-2xl overflow-hidden cursor-pointer transition-all duration-700 ${
                isVisible 
                  ? 'opacity-100 translate-y-0' 
                  : 'opacity-0 translate-y-20'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
              onMouseEnter={() => setHoveredId(exp.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              <div className={`p-6 h-full ${exp.bgColor} border border-white/10 rounded-2xl 
                            hover:border-white/20 transition-all duration-300 
                            ${hoveredId === exp.id ? 'scale-105 shadow-2xl' : ''}`}>

                {/* Icon */}
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-r ${exp.color} 
                              flex items-center justify-center mb-4 shadow-lg
                              group-hover:scale-110 transition-transform duration-300`}>
                  <exp.icon className="w-7 h-7 text-white" />
                </div>

                {/* Content */}
                <h3 className="font-display text-xl font-bold text-white mb-2 group-hover:text-tamil-gold transition-colors">
                  {exp.title}
                </h3>
                <p className="text-sm text-slate-400 mb-4 leading-relaxed">
                  {exp.description}
                </p>

                <div className={`flex items-center gap-2 text-sm ${exp.iconColor}`}>
                  <div className="w-2 h-2 rounded-full bg-current" />
                  {exp.location}
                </div>

                {/* Hover Effect */}
                <div className={`absolute inset-0 bg-gradient-to-r ${exp.color} opacity-0 
                              group-hover:opacity-5 transition-opacity duration-300 rounded-2xl`} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experiences;