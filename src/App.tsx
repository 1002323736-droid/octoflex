import { motion, useScroll, useTransform } from "motion/react";
import React, { useRef, useState, useEffect, ReactNode } from "react";
import { 
  Waves, 
  Cpu, 
  Fingerprint, 
  Lightbulb, 
  Users, 
  Search, 
  Workflow, 
  Zap,
  ChevronDown,
  Play,
  RotateCcw,
  Volume2,
  VolumeX
} from "lucide-react";

// --- Assets ---
const HERO_IMAGE = "/src/assets/images/cinematic_octopus_hero_1778983809063.png";
const TECH_IMAGE = "/src/assets/images/octoflex_robotic_arm_tech_1778983829963.png";
const RESCUE_IMAGE = "/src/assets/images/octoflex_rescue_mission_1778983849246.png";

// --- Components ---

const Scene = ({ children, className = "", style = {} }: { children: ReactNode; className?: string; style?: React.CSSProperties }) => (
  <section className={`min-height-screen relative overflow-hidden flex items-center justify-center snap-start ${className}`} style={style}>
    {children}
  </section>
);

const FloatingParticles = () => (
  <div className="absolute inset-0 pointer-events-none overflow-hidden">
    {[...Array(20)].map((_, i) => (
      <motion.div
        key={i}
        className="absolute w-1 h-1 bg-blue-400/30 rounded-full"
        initial={{ 
          x: Math.random() * 100 + "%", 
          y: Math.random() * 100 + "%",
          opacity: Math.random() 
        }}
        animate={{
          y: [null, "-20%", "120%"],
          opacity: [0, 0.5, 0],
          scale: [0.5, 1.5, 0.5]
        }}
        transition={{
          duration: 10 + Math.random() * 20,
          repeat: Infinity,
          ease: "linear",
          delay: Math.random() * 10
        }}
      />
    ))}
  </div>
);

export default function App() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const [isAutoPlaying, setIsAutoPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    let interval: any;
    if (isAutoPlaying) {
      interval = setInterval(() => {
        window.scrollBy({ top: 5, behavior: 'smooth' });
      }, 50);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isAutoPlaying]);

  return (
    <div 
      ref={containerRef} 
      className="bg-[#050616] text-slate-100 selection:bg-purple-500/30 font-sans snap-y snap-mandatory bg-fixed overflow-x-hidden"
      dir="rtl"
    >
      {/* --- Global Controls --- */}
      <div className="fixed top-6 left-6 z-50 flex gap-3">
        <audio 
          ref={audioRef} 
          src="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3" 
          loop 
          muted={isMuted}
        />
        
        <motion.button 
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => {
            setIsAutoPlaying(!isAutoPlaying);
            if (!isAutoPlaying && audioRef.current) {
              audioRef.current.play().catch(() => {
                // Ignore silent errors to avoid circular structure logs
              });
            } else if (isAutoPlaying && audioRef.current) {
              audioRef.current.pause();
            }
          }}
          className={`px-6 py-3 rounded-full font-bold flex items-center gap-2 backdrop-blur-md transition-all shadow-2xl ${isAutoPlaying ? 'bg-purple-600 text-white border-purple-400' : 'bg-white/10 text-white border border-white/20'}`}
        >
          {isAutoPlaying ? "עצור הקרנה" : "הפעל סרטון"}
          <Play fill={isAutoPlaying ? "white" : "none"} size={18} />
        </motion.button>

        <motion.button 
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setIsMuted(!isMuted)}
          className="p-3 bg-white/5 border border-white/10 rounded-full text-white backdrop-blur-md"
        >
          {isMuted ? <VolumeX size={20} /> : <Volume2 className="text-blue-400" size={20} />}
        </motion.button>
        
        <motion.button 
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="p-3 bg-white/5 border border-white/10 rounded-full text-white backdrop-blur-md"
          title="חזור להתחלה"
        >
          <RotateCcw size={20} />
        </motion.button>
      </div>

      {/* --- Intro Scene --- */}
      <Scene className="h-screen border-b border-indigo-900/50">
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 2 }}
          className="absolute inset-0"
        >
          <img 
            src={HERO_IMAGE} 
            alt="Octopus" 
            className="w-full h-full object-cover opacity-40 scale-105 blur-sm"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#050616]/20 via-[#050616]/60 to-[#050616]" />
        </motion.div>

        <div className="relative z-10 text-center px-4 max-w-4xl">
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
          >
            <div className="inline-flex items-center gap-3 mb-6 bg-white/5 border border-white/10 px-4 py-2 rounded-full backdrop-blur-sm">
               <span className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" />
               <span className="text-[10px] font-mono tracking-[0.3em] uppercase text-blue-400">BIOMIMICRY CASE STUDY #0012</span>
            </div>
            <h1 className="text-8xl md:text-[10rem] font-black tracking-tighter uppercase mb-2 bg-gradient-to-l from-blue-400 to-purple-400 bg-clip-text text-transparent shadow-[0_0_50px_rgba(59,130,246,0.1)]">
              OctoFlex
            </h1>
            <p className="text-xs md:text-sm font-mono text-blue-300 tracking-[0.5em] mb-12 uppercase">
              זרוע רובוטית חכמה בהשראת הטבע
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5, duration: 1 }}
            className="flex flex-col items-center gap-4 mt-8"
          >
            <p className="text-xl font-bold text-slate-200 border-x border-indigo-500/30 px-10">
              היי דרוז – מדעני המחר בהשראת הטבע
            </p>
            <p className="text-sm opacity-50 font-mono tracking-widest text-slate-400 italic">
              AI-POWERED ROBOTICS COMPETITION
            </p>
          </motion.div>
        </div>

        <FloatingParticles />
        
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 opacity-30"
        >
          <ChevronDown size={32} />
        </motion.div>
      </Scene>

      {/* --- The Problem --- */}
      <Scene className="min-h-screen py-24 px-6 relative">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(59,130,246,0.05),transparent)]" />
        <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            whileInView={{ x: [80, 0], opacity: [0, 1] }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h2 className="text-sm font-bold text-blue-400 mb-4 flex items-center gap-2">
              <span className="w-1.5 h-6 bg-blue-500 rounded-full"></span>
              האתגר והצורך
            </h2>
            <div className="space-y-8 text-xl leading-relaxed text-slate-300">
              <p className="text-slate-100 font-light">
                בחיי היום־יום, אנו נתקלים לא פעם בקושי להגיע למקומות צרים, עמוקים או נסתרים. 
              </p>
              <ul className="space-y-6">
                {[
                  "חפצים שנופלים מאחורי רהיטים כבדים",
                  "תיקון תקלות בתוך מכונות ומכשירים מורכבים",
                  "ניקוי אזורים מוגבלים בגישה",
                  "מצבי חילוץ והצלה שבהם כל רגע קובע"
                ].map((item, i) => (
                  <motion.li 
                    key={i}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.15 }}
                    className="flex items-center gap-4 bg-white/5 p-4 rounded-xl border border-white/5 hover:border-blue-500/30 transition-colors"
                  >
                    <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center">
                       <Zap size={18} className="text-blue-400" />
                    </div>
                    {item}
                  </motion.li>
                ))}
              </ul>
              <p className="mt-8 text-lg font-medium text-blue-200/80 border-r-2 border-blue-500 pr-6">
                היד האנושית מוגבלת, והכלים הרגילים קשיחים מדי. היינו זקוקים לפתרון גמיש, מדויק וחכם.
              </p>
            </div>
          </motion.div>
          <div className="relative group">
             <motion.div 
                whileInView={{ scale: [0.95, 1], opacity: [0, 1] }}
                className="rounded-[2.5rem] overflow-hidden border border-white/10 shadow-2xl shadow-indigo-950"
             >
                <img src={RESCUE_IMAGE} alt="Problem" className="w-full h-[600px] object-cover group-hover:scale-110 transition-transform duration-1000" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050616] via-transparent to-transparent opacity-60" />
             </motion.div>
             <div className="absolute -bottom-6 -right-6 bg-gradient-to-tr from-purple-600 to-blue-500 p-8 rounded-2xl shadow-2xl shadow-purple-500/20">
                <Search size={40} className="text-white" />
             </div>
          </div>
        </div>
      </Scene>

      {/* --- Inspiration --- */}
      <Scene className="min-h-screen py-24 bg-[#0a0a20] relative">
        <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-[#050616] to-transparent" />
        <div className="max-w-5xl text-center px-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="inline-block p-6 rounded-3xl bg-blue-500/10 mb-12 border border-blue-400/20 shadow-[0_0_30px_rgba(59,130,246,0.1)]"
          >
            <Waves size={56} className="text-blue-400" />
          </motion.div>
          <h2 className="text-5xl font-black mb-16 tracking-tight">השראה מן הטבע: התמנון</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-right">
             {[
               { title: "גוף רך וגמיש", desc: "התמנון נעדר שלד קשיח, מה שמאפשר לו להידחק לפתחים הקטנים ביותר." },
               { title: "זרועות רב-תפקודיות", desc: "מבנה שרירי גמיש (הידרוסטטי) המאפשר תנועה חופשית לכל כיוון." },
               { title: "אחיזה חכמה", desc: "שימוש במציצנים להצמדות ואחיזה מדויקת בחפצים שונים." },
               { title: "הנדסה טבעית", desc: "המעבר מתנועה גלית לתנועה ממוקדת מלמד על יעילות מקסימלית." }
             ].map((item, i) => (
               <motion.div 
                 key={i}
                 whileInView={{ y: [30, 0], opacity: [0, 1] }}
                 transition={{ delay: i * 0.1, ease: [0.23, 1, 0.32, 1] }}
                 className="p-10 rounded-3xl bg-white/[0.03] border border-white/5 hover:bg-white/[0.07] hover:border-blue-500/20 transition-all group"
               >
                 <h3 className="text-2xl font-bold text-blue-400 mb-4 group-hover:text-blue-300 transition-colors">{item.title}</h3>
                 <p className="text-slate-400 leading-relaxed">{item.desc}</p>
               </motion.div>
             ))}
          </div>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="mt-20 p-8 border-y border-white/5 inline-block"
          >
            <p className="text-3xl font-serif italic text-blue-200">
              "הטבע הוא המהנדס הגדול בעולם"
            </p>
          </motion.div>
        </div>
      </Scene>

      {/* --- Process --- */}
      <Scene className="min-h-screen py-24 px-6 bg-[#050616] border-y border-indigo-900/40">
        <div className="max-w-6xl w-full">
          <div className="text-center mb-20">
             <h2 className="text-5xl font-black mb-4">תהליך הביומימיקרי</h2>
             <p className="text-blue-400 font-mono text-sm tracking-[0.3em] uppercase">Engineering Workflow & AI Integration</p>
          </div>
          <div className="relative">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-7 gap-4">
              {[
                { n: "01", t: "השראה", i: <Waves size={20} />, d: "חקר הטבע" },
                { n: "02", t: "תכנון", i: <Workflow size={20} />, n2: "מודלים" },
                { n: "03", t: "הדפסה", i: <RotateCcw size={20} />, d: "3D Print" },
                { n: "04", t: "בקרה", i: <Cpu size={20} />, d: "מערכות" },
                { n: "05", t: "הרכבה", i: <Zap size={20} />, d: "בנייה" },
                { n: "06", t: "בדיקה", i: <Search size={20} />, d: "שיפור" },
                { n: "07", t: "פתרון", i: <Lightbulb size={20} />, d: "הצלחה" }
              ].map((step, i) => (
                <motion.div 
                  key={i}
                  whileInView={{ y: [20, 0], opacity: [0, 1] }}
                  transition={{ delay: i * 0.08 }}
                  className="relative z-10 flex flex-col items-center text-center p-8 rounded-3xl bg-[#0a0a20] border border-white/5 group hover:border-purple-500/40 hover:shadow-[0_0_20px_rgba(168,85,247,0.1)] transition-all"
                >
                  <div className="mb-6 p-4 rounded-full bg-white/5 text-purple-400 group-hover:scale-110 group-hover:text-purple-300 transition-all">{step.i}</div>
                  <div className="text-[10px] font-mono text-slate-500 mb-2">{step.n}</div>
                  <h4 className="font-bold text-slate-100 mb-1">{step.t}</h4>
                  <p className="text-xs text-slate-500">{step.d || step.n2}</p>
                </motion.div>
              ))}
            </div>
          </div>
          
          <div className="mt-24 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center bg-white/[0.02] p-12 rounded-[3.5rem] border border-white/5">
            <motion.div 
               whileInView={{ x: [-40, 0], opacity: [0, 1] }}
               className="rounded-3xl overflow-hidden border border-white/10 shadow-2xl h-[400px]"
            >
              <img src={TECH_IMAGE} alt="Process" className="w-full h-full object-cover" />
            </motion.div>
            <div className="space-y-8">
              <h3 className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-l from-blue-400 to-purple-400 italic">החדשנות שמאחורי OctoFlex</h3>
              <p className="text-xl text-slate-400 font-light leading-relaxed">
                שילבנו בין <span className="text-blue-300 font-medium">רובוטיקה רכה</span> (Soft Robotics) לבין רכיבים טכנולוגיים מתקדמים כדי לדמות את תנועת הטבע. 
                מבנה הצינור הגמיש שלנו מאפשר עיקוף מכשולים, בעוד מערכת מנועי הסרוו וחוטי הניילון שולטים בכיפוף בדיוק מילימטרי.
              </p>
            </div>
          </div>
        </div>
      </Scene>

      {/* --- Technology & AI --- */}
      <Scene className="min-h-screen py-24 bg-gradient-to-b from-[#050616] to-[#0f0a28] relative">
        <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-blue-500/40 to-transparent" />
        <div className="max-w-6xl w-full px-6">
          <div className="text-center mb-20">
             <h2 className="text-5xl font-black mb-4">טכנולוגיית STEM</h2>
             <p className="text-purple-400 font-mono text-xs tracking-widest uppercase italic">Advanced Hardware & AI Optimization</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: <Cpu />, title: "חומרה ובקרה", desc: "שימוש ב-Micro:bit, מנועי סרוו וחיישני לחץ לזיהוי מגע ואחיזה עדינה במקומות נסתרים.", color: "blue" },
              { icon: <Zap />, title: "בינה מלאכותית", desc: "שילוב כלי AI בתהליך המחקר, ניתוח נתוני תנועת התמנון ואופטימיזציה של תכנון הדגם להפחתת חיכוך.", color: "purple" },
              { icon: <Workflow />, title: "קידוד ותכנות", desc: "פיתוח אלגוריתמים הממירים פקודות משתמש לתנועות זרימות ומורכבות בזרוע הרובוטית.", color: "pink" }
            ].map((card, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -15, scale: 1.02 }} 
                className="p-12 rounded-[2.5rem] bg-indigo-950/20 border border-indigo-500/20 backdrop-blur-xl group hover:border-blue-400/30 transition-all flex flex-col h-full"
              >
                 <div className={`mb-8 p-4 rounded-2xl bg-${card.color}-500/10 text-${card.color}-400 inline-block w-fit`}>
                   {card.icon}
                 </div>
                 <h3 className="text-2xl font-bold mb-6 text-slate-100">{card.title}</h3>
                 <p className="text-slate-400 leading-relaxed font-light">{card.desc}</p>
                 <div className="mt-auto pt-10 flex gap-2">
                    <div className="h-1 flex-grow bg-white/5 rounded-full overflow-hidden">
                       <motion.div 
                        initial={{ width: 0 }}
                        whileInView={{ width: "100%" }}
                        transition={{ duration: 1.5, delay: i * 0.2 }}
                        className={`h-full bg-${card.color}-500`}
                       />
                    </div>
                 </div>
              </motion.div>
            ))}
          </div>
        </div>
      </Scene>

      {/* --- Team & Learning --- */}
      <Scene className="min-h-screen py-24 px-6 bg-[#050616]">
        <div className="max-w-6xl w-full">
           <div className="flex flex-col lg:flex-row gap-20 items-center">
              <div className="flex-1">
                <h2 className="text-sm font-bold text-purple-400 mb-4 flex items-center gap-2 uppercase tracking-widest">
                  <span className="w-1.5 h-6 bg-purple-500 rounded-full"></span>
                  צוות הפיתוח
                </h2>
                <h3 className="text-5xl font-black mb-8 text-slate-100">מדעניות המחר</h3>
                <p className="text-xl text-blue-300/80 mb-12 font-light italic leading-loose">חטיבת הביניים ב' אבו סנאן - דור העתיד של ההיי-טק הישראלי.</p>
                
                <div className="grid grid-cols-2 gap-3">
                  {[
                    "סלין ביתם",
                    "גזל הזימה",
                    "גני הזימה",
                    "סדיל בנא",
                    "ראמא מגדוב",
                    "למאר חיר",
                    "עדן סעב"
                  ].map((name, i) => (
                    <motion.div 
                      key={i}
                      whileInView={{ opacity: [0, 1], x: [20, 0] }}
                      transition={{ delay: i * 0.05 }}
                      className="p-4 bg-white/[0.02] rounded-xl border border-white/5 text-right font-medium hover:bg-white/[0.05] hover:border-purple-500/20 transition-all cursor-default"
                    >
                      {name}
                    </motion.div>
                  ))}
                </div>
                
                <div className="mt-12 p-10 bg-gradient-to-br from-indigo-900/20 to-purple-900/20 border border-indigo-500/20 rounded-[2rem] relative overflow-hidden group">
                   <div className="absolute -right-4 -bottom-4 opacity-10 group-hover:scale-110 transition-transform duration-700">
                      <Users size={120} />
                   </div>
                   <h4 className="font-bold text-xl flex items-center gap-3 mb-6 text-indigo-200">
                     <Users className="text-indigo-400" size={24} />
                     תרבות למידה STEM
                   </h4>
                   <p className="text-slate-400 leading-relaxed font-light">
                     הפרויקט נבנה על שיתוף פעולה חוצה תחומים. חקרנו את הקשר בין ביולוגיה להנדסה, למדנו את שפת הקוד והעזנו לחלום מעבר לפתרונות הקיימים.
                   </p>
                </div>
              </div>
              <div className="flex-1 grid grid-cols-2 gap-6 relative">
                 <div className="absolute inset-0 bg-blue-500/5 blur-[100px] rounded-full" />
                 <div className="space-y-6 relative z-10">
                    <div className="h-72 bg-[#111] rounded-[2.5rem] border border-white/5 overflow-hidden shadow-2xl">
                       <img src={HERO_IMAGE} className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700" />
                    </div>
                    <div className="h-48 bg-gradient-to-br from-purple-600 to-indigo-800 rounded-[2rem] flex flex-col items-center justify-center p-8 text-center font-black shadow-xl">
                       <p className="text-sm uppercase tracking-widest mb-2 opacity-60">Learning</p>
                       <p className="text-xl">למידה חווייתית מחוץ לקופסה</p>
                    </div>
                 </div>
                 <div className="space-y-6 pt-12 relative z-10">
                    <div className="h-48 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-[2rem] flex flex-col items-center justify-center p-8 text-center font-black shadow-xl">
                       <p className="text-sm uppercase tracking-widest mb-2 opacity-60">Impact</p>
                       <p className="text-xl">טכנולוגיה בשירות הקהילה</p>
                    </div>
                    <div className="h-72 bg-[#111] rounded-[2.5rem] border border-white/5 overflow-hidden shadow-2xl">
                       <img src={TECH_IMAGE} className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700" />
                    </div>
                 </div>
              </div>
           </div>
        </div>
      </Scene>

      {/* --- Conclusion Quote --- */}
      <Scene className="h-screen bg-fixed relative" style={{ 
        backgroundImage: `linear-gradient(rgba(5,6,22,0.85), rgba(5,6,22,0.85)), url(${HERO_IMAGE})`,
        backgroundSize: 'cover'
      }}>
         <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.1),transparent)]" />
         <div className="max-w-4xl px-6 text-center z-10">
            <motion.div
              whileInView={{ opacity: [0, 1], y: [40, 0] }}
              transition={{ duration: 1.5, ease: "easeOut" }}
            >
              <h2 className="text-4xl md:text-6xl font-serif italic leading-[1.3] mb-16 text-blue-100 shadow-[0_0_80px_rgba(59,130,246,0.2)]">
                “מהגמישות המופלאה של זרועות התמנון למדנו כי הפתרונות החדשניים ביותר נולדים כאשר הטבע והטכנולוגיה פועלים יחד.”
              </h2>
              <div className="w-16 h-1 w-fit bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full" />
            </motion.div>
         </div>
      </Scene>

      {/* --- Footer / Outro --- */}
      <Scene className="h-screen bg-[#050616]">
         <div className="text-center w-full max-w-4xl px-6">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1.2 }}
              className="flex flex-col items-center"
            >
               <div className="w-24 h-24 rounded-2xl bg-gradient-to-tr from-purple-600 to-blue-500 flex items-center justify-center mb-10 shadow-[0_0_30px_rgba(124,58,237,0.4)]">
                  <RotateCcw size={40} className="text-white" />
               </div>
               <h3 className="text-8xl md:text-[10rem] font-black mb-4 bg-gradient-to-l from-blue-400 via-purple-400 to-blue-400 bg-clip-text text-transparent italic tracking-tighter">
                 OctoFlex
               </h3>
               <p className="text-sm font-mono tracking-[0.8em] mb-16 text-blue-400 uppercase">Inspired by Nature. Built for the Future.</p>
               
               <div className="space-y-6 mb-20">
                  <p className="text-2xl font-bold tracking-tight text-slate-100 italic">היי דרוז – מדעני המחר בהשראת הטבע</p>
                  <div className="h-px w-24 bg-indigo-900 mx-auto" />
                  <p className="text-slate-500 font-mono text-sm tracking-widest uppercase italic">חטיבת הביניים ב' אבו סנאן 🚀🐙</p>
               </div>

               <div className="flex flex-col sm:flex-row gap-6 mt-8">
                  <motion.button 
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => {
                      const newState = !isAutoPlaying;
                      setIsAutoPlaying(newState);
                      if (newState && audioRef.current) {
                        audioRef.current.play().catch(() => {});
                      } else if (!newState && audioRef.current) {
                        audioRef.current.pause();
                      }
                    }}
                    className="px-12 py-5 bg-white text-black rounded-3xl font-black text-lg flex items-center justify-center gap-3 hover:bg-blue-400 transition-all shadow-[0_0_40px_rgba(255,255,255,0.1)]"
                  >
                    {isAutoPlaying ? "עצור הקרנה" : "הקרנה רציפה"}
                    <Play fill="black" size={20} />
                  </motion.button>
                  <motion.button 
                    whileHover={{ scale: 1.05, border: "1px solid rgba(255,255,255,0.5)" }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                    className="px-12 py-5 border border-white/20 rounded-3xl font-black text-lg flex items-center justify-center gap-3 hover:bg-white/5 transition-all text-slate-300"
                  >
                    חזור להתחלה
                  </motion.button>
               </div>
            </motion.div>
         </div>
         
         <footer className="absolute bottom-8 left-10 right-10 flex justify-between items-center text-[10px] font-mono tracking-widest text-slate-600 border-t border-white/5 pt-6 hidden md:flex">
            <div className="flex gap-10">
              <span>SCIENCE COMPETITION: HIGH-DRUZE 2026</span>
              <span>EXPERIMENTAL SOFT ROBOTICS PROTOCOL</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="w-1.5 h-1.5 bg-blue-500/40 rounded-full animate-ping" />
              <span className="uppercase">OCTOFLEX v2.0 - SYSTEM ACTIVE</span>
            </div>
         </footer>
      </Scene>
    </div>
  );
}
