import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { allDestinations } from '../data/destinations';
import { ArrowLeft, Star, MapPin, Thermometer, Clock, Heart, Share2, 
         Camera, Utensils, Bus, Hotel, CheckCircle, ChevronRight } from 'lucide-react';

const DestinationDetail = () => {
  const { id } = useParams();
  const [destination, setDestination] = useState(null);
  const [activeTab, setActiveTab] = useState('overview');
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const found = allDestinations.find(d => d.id === id);
    if (found) {
      setDestination(found);
      setTimeout(() => setIsLoaded(true), 100);
    }
    window.scrollTo(0, 0);
  }, [id]);

  if (!destination) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-900">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-tamil-gold/30 border-t-tamil-gold 
                        rounded-full animate-spin mx-auto mb-4" />
          <p className="text-slate-400">Loading destination...</p>
        </div>
      </div>
    );
  }

  const tabs = [
    { id: 'overview', label: 'Overview', icon: MapPin },
    { id: 'highlights', label: 'Highlights', icon: Star },
    { id: 'activities', label: 'Activities', icon: Camera },
  ];

  return (
    <div className="min-h-screen bg-slate-900 pt-20">
      {/* Hero Image */}
      <div className={`relative h-[60vh] sm:h-[70vh] overflow-hidden transition-all duration-1000 ${
        isLoaded ? 'opacity-100' : 'opacity-0'
      }`}>
        <img 
          src={destination.image} 
          alt={destination.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/50 to-transparent" />

        {/* Back Button */}
        <Link 
          to="/"
          className="absolute top-6 left-6 z-20 flex items-center gap-2 px-4 py-2 
                   bg-black/40 backdrop-blur-md rounded-full text-white 
                   hover:bg-white/20 transition-all duration-300 border border-white/10"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </Link>

        {/* Action Buttons */}
        <div className="absolute top-6 right-6 z-20 flex gap-2">
          <button className="p-3 bg-black/40 backdrop-blur-md rounded-full text-white 
                          hover:bg-white/20 transition-all duration-300 border border-white/10">
            <Heart className="w-5 h-5" />
          </button>
          <button className="p-3 bg-black/40 backdrop-blur-md rounded-full text-white 
                          hover:bg-white/20 transition-all duration-300 border border-white/10">
            <Share2 className="w-5 h-5" />
          </button>
        </div>

        {/* Title Overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-10">
          <div className="max-w-6xl mx-auto">
            <div className="flex items-center gap-2 mb-3">
              <div className="flex items-center gap-1 px-3 py-1 bg-yellow-500/20 backdrop-blur-md 
                            rounded-full border border-yellow-500/30">
                <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                <span className="text-sm font-semibold text-yellow-300">{destination.rating}</span>
              </div>
              <span className="px-3 py-1 bg-white/10 backdrop-blur-md rounded-full text-sm text-white/80">
                {destination.tagline}
              </span>
            </div>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-7xl font-bold text-white mb-2">
              {destination.name}
            </h1>
            <p className="text-lg text-slate-300 flex items-center gap-2">
              <MapPin className="w-5 h-5 text-tamil-gold" />
              {destination.location}
            </p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 relative z-10">
        {/* Info Cards */}
        <div className={`grid grid-cols-2 sm:grid-cols-4 gap-4 mb-10 transition-all duration-700 delay-200 ${
          isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          {[
            { icon: Thermometer, label: 'Temperature', value: destination.temperature, color: 'text-orange-400' },
            { icon: Clock, label: 'Best Time', value: destination.bestTime, color: 'text-blue-400' },
            { icon: MapPin, label: 'Location', value: destination.location.split(',')[0], color: 'text-green-400' },
            { icon: Hotel, label: 'Budget', value: destination.price, color: 'text-purple-400' },
          ].map((item, index) => (
            <div key={index} className="glass-card p-4 sm:p-5 hover-lift">
              <item.icon className={`w-6 h-6 ${item.color} mb-2`} />
              <p className="text-xs text-slate-400 mb-1">{item.label}</p>
              <p className="text-sm font-semibold text-white">{item.value}</p>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className={`flex gap-2 mb-8 overflow-x-auto pb-2 transition-all duration-700 delay-300 ${
          isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium 
                        transition-all duration-300 whitespace-nowrap ${
                activeTab === tab.id
                  ? 'bg-gradient-to-r from-tamil-orange to-kerala-green text-white shadow-lg'
                  : 'bg-white/5 text-slate-400 hover:text-white hover:bg-white/10'
              }`}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className={`transition-all duration-700 delay-400 ${
          isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          {activeTab === 'overview' && (
            <div className="space-y-8">
              <div className="glass-card p-6 sm:p-8">
                <h2 className="font-display text-2xl font-bold text-white mb-4">About {destination.name}</h2>
                <p className="text-slate-300 leading-relaxed text-lg">{destination.description}</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="glass-card p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 bg-orange-500/20 rounded-lg">
                      <Utensils className="w-5 h-5 text-orange-400" />
                    </div>
                    <h3 className="font-semibold text-white">Local Cuisine</h3>
                  </div>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    Experience authentic South Indian flavors - from crispy dosas and idlis to 
                    spicy Chettinad curries and fresh seafood along the coast.
                  </p>
                </div>
                <div className="glass-card p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 bg-blue-500/20 rounded-lg">
                      <Bus className="w-5 h-5 text-blue-400" />
                    </div>
                    <h3 className="font-semibold text-white">Getting Around</h3>
                  </div>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    Well-connected by road, rail, and air. Local buses, auto-rickshaws, 
                    and rental cars make exploring convenient and affordable.
                  </p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'highlights' && (
            <div className="glass-card p-6 sm:p-8">
              <h2 className="font-display text-2xl font-bold text-white mb-6">Top Highlights</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {destination.highlights.map((highlight, index) => (
                  <div key={index} className="flex items-center gap-4 p-4 bg-white/5 rounded-xl 
                                            hover:bg-white/10 transition-all duration-300 group">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-r from-tamil-orange to-kerala-green 
                                  flex items-center justify-center text-white font-bold text-sm">
                      {index + 1}
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-white group-hover:text-tamil-gold transition-colors">
                        {highlight}
                      </h3>
                    </div>
                    <CheckCircle className="w-5 h-5 text-green-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'activities' && (
            <div className="glass-card p-6 sm:p-8">
              <h2 className="font-display text-2xl font-bold text-white mb-6">Things to Do</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {destination.activities.map((activity, index) => (
                  <div key={index} className="flex items-center gap-4 p-4 bg-white/5 rounded-xl 
                                            hover:bg-white/10 transition-all duration-300 cursor-pointer group">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-tamil-gold/20 to-kerala-teal/20 
                                  flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Camera className="w-6 h-6 text-tamil-gold" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-white">{activity}</h3>
                      <p className="text-sm text-slate-400">Popular activity</p>
                    </div>
                    <ChevronRight className="w-5 h-5 text-slate-500 group-hover:text-white transition-colors" />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* CTA */}
        <div className={`mt-10 mb-20 text-center transition-all duration-700 delay-500 ${
          isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <div className="glass-card p-8 sm:p-12 max-w-2xl mx-auto">
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-white mb-3">
              Ready to Visit {destination.name}?
            </h3>
            <p className="text-slate-400 mb-6">
              Book your trip now and get exclusive deals on hotels, transport, and guided tours.
            </p>
            <button className="px-8 py-4 bg-gradient-to-r from-tamil-orange to-kerala-green 
                            text-white font-semibold rounded-full hover:shadow-xl 
                            hover:shadow-tamil-orange/30 transition-all duration-300 
                            transform hover:scale-105">
              Book Now - {destination.price}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DestinationDetail;