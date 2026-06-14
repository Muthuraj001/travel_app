import React, { useState, useRef, useEffect } from 'react';
import { X, ZoomIn, ChevronLeft, ChevronRight, MapPin } from 'lucide-react';

const galleryImages = [
  { id: 1, src: '/images/1_Ooty_Kodaikanal_Nilgiris_Dindigul.png', title: 'Ooty Lake', location: 'Ooty, Tamil Nadu', category: 'Tamil Nadu' },
  { id: 2, src: '/images/2_South_Indian_Temple_Architecture.png', title: 'Temple Gopuram', location: 'Madurai, Tamil Nadu', category: 'Tamil Nadu' },
  { id: 3, src: '/images/3_The_Rolling_Green_Hills_of_Munnar.png', title: 'Tea Plantations', location: 'Munnar, Kerala', category: 'Kerala' },
  { id: 4, src: '/images/4_Kerala_Travel_Guide_A_Comprehensive.png', title: 'Backwater Canals', location: 'Alleppey, Kerala', category: 'Kerala' },
  { id: 5, src: '/images/5_Ooty_Kodaikanal_Nilgiris_Dindigul.png', title: 'Botanical Gardens', location: 'Ooty, Tamil Nadu', category: 'Tamil Nadu' },
  { id: 6, src: '/images/6_Discover_Munnar_A_Serene_Escape_in.png', title: 'Misty Hills', location: 'Munnar, Kerala', category: 'Kerala' },
  { id: 7, src: '/images/7_South_Indian_temple_architecture.png', title: 'Ancient Temple', location: 'Thanjavur, Tamil Nadu', category: 'Tamil Nadu' },
  { id: 8, src: '/images/8_Tamil_Nadu_Temple_Architecture_South.png', title: 'Heritage Architecture', location: 'Kochi, Kerala', category: 'Kerala' },
];

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [filter, setFilter] = useState('all');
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

  const filteredImages = filter === 'all' 
    ? galleryImages 
    : galleryImages.filter(img => img.category === filter);

  const openLightbox = (image) => setSelectedImage(image);
  const closeLightbox = () => setSelectedImage(null);

  const navigateImage = (direction) => {
    const currentIndex = filteredImages.findIndex(img => img.id === selectedImage.id);
    const newIndex = direction === 'next' 
      ? (currentIndex + 1) % filteredImages.length 
      : (currentIndex - 1 + filteredImages.length) % filteredImages.length;
    setSelectedImage(filteredImages[newIndex]);
  };

  const filters = [
    { id: 'all', label: 'All' },
    { id: 'Tamil Nadu', label: 'Tamil Nadu' },
    { id: 'Kerala', label: 'Kerala' },
  ];

  return (
    <section id="gallery" ref={sectionRef} className="relative section-padding overflow-hidden">
      <div className="absolute inset-0 bg-slate-900" />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Header */}
        <div className={`text-center mb-12 transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-4">
            Photo <span className="gradient-text">Gallery</span>
          </h2>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            Glimpses of the stunning landscapes and rich heritage of South India.
          </p>
        </div>

        {/* Filter Buttons */}
        <div className={`flex justify-center gap-3 mb-10 transition-all duration-700 delay-200 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          {filters.map((f) => (
            <button
              key={f.id}
              onClick={() => setFilter(f.id)}
              className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                filter === f.id
                  ? 'bg-gradient-to-r from-tamil-orange to-kerala-green text-white shadow-lg'
                  : 'bg-white/5 text-slate-400 hover:text-white hover:bg-white/10 border border-white/10'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filteredImages.map((image, index) => (
            <div
              key={image.id}
              className={`group relative aspect-square rounded-2xl overflow-hidden cursor-pointer 
                        transition-all duration-700 hover-lift ${
                isVisible 
                  ? 'opacity-100 translate-y-0' 
                  : 'opacity-0 translate-y-20'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
              onClick={() => openLightbox(image)}
            >
              <img
                src={image.src}
                alt={image.title}
                className="w-full h-full object-cover transition-transform duration-700 
                         group-hover:scale-110"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/20 to-transparent 
                            opacity-0 group-hover:opacity-100 transition-all duration-300 
                            flex flex-col justify-end p-4">
                <h3 className="font-display text-lg font-bold text-white mb-1">{image.title}</h3>
                <div className="flex items-center gap-1.5 text-sm text-slate-300">
                  <MapPin className="w-3.5 h-3.5 text-tamil-gold" />
                  {image.location}
                </div>
              </div>

              {/* Zoom Icon */}
              <div className="absolute top-3 right-3 p-2 bg-black/50 backdrop-blur-sm rounded-full 
                            opacity-0 group-hover:opacity-100 transition-all duration-300 
                            hover:bg-white/20">
                <ZoomIn className="w-4 h-4 text-white" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {selectedImage && (
        <div className="fixed inset-0 z-50 bg-black/95 backdrop-blur-xl flex items-center justify-center p-4"
             onClick={closeLightbox}>
          <button 
            onClick={closeLightbox}
            className="absolute top-6 right-6 p-3 bg-white/10 rounded-full text-white 
                     hover:bg-white/20 transition-all duration-300 z-10"
          >
            <X className="w-6 h-6" />
          </button>

          <button 
            onClick={(e) => { e.stopPropagation(); navigateImage('prev'); }}
            className="absolute left-4 sm:left-8 p-3 bg-white/10 rounded-full text-white 
                     hover:bg-white/20 transition-all duration-300"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <button 
            onClick={(e) => { e.stopPropagation(); navigateImage('next'); }}
            className="absolute right-4 sm:right-8 p-3 bg-white/10 rounded-full text-white 
                     hover:bg-white/20 transition-all duration-300"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          <div className="max-w-5xl max-h-[80vh]" onClick={(e) => e.stopPropagation()}>
            <img
              src={selectedImage.src}
              alt={selectedImage.title}
              className="max-w-full max-h-[70vh] object-contain rounded-2xl"
            />
            <div className="text-center mt-4">
              <h3 className="font-display text-2xl font-bold text-white">{selectedImage.title}</h3>
              <p className="text-slate-400 flex items-center justify-center gap-2 mt-2">
                <MapPin className="w-4 h-4 text-tamil-gold" />
                {selectedImage.location}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Gallery;