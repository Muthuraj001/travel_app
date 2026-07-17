# 🌴 South India Travels - Tamil Nadu & Kerala

A stunning, modern React frontend project showcasing the beautiful travel destinations of **Tamil Nadu** and **Kerala** in South India.

## ✨ Features

- **🎨 Modern Dark Theme** - Elegant dark UI with glass morphism effects
- **📱 Fully Responsive** - Works perfectly on mobile, tablet, and desktop
- **🚀 Smooth Animations** - Scroll-triggered animations and hover effects
- **🖼️ Interactive Gallery** - Filterable photo gallery with lightbox
- **📍 Destination Details** - Detailed pages for each location with tabs
- **⭐ Experience Cards** - Showcase unique South Indian experiences
- **📊 Scroll Progress** - Visual progress indicator at top
- **🎯 Interactive Navigation** - Smooth scroll navigation with active states

## 🏗️ Tech Stack

- **React 18** - Modern React with hooks
- **React Router** - Client-side routing for destination pages
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide React** - Beautiful icon library
- **Framer Motion** - Smooth animations (ready to integrate)

## 📁 Project Structure

```
tamil-nadu-kerala-travel/
├── public/
│   ├── index.html
│   └── images/
│       ├── 1_Ooty_Kodaikanal_Nilgiris_Dindigul.png
│       ├── 2_South_Indian_Temple_Architecture.png
│       ├── 3_The_Rolling_Green_Hills_of_Munnar.png
│       ├── 4_Kerala_Travel_Guide_A_Comprehensive.png
│       ├── 5_Ooty_Kodaikanal_Nilgiris_Dindigul.png
│       ├── 6_Discover_Munnar_A_Serene_Escape_in.png
│       ├── 7_South_Indian_temple_architecture.png
│       └── 8_Tamil_Nadu_Temple_Architecture_South.png
├── src/
│   ├── components/
│   │   ├── Navbar.js
│   │   ├── Hero.js
│   │   ├── Destinations.js
│   │   ├── DestinationDetail.js
│   │   ├── Experiences.js
│   │   ├── Gallery.js
│   │   ├── Footer.js
│   │   └── ScrollProgress.js
│   ├── data/
│   │   └── destinations.js
│   ├── App.js
│   ├── index.js
│   └── index.css
├── package.json
├── tailwind.config.js
└── postcss.config.js
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Navigate to the project folder:**
```bash
cd tamil-nadu-kerala-travel
```

2. **Install dependencies:**
```bash
npm install
```

3. **Start the development server:**
```bash
npm start
```

4. **Open your browser:**
Navigate to `http://localhost:3000`

## 🗺️ Destinations Included

### Tamil Nadu
- **Ooty** - Queen of the Nilgiris
- **Kodaikanal** - Princess of Hill Stations
- **Madurai** - The Temple City
- **Thanjavur** - Cradle of Tamil Culture

### Kerala
- **Munnar** - Tea Garden Paradise
- **Alleppey** - Venice of the East
- **Wayanad** - Green Paradise
- **Kochi** - Queen of the Arabian Sea

## 🎨 Design Highlights

- **Gradient Accents** - Tamil Nadu uses warm orange/gold tones, Kerala uses cool green/teal tones
- **Glass Morphism** - Frosted glass cards with backdrop blur
- **Parallax Effects** - Mouse-following background elements
- **Smooth Transitions** - Page transitions and scroll animations
- **Responsive Grid** - Adaptive layouts for all screen sizes

## 📝 Customization

### Adding New Destinations
Edit `src/data/destinations.js` and add new destination objects to either `tamilNaduData` or `keralaData` arrays.

### Changing Colors
Edit `tailwind.config.js` to customize the color palette:
- `tamil-orange` - Tamil Nadu theme color
- `tamil-gold` - Accent gold color
- `kerala-green` - Kerala theme color
- `kerala-teal` - Kerala accent color

### Adding Images
Place new images in `public/images/` folder and reference them in the data files.

## 🌟 Key Components

| Component | Description |
|-----------|-------------|
| `Navbar` | Fixed navigation with scroll effects |
| `Hero` | Full-screen hero with parallax background |
| `Destinations` | Grid of destination cards with hover effects |
| `DestinationDetail` | Detailed view with tabs for each destination |
| `Experiences` | Unique experience cards grid |
| `Gallery` | Filterable image gallery with lightbox |
| `Footer` | Multi-column footer with contact info |
| `ScrollProgress` | Top progress bar indicator |

## 📱 Responsive Breakpoints

- **Mobile**: < 640px
- **Tablet**: 640px - 1024px
- **Desktop**: > 1024px

## 🎓 Learning Resources

This project demonstrates:
- React hooks (useState, useEffect, useRef)
- React Router for SPA navigation
- Tailwind CSS utility classes
- CSS animations and transitions
- Intersection Observer for scroll animations
- Responsive design patterns
- Component composition

## 🤝 Contributing

Feel free to fork this project and add your own destinations or features!

## 📄 License

This project is open source and available for personal and educational use.

---

**Made with ❤️ for South India** 🇮🇳 

                                               --> Developed By muthuraj.p001@gamail.com
