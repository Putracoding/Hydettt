import { motion, useScroll, useSpring } from "motion/react";
import { 
  Trophy, 
  Dribbble as Basketball, 
  Zap, 
  MapPin, 
  TrendingUp, 
  Mail, 
  Instagram, 
  Twitter as TwitterIcon,
  ChevronRight,
  Star,
  Target
} from "lucide-react";
import { useState, useRef } from "react";

// --- Components ---

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 mix-blend-difference px-6 py-4 flex justify-between items-center text-white">
      <div className="font-display text-2xl tracking-tighter font-black uppercase">HYDE EZRA</div>
      <div className="flex gap-8 text-sm font-medium tracking-widest uppercase opacity-70 hover:opacity-100 transition-opacity">
        <a href="#stats">Stats</a>
        <a href="#highlights">Highlights</a>
        <a href="#career">Career</a>
        <a href="#contact">Contact</a>
      </div>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden bg-black">
      <motion.div 
        initial={{ opacity: 0, scale: 1.1 }}
        animate={{ opacity: 0.6, scale: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="absolute inset-0"
      >
        <img 
          src="https://images.unsplash.com/photo-1546519638-68e109498ffc?q=80&w=2090&auto=format&fit=crop" 
          alt="Basketball action"
          className="w-full h-full object-cover grayscale"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black" />
      </motion.div>

      <div className="relative z-10 text-center px-4">
        <motion.div
           initial={{ y: 100, opacity: 0 }}
           animate={{ y: 0, opacity: 1 }}
           transition={{ delay: 0.5, duration: 0.8 }}
        >
          <span className="inline-block px-3 py-1 bg-orange-600 text-black text-[10px] font-black uppercase tracking-[0.3em] mb-4">
            D1 Prospect / Point Guard
          </span>
        </motion.div>
        
        <motion.h1 
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.8 }}
          className="text-[15vw] md:text-[18vw] leading-[0.8] font-black italic tracking-tighter uppercase text-white drop-shadow-2xl"
        >
          EZRA <br />
          <span className="text-orange-600 stroke-text">FORCE</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 1 }}
          className="mt-8 flex flex-col md:flex-row items-center justify-center gap-6"
        >
          <div className="flex items-center gap-2 text-white/50 uppercase tracking-widest text-xs font-bold">
            <MapPin size={14} className="text-orange-600" />
            <span>Jakarta, ID / West Coast Elite</span>
          </div>
          <div className="h-px w-12 bg-white/20 hidden md:block" />
          <div className="flex items-center gap-2 text-white/50 uppercase tracking-widest text-xs font-bold">
            <Basketball size={14} className="text-orange-600" />
            <span>Class of 2027</span>
          </div>
        </motion.div>
      </div>

      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/30 text-xs tracking-tighter uppercase font-bold"
      >
        Scroll to Explore
      </motion.div>
    </section>
  );
};

const Stats = () => {
  const stats = [
    { label: "Points / Game", value: "24.8", icon: <Target className="text-orange-600" /> },
    { label: "Assists / Game", value: "7.2", icon: <TrendingUp className="text-orange-600" /> },
    { label: "Steals / Game", value: "3.5", icon: <Zap className="text-orange-600" /> },
    { label: "FT Percentage", value: "88%", icon: <Star className="text-orange-600" /> },
  ];

  return (
    <section id="stats" className="py-24 bg-white px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div>
            <h2 className="text-6xl md:text-8xl font-black italic uppercase leading-none tracking-tighter">
              Performance <br /> Metrics
            </h2>
          </div>
          <p className="max-w-xs text-sm text-gray-500 font-medium">
            Domination on both ends of the floor. Hyde Ezra combines elite playmaking with a lethal scoring touch.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-px bg-gray-200 border border-gray-200">
          {stats.map((stat, i) => (
            <motion.div 
              key={i}
              whileHover={{ backgroundColor: "#000", color: "#fff" }}
              className="bg-white p-12 transition-colors cursor-default group"
            >
              <div className="mb-4">{stat.icon}</div>
              <div className="text-6xl font-black mb-2">{stat.value}</div>
              <div className="text-[10px] uppercase font-bold tracking-widest text-gray-400 group-hover:text-orange-600">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Highlights = () => {
  const images = [
    "https://images.unsplash.com/photo-1504450758481-7338eba7524a?q=80&w=2069&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1519861531473-9200262188bf?q=80&w=2071&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1500603720222-eb7a1f997356?q=80&w=2074&auto=format&fit=crop",
  ];

  return (
    <section id="highlights" className="bg-black py-24 text-white overflow-hidden">
      <div className="whitespace-nowrap flex text-[15vw] font-black italic tracking-tighter uppercase opacity-10 leading-none select-none mb-12">
        <motion.div 
          animate={{ x: [0, -2000] }}
          transition={{ repeat: Infinity, duration: 40, ease: "linear" }}
          className="flex whitespace-nowrap"
        >
          PURE SKILL • UNSTOPPABLE • ELITE VISION • CLUTCH • BORN TO PLAY • 
          PURE SKILL • UNSTOPPABLE • ELITE VISION • CLUTCH • BORN TO PLAY • 
        </motion.div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {images.map((img, i) => (
            <motion.div 
              key={i}
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="relative aspect-[9/16] bg-gray-900 group overflow-hidden"
            >
              <img 
                src={img} 
                alt={`Highlight ${i}`} 
                className="w-full h-full object-cover opacity-50 group-hover:opacity-80 group-hover:scale-105 transition-all duration-700 grayscale hover:grayscale-0"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 p-8 flex flex-col justify-end bg-gradient-to-t from-black via-transparent to-transparent">
                <div className="text-[10px] text-orange-600 font-black tracking-widest uppercase mb-2">Episode 0{i + 1}</div>
                <h3 className="text-2xl font-black italic uppercase leading-none mb-4">The Jakarta Invitational Highlights</h3>
                <motion.button 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center gap-2 text-xs uppercase font-black tracking-widest border-b border-white/30 pb-1 w-fit"
                >
                  Watch Reel <ChevronRight size={14} />
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Career = () => {
  const milestones = [
    { year: "2026", title: "National High School MVP", desc: "Led the team to back-to-back state championships with record scoring." },
    { year: "2025", title: "West Coast Elite Showcase", desc: "Top 5 performer in the All-Star game. Scouted by major D1 programs." },
    { year: "2024", title: "Rookie of the Year", desc: "First freshman in school history to lead the conference in assists." },
  ];

  return (
    <section id="career" className="py-24 bg-[#0a0a0a] text-white px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-20">
        <div className="md:w-1/3">
          <h2 className="text-6xl font-black italic uppercase leading-none tracking-tighter mb-8">
            The <br /> Journey
          </h2>
          <div className="p-8 bg-orange-600 text-black">
            <Trophy size={48} className="mb-4" />
            <div className="text-3xl font-black italic uppercase leading-none">Scout's Note</div>
            <p className="mt-4 text-sm font-bold leading-tight">
              "Hyde has that rare combination of elite physical tools and a cerebral understanding of the game. He doesn't just play basketball; he manipulates the court."
            </p>
          </div>
        </div>

        <div className="md:w-2/3 space-y-12">
          {milestones.map((m, i) => (
            <div key={i} className="group border-l-2 border-white/10 pl-12 relative py-4 hover:border-orange-600 transition-colors">
              <div className="absolute left-[-9px] top-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-white group-hover:bg-orange-600 transition-colors" />
              <div className="text-orange-600 font-black text-xs tracking-widest mb-2">{m.year}</div>
              <h3 className="text-4xl font-black italic uppercase mb-4">{m.title}</h3>
              <p className="max-w-lg text-white/50 text-sm leading-relaxed">{m.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer id="contact" className="bg-black text-white pt-24 pb-12 px-6 border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-20 mb-24">
          <div>
            <h2 className="text-6xl md:text-8xl font-black italic uppercase leading-none tracking-tighter mb-8 bg-gradient-to-r from-orange-600 to-white bg-clip-text text-transparent">
              LET'S <br /> WORK.
            </h2>
            <p className="text-white/40 max-w-sm mb-12">
              Available for collaborations, training clinics, and recruitment inquiries.
            </p>
            <div className="flex gap-6">
              <motion.a whileHover={{ y: -5 }} href="#" className="p-4 border border-white/10 rounded-full hover:bg-orange-600 hover:text-black transition-all">
                <Instagram size={24} />
              </motion.a>
              <motion.a whileHover={{ y: -5 }} href="#" className="p-4 border border-white/10 rounded-full hover:bg-orange-600 hover:text-black transition-all">
                <TwitterIcon size={24} />
              </motion.a>
              <motion.a whileHover={{ y: -5 }} href="#" className="p-4 border border-white/10 rounded-full hover:bg-orange-600 hover:text-black transition-all">
                <Mail size={24} />
              </motion.a>
            </div>
          </div>

          <div className="space-y-8">
            <div className="group border-b border-white/11 pb-4">
              <label className="text-[10px] uppercase font-bold text-white/30 tracking-widest group-focus-within:text-orange-600 transition-colors">Your Name</label>
              <input type="text" className="w-full bg-transparent border-none outline-none text-2xl font-black italic uppercase placeholder:text-white/10 py-2" placeholder="FULL NAME" />
            </div>
            <div className="group border-b border-white/11 pb-4">
              <label className="text-[10px] uppercase font-bold text-white/30 tracking-widest group-focus-within:text-orange-600 transition-colors">Enquiry Type</label>
              <select className="w-full bg-transparent border-none outline-none text-2xl font-black italic uppercase py-2 appearance-none">
                <option className="bg-black text-white">RECRUITMENT</option>
                <option className="bg-black text-white">SPONSORSHIP</option>
                <option className="bg-black text-white">COACHING</option>
                <option className="bg-black text-white">OTHER</option>
              </select>
            </div>
            <button className="w-full py-6 bg-orange-600 text-black font-black uppercase tracking-[0.2em] text-sm hover:bg-white transition-colors">
              Send Message
            </button>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 opacity-30 text-[10px] uppercase font-bold tracking-widest">
          <div>© 2026 HYDE EZRA. ALL RIGHTS RESERVED.</div>
          <div className="flex gap-8">
            <a href="#">Privacy</a>
            <a href="#">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="bg-black min-h-screen selection:bg-orange-600 selection:text-black overflow-x-hidden text-white">
      <motion.div 
        className="fixed top-0 left-0 right-0 h-1 bg-orange-600 z-[100] origin-left"
        style={{ scaleX }}
      />
      <Navbar />
      <Hero />
      <Stats />
      <Highlights />
      <Career />
      <Footer />
      
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Anton&family=Inter:wght@400;700;900&display=swap');
        
        .stroke-text {
          -webkit-text-stroke: 1px white;
          color: transparent;
        }
        
        .font-display {
          font-family: 'Anton', sans-serif;
        }
        
        body {
          font-family: 'Inter', sans-serif;
          background-color: black;
        }

        /* Hide scrollbar for Chrome, Safari and Opera */
        ::-webkit-scrollbar {
          display: none;
        }

        /* Hide scrollbar for IE, Edge and Firefox */
        html {
          -ms-overflow-style: none;  /* IE and Edge */
          scrollbar-width: none;  /* Firefox */
          scroll-behavior: smooth;
        }
      `}</style>
    </div>
  );
}
