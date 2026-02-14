import React, { useEffect, useState, useRef } from 'react';
import profileImg from './assets/image/profile.png';
import compotitorImg from './assets/image/compotitor.png';
import { 
  Mail, 
  Instagram, 
  Download, 
  ArrowRight, 
  Target, 
  Calendar, 
  Search, 
  Database,
  Layout,
  MessageSquare,
  MessageCircle,
  FileText,
  TrendingUp,
  MousePointer2,
  Terminal,
  Cpu,
  Globe,
  MapPin,
  Clock,
  ChevronDown
} from 'lucide-react';

// --- CUSTOM HOOKS & UTILS ---

// 1. Hook for Scroll Animations (Fade-in)
const useOnScreen = (ref, rootMargin = "0px") => {
  const [isIntersecting, setIntersecting] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setIntersecting(entry.isIntersecting),
      { rootMargin }
    );
    if (ref.current) observer.observe(ref.current);
    return () => { if (ref.current) observer.unobserve(ref.current); };
  }, [ref, rootMargin]);
  return isIntersecting;
};

// 2. Hook for Mouse Position (Custom Cursor)
const useMousePosition = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  useEffect(() => {
    const updateMousePosition = ev => setMousePosition({ x: ev.clientX, y: ev.clientY });
    window.addEventListener('mousemove', updateMousePosition);
    return () => window.removeEventListener('mousemove', updateMousePosition);
  }, []);
  return mousePosition;
};

// 3. Hook to detect Active Section (For the Moving Object)
const useActiveSection = (sectionIds) => {
  const [activeSection, setActiveSection] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const windowHeight = window.innerHeight;
      let currentIdx = 0;
      sectionIds.forEach((id, idx) => {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          // Jika elemen berada di tengah layar
          if (rect.top <= windowHeight * 0.5 && rect.bottom >= windowHeight * 0.5) {
            currentIdx = idx;
          }
        }
      });
      setActiveSection(currentIdx);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial check
    return () => window.removeEventListener('scroll', handleScroll);
  }, [sectionIds]);

  return activeSection;
};

// --- COMPONENTS ---

const FadeIn = ({ children, delay = 0, className = "" }) => {
  const ref = useRef();
  const onScreen = useOnScreen(ref, "-50px");
  return (
    <div
      ref={ref}
      className={`transition-all duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] transform ${onScreen ? "opacity-100 translate-y-0 blur-0" : "opacity-0 translate-y-12 blur-sm"} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

const SkillCard = ({ icon, title, desc, tags }) => {
  return (
    <div className="group relative bg-[#0f0f0f] border border-white/5 hover:border-red-600/50 p-8 rounded-3xl overflow-hidden transition-all duration-500 hover:-translate-y-2">
      <div className="absolute inset-0 bg-gradient-to-br from-red-600/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      <div className="relative z-10">
        <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center mb-6 text-white group-hover:bg-red-600 group-hover:text-white transition-all duration-300">
          {icon}
        </div>
        <h3 className="text-xl font-bold text-white mb-3">{title}</h3>
        <p className="text-sm text-neutral-400 mb-6 leading-relaxed">{desc}</p>
        <div className="flex flex-wrap gap-2">
          {tags.map(tag => (
            <span key={tag} className="text-[10px] uppercase font-bold tracking-wider px-3 py-1 bg-black border border-white/10 rounded-full text-neutral-500 group-hover:border-red-600/30 group-hover:text-red-500 transition-colors">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

// --- MAIN APP ---

const App = () => {
  const [time, setTime] = useState(new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }));
  const mousePos = useMousePosition();
  const [cursorVariant, setCursorVariant] = useState("default");

  // Track sections for the "Companion Object"
  const sectionIds = ['hero', 'skills', 'hids', 'work', 'footer'];
  const activeSection = useActiveSection(sectionIds);

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Project Data (Updated with PDF Data)
  const projects = [
   { 
  title: "Market & Audience Research (US Real Estate)", 
  cat: "Lead Research", 
  img: compotitorImg, 
  desc: "Analyzed buyer behavior, competitor positioning, and content gaps to identify lead capture opportunities." 
},

{ 
  title: "Lead Magnet Strategy Development", 
  cat: "Lead Strategy", 
  img: "FileText", 
  desc: "Developed buyer guide concept and structured value-driven content to attract and convert cold audience." 
},

{ 
  title: "Landing Page Conversion Planning", 
  cat: "Funnel Strategy", 
  img: "Globe", 
  desc: "Designed lead capture flow including section structure, persuasive messaging, and CTA placement." 
},

{ 
  title: "Instagram Lead Flow Mapping", 
  cat: "Funnel Planning", 
  img: "Database", 
  desc: "Planned content-to-DM-to-form flow to guide prospects from engagement to lead submission." 
},

{ 
  title: "Instagram Outreach & Qualification", 
  cat: "Lead Outreach", 
  img: "MessageCircle", 
  desc: "Executed engagement-based outreach strategy and initiated direct conversations for lead qualification." 
},

{ 
  title: "SEO & Visibility Optimization", 
  cat: "Lead Attraction", 
  img: "TrendingUp", 
  desc: "Researched high-intent keywords and structured content direction to improve organic lead visibility." 
},

{ 
  title: "Lead Management & Workflow Support", 
  cat: "Lead Operations", 
  img: "Calendar", 
  desc: "Organized task flow, scheduling, and documentation to support consistent lead generation activities." 
}

  ];

  // Companion Object Configuration per section
  const companionStyles = [
    { top: '25%', left: '85%', scale: 1, rotate: '0deg', opacity: 0.8 },      // 0: Hero (Top Right)
    { top: '60%', left: '10%', scale: 0.6, rotate: '90deg', opacity: 0.5 },     // 1: Skills (Mid Left)
    { top: '50%', left: '50%', scale: 2.5, rotate: '180deg', opacity: 0.1 },    // 2: HIDS (Center, Huge as Background)
    { top: '20%', left: '20%', scale: 0.8, rotate: '270deg', opacity: 0.6 },    // 3: Work (Top Left)
    { top: '80%', left: '80%', scale: 1.2, rotate: '360deg', opacity: 0.4 }     // 4: Footer (Bottom Right)
  ];

  return (
    <div 
      className="min-h-screen bg-[#050505] text-white font-sans selection:bg-red-600 selection:text-white overflow-x-hidden cursor-none"
      onMouseEnter={() => setCursorVariant("default")}
    >
      
      {/* --- CUSTOM CURSOR --- */}
      <div 
        className="fixed top-0 left-0 w-8 h-8 bg-white rounded-full mix-blend-difference pointer-events-none z-[9999] transition-transform duration-100 ease-out flex items-center justify-center hidden md:flex"
        style={{ transform: `translate(${mousePos.x - 16}px, ${mousePos.y - 16}px) scale(${cursorVariant === "hover" ? 2.5 : 1})` }}
      >
        {cursorVariant === "hover" && <div className="w-2 h-2 bg-black rounded-full" />}
      </div>

      {/* --- THE COMPANION OBJECT (MOVING ANIMATION) --- */}
      <div 
        className="fixed pointer-events-none z-0 transition-all duration-[1500ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
        style={{
          top: companionStyles[activeSection]?.top || '50%',
          left: companionStyles[activeSection]?.left || '50%',
          transform: `translate(-50%, -50%) scale(${companionStyles[activeSection]?.scale || 1}) rotate(${companionStyles[activeSection]?.rotate || '0deg'})`,
          opacity: companionStyles[activeSection]?.opacity || 0
        }}
      >
        <div className="relative w-[400px] h-[400px] flex items-center justify-center">
          {/* Outer Ring */}
          <div className="absolute inset-0 border-[2px] border-red-600/30 rounded-full animate-[spin_10s_linear_infinite]"></div>
          {/* Inner Dashed Ring */}
          <div className="absolute inset-8 border-[2px] border-red-600/20 border-dashed rounded-full animate-[spin_15s_linear_infinite_reverse]"></div>
          {/* Core Glow */}
          <div className="absolute inset-20 bg-gradient-to-tr from-red-600/20 to-transparent blur-3xl rounded-full"></div>
        </div>
      </div>

      {/* --- NOISE & GRID BACKGROUND --- */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.03] z-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')]"></div>
      <div className="fixed inset-0 pointer-events-none z-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>

      {/* --- FLOATING COMMAND BAR (NAV) --- */}
      <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2 p-2 bg-white/5 backdrop-blur-xl border border-white/10 rounded-full shadow-2xl hover:scale-105 transition-transform duration-300">
        {[
          { icon: <Globe size={18}/>, label: "Home", href: "#hero" },
          { icon: <Target size={18}/>, label: "Skills", href: "#skills" },
          { icon: <Cpu size={18}/>, label: "Work", href: "#work" },
          { icon: <Mail size={18}/>, label: "Contact", href: "mailto:hafitzva@gmail.com" },
        ].map((item, i) => (
          <a 
            key={i} 
            href={item.href}
            className="p-3 rounded-full hover:bg-white hover:text-black transition-all group relative"
            onMouseEnter={() => setCursorVariant("hover")}
            onMouseLeave={() => setCursorVariant("default")}
          >
            {item.icon}
            <span className="absolute -top-10 left-1/2 -translate-x-1/2 bg-white text-black text-[10px] font-bold px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
              {item.label}
            </span>
          </a>
        ))}
        <div className="w-[1px] h-6 bg-white/20 mx-2"></div>
        <a 
          href="mailto:hafitzva@gmail.com" 
          className="bg-red-600 text-white px-5 py-3 rounded-full text-xs font-bold uppercase tracking-wider hover:bg-red-500 transition-colors"
          onMouseEnter={() => setCursorVariant("hover")}
          onMouseLeave={() => setCursorVariant("default")}
        >
          Hire Me
        </a>
      </div>

      {/* --- STATUS BAR (TOP) --- */}
      <div className="fixed top-0 w-full z-40 px-6 py-4 flex justify-between items-center text-[10px] font-mono tracking-widest text-neutral-500 mix-blend-difference">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-red-600 rounded-full animate-pulse"></div>
          <span>SYSTEM ONLINE</span>
        </div>
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <MapPin size={12} /> JAKARTA, ID
          </div>
          <div className="flex items-center gap-2">
            <Clock size={12} /> {time}
          </div>
        </div>
      </div>

      {/* --- HERO SECTION --- */}
      <section id="hero" className="min-h-screen flex flex-col justify-center px-6 relative pt-20">
        <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-2 gap-16 items-center">
          
          <div className="order-2 lg:order-1 relative z-10">
            <FadeIn>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-red-600/30 bg-red-600/10 text-red-500 text-[10px] font-bold uppercase tracking-[0.2em] mb-6">
                <Terminal size={12} />
                <span>Virtual Assistent</span>
              </div>
            </FadeIn>
            
            <FadeIn delay={100}>
              <h1 
                className="text-6xl md:text-9xl font-black leading-[0.85] tracking-tighter uppercase mb-8"
                onMouseEnter={() => setCursorVariant("hover")}
                onMouseLeave={() => setCursorVariant("default")}
              >
                Lead <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-red-400 italic pr-4">Smarter.</span> <br/>
                Grow <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-neutral-500 italic">Faster.</span>
              </h1>
            </FadeIn>

            <FadeIn delay={200}>
              <p className="text-lg text-neutral-400 max-w-md leading-relaxed mb-6 border-l-2 border-red-600 pl-6">
                With a background in <strong className="text-white">Computer Science & UI/UX</strong>, I help Real Estate Agents build structured systems to turn Instagram traffic into qualified appointments.
              </p>
            </FadeIn>

            <FadeIn delay={300}>
               <div className="flex gap-6 items-center mt-10">
                 <div className="w-12 h-12 rounded-full border-2 border-[#030303] bg-neutral-800 flex items-center justify-center text-xs font-bold text-white shadow-lg overflow-hidden">
                    <img src={profileImg} alt="Profile" className="w-full h-full object-cover grayscale" />
                 </div>
                 <div>
                    <p className="text-white font-bold text-lg leading-tight">Hafiz NR</p>
                    <p className="text-neutral-500 text-xs uppercase tracking-wider">Lead Gen Specialist</p>
                 </div>
               </div>
            </FadeIn>
          </div>

          {/* 3D CARD HERO IMAGE */}
          <div className="order-1 lg:order-2 relative perspective-1000 group">
             <FadeIn delay={200} className="relative z-10">
                <div className="w-full max-w-sm mx-auto aspect-[3/4] bg-[#111] border border-white/10 rounded-[2rem] p-3 shadow-2xl transform transition-transform duration-700 group-hover:rotate-y-6 group-hover:rotate-x-6">
                   <div className="relative w-full h-full rounded-[1.5rem] overflow-hidden">
                      <img 
                        src={profileImg} 
                        alt="Hafiz NR" 
                        className="w-full h-full object-cover grayscale contrast-125 group-hover:grayscale-0 transition-all duration-700 scale-110 group-hover:scale-100"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80"></div>
                      
                      {/* Floating UI Elements on Image */}
                      <div className="absolute top-6 right-6 w-16 h-16 bg-red-600 rounded-full flex items-center justify-center animate-[spin_8s_linear_infinite]">
                         <div className="w-14 h-14 bg-black rounded-full flex items-center justify-center">
                            <ArrowRight className="text-white -rotate-45" />
                         </div>
                      </div>

                      <div className="absolute bottom-6 left-6 right-6">
                         <div className="bg-white/10 backdrop-blur-md border border-white/10 p-4 rounded-2xl">
                            <div className="flex justify-between items-end">
                               <div>
                                  <p className="text-[10px] uppercase font-bold text-red-400 mb-1">Status</p>
                                  <p className="text-sm font-bold text-white">Ready to help</p>
                               </div>
                               <div className="text-2xl font-black italic text-white">100%</div>
                            </div>
                         </div>
                      </div>
                   </div>
                </div>
             </FadeIn>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-6 flex items-center gap-4 animate-bounce">
           <div className="w-[1px] h-12 bg-gradient-to-b from-red-600 to-transparent"></div>
           <span className="text-[10px] font-bold uppercase tracking-widest writing-vertical-rl text-neutral-500">Scroll</span>
        </div>
      </section>

      {/* --- SERVICES GRID (THE ARSENAL) --- */}
      <section id="skills" className="py-32 px-6 relative">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20">
            <FadeIn>
               <h2 className="text-5xl md:text-8xl font-black uppercase italic tracking-tighter">
                  The <span className="text-red-600">Arsenal</span>
               </h2>
            </FadeIn>
            <FadeIn delay={100}>
               <p className="text-sm text-neutral-400 max-w-xs text-right hidden md:block border-r-2 border-red-600 pr-4">
                Skill=Grow.
               </p>
            </FadeIn>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
             <FadeIn delay={0}>
                <SkillCard 
                  icon={<Target size={24}/>}
                  title="Lead Generation"
                  desc="End-to-end Instagram Funnel Optimization. From Audit to DM Closing."
                  tags={['Funnel', 'Audit', 'Outreach']}
                />
             </FadeIn>
             <FadeIn delay={100}>
                <SkillCard 
                  icon={<Search size={24}/>}
                  title="Market Intelligence"
                  desc="Analyze USA buyer behavior, target demographics, and competitor gaps."
                  tags={['SWOT', 'Persona', 'Trends']}
                />
             </FadeIn>
             <FadeIn delay={200}>
                <SkillCard 
                  icon={<Database size={24}/>}
                  title="System Admin"
                  desc="Ex-Vice Head of Internal Org. Expert in workflow structuring & efficiency."
                  tags={['CRM', 'AI Tools', 'G-Suite']}
                />
             </FadeIn>
          </div>
        </div>
      </section>

      {/* --- HIDS FRAMEWORK --- */}
      <section id="hids" className="py-32 bg-[#0a0a0a] border-y border-white/5 relative overflow-hidden">
         {/* Background Text Texture */}
         <div className="absolute top-0 left-0 text-[200px] font-black text-white/[0.02] leading-none select-none pointer-events-none">
            HIDS
         </div>

         <div className="max-w-7xl mx-auto px-6 relative z-10">
            <FadeIn>
               <div className="text-center mb-16">
                  <span className="text-red-600 font-bold tracking-widest uppercase text-xs">Proprietary Framework</span>
                  <h2 className="text-4xl md:text-7xl font-black uppercase italic mt-2">The <span className="text-white border-b-4 border-red-600">HIDS</span> Method</h2>
               </div>
            </FadeIn>

            <div className="grid md:grid-cols-4 gap-4">
               {[
                 { l: "H", t: "Hourly", d: "Time-blocked focused execution." },
                 { l: "I", t: "Impact", d: "Focus on revenue-generating tasks." },
                 { l: "D", t: "Deliverable", d: "Tangible assets delivered daily." },
                 { l: "S", t: "System", d: "Repeatable workflows for scale." }
               ].map((item, i) => (
                  <FadeIn key={i} delay={i * 100} className="h-full">
                     <div 
                        className="group h-full bg-[#111] p-8 border border-white/5 hover:bg-red-600 hover:scale-105 transition-all duration-300 flex flex-col justify-between"
                        onMouseEnter={() => setCursorVariant("hover")}
                        onMouseLeave={() => setCursorVariant("default")}
                     >
                        <div className="text-6xl font-black text-white/10 group-hover:text-black/20 transition-colors mb-4">{item.l}</div>
                        <div>
                           <h3 className="text-2xl font-bold text-white mb-2">{item.t}</h3>
                           <p className="text-sm text-neutral-500 group-hover:text-white/90 transition-colors">{item.d}</p>
                        </div>
                     </div>
                  </FadeIn>
               ))}
            </div>
         </div>
      </section>

      {/* --- PROOF OF WORK (HORIZONTAL SCROLL) --- */}
      <section id="work" className="py-32 px-6 relative">
         <div className="max-w-7xl mx-auto relative z-10">
            <div className="flex justify-between items-end mb-16">
               <FadeIn>
                  <h2 className="text-5xl md:text-7xl font-black uppercase italic tracking-tighter">Proof of <span className="text-red-600">Work</span></h2>
               </FadeIn>
               <div className="flex gap-2">
                  <div className="w-12 h-1 bg-red-600"></div>
                  <div className="w-4 h-1 bg-neutral-800"></div>
               </div>
            </div>

            <div className="overflow-x-auto pb-10 scrollbar-hide">
               <div className="flex gap-8 w-max">
                  {projects.map((proj, i) => (
                     <div 
                        key={i} 
                        className="w-[400px] group relative bg-[#0f0f0f] rounded-2xl overflow-hidden border border-white/5 hover:border-red-600/50 transition-all duration-500"
                        onMouseEnter={() => setCursorVariant("hover")}
                        onMouseLeave={() => setCursorVariant("default")}
                     >
                        <div className="h-[200px] bg-[#151515] flex items-center justify-center border-b border-white/5 relative overflow-hidden group">
                           {/* Noise Texture */}
                           <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 z-10 pointer-events-none"></div>
                           
                           {/* LOGIC: Is it an Icon Name or an Image? */}
                           {["Layout", "Search", "Calendar", "Database", "FileText", "Globe", "MessageCircle", "TrendingUp"].includes(proj.img) ? (
                               /* CASE 1: ICON (Original Circular Design) */
                               <div className="w-20 h-20 bg-black rounded-full border border-white/10 flex items-center justify-center group-hover:scale-110 transition-transform duration-500 z-20 relative">
                                  {proj.img === "Layout" && <Layout size={32} className="text-white"/>}
                                  {proj.img === "Search" && <Search size={32} className="text-white"/>}
                                  {proj.img === "Calendar" && <Calendar size={32} className="text-white"/>}
                                  {proj.img === "Database" && <Database size={32} className="text-white"/>}
                                  {proj.img === "FileText" && <FileText size={32} className="text-white"/>}
                                  {proj.img === "Globe" && <Globe size={32} className="text-white"/>}
                                  {proj.img === "MessageCircle" && <MessageCircle size={32} className="text-white"/>}
                                  {proj.img === "TrendingUp" && <TrendingUp size={32} className="text-white"/>}
                               </div>
                           ) : (
                               /* CASE 2: PHOTO IMAGE (Full Background Cover) */
                               <div className="absolute inset-0 z-0">
                                   <div className="absolute inset-0 bg-black/40 z-10 group-hover:bg-transparent transition-colors duration-500"></div>
                                   <img 
                                      src={proj.img} 
                                      alt={proj.title} 
                                      className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700" 
                                   />
                               </div>
                           )}

                           {/* Hover Effect Overlay */}
                           <div className="absolute inset-0 bg-red-600/20 translate-y-full group-hover:translate-y-0 transition-transform duration-500 z-30 pointer-events-none"></div>
                        </div>
                        <div className="p-8">
                           <div className="flex justify-between items-center mb-4">
                              <span className="text-[10px] font-bold uppercase tracking-widest text-red-500 bg-red-900/10 px-2 py-1 rounded">{proj.cat}</span>
                              <ArrowRight size={16} className="text-neutral-600 -rotate-45 group-hover:rotate-0 group-hover:text-red-500 transition-all duration-300"/>
                           </div>
                           <h3 className="text-2xl font-bold text-white mb-2">{proj.title}</h3>
                           <p className="text-sm text-neutral-400">{proj.desc}</p>
                        </div>
                     </div>
                  ))}
               </div>
            </div>
         </div>
      </section>

      {/* --- FOOTER (CYBER STYLE) --- */}
      <footer id="footer" className="relative py-24 px-6 bg-black border-t border-white/10 overflow-hidden">
         <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 relative z-10">
            <div>
               <FadeIn>
                  <h2 className="text-6xl md:text-9xl font-black uppercase italic tracking-tighter leading-[0.8] mb-8">
                     Ready <br/> To <span className="text-red-600">Scale?</span>
                  </h2>
               </FadeIn>
               <div className="flex flex-col gap-4">
                  <a href="mailto:hafitzva@gmail.com" className="text-xl text-neutral-400 hover:text-white transition-colors flex items-center gap-2">
                     <Mail size={20} className="text-red-600"/> hafitzva@gmail.com
                  </a>
                  <a href="https://instagram.com/rizki.hafizdz" className="text-xl text-neutral-400 hover:text-white transition-colors flex items-center gap-2">
                     <Instagram size={20} className="text-red-600"/> @rizki.hafizdz
                  </a>
               </div>
            </div>

            <div className="flex flex-col justify-end items-end text-right">
               <div className="w-full max-w-sm bg-[#111] p-8 rounded-2xl border border-white/5">
                  <p className="text-sm text-neutral-400 mb-6">
                     "I work best with professionals who value structure, clarity, and measurable results. Let's build your lead machine."
                  </p>
                  <a 
                    href="mailto:hafitzva@gmail.com"
                    className="block w-full bg-white text-black text-center py-4 rounded-xl font-bold uppercase tracking-widest hover:bg-red-600 hover:text-white transition-all"
                    onMouseEnter={() => setCursorVariant("hover")}
                    onMouseLeave={() => setCursorVariant("default")}
                  >
                     Start Project
                  </a>
               </div>
            </div>
         </div>

         <div className="absolute bottom-0 left-0 w-full p-6 border-t border-white/5 flex justify-between text-[10px] font-mono text-neutral-600 uppercase">
            <span>© 2026 Hafiz NR // Virtual Assistant</span>
            <span>Jakarta, Indonesia</span>
         </div>
      </footer>

      <style dangerouslySetInnerHTML={{ __html: `
        .scrollbar-hide::-webkit-scrollbar { display: none; }
        .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
        .perspective-1000 { perspective: 1000px; }
        .rotate-y-6 { transform: rotateY(6deg); }
        .rotate-x-6 { transform: rotateX(6deg); }
        .writing-vertical-rl { writing-mode: vertical-rl; }
      `}} />
    </div>
  );
};

export default App;
