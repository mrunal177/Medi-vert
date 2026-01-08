import { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Link } from 'wouter';
import { Navbar } from '@/components/Navbar';
import { BookOpen, MapPin, Users, Heart, ChevronDown } from 'lucide-react';

function useTypingEffect(text: string, speed: number = 80, startDelay: number = 500) {
  const [displayedText, setDisplayedText] = useState('');
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    const startTimeout = setTimeout(() => {
      let currentIndex = 0;
      const interval = setInterval(() => {
        if (currentIndex < text.length) {
          setDisplayedText(text.slice(0, currentIndex + 1));
          currentIndex++;
        } else {
          setIsComplete(true);
          clearInterval(interval);
        }
      }, speed);
      return () => clearInterval(interval);
    }, startDelay);

    return () => clearTimeout(startTimeout);
  }, [text, speed, startDelay]);

  return { displayedText, isComplete };
}

function CountUpStat({ value, suffix = '', label }: { value: number; suffix?: string; label: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  useEffect(() => {
    if (!isInView) return;
    
    const duration = 2000;
    const steps = 60;
    const increment = value / steps;
    let current = 0;
    
    const timer = setInterval(() => {
      current += increment;
      if (current >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [isInView, value]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: 0.2 }}
      className="text-center"
      data-testid={`stat-${label.toLowerCase().replace(/\s+/g, '-')}`}
    >
      <div className="font-serif text-4xl md:text-5xl text-forest font-bold mb-2">
        {count.toLocaleString()}{suffix}
      </div>
      <div className="text-sm text-foreground/60 tracking-wide">{label}</div>
    </motion.div>
  );
}

const actionCards = [
  {
    icon: BookOpen,
    title: 'Learn',
    description: 'Understand the impact of improper medicine disposal',
    href: '/learn',
    id: 'learn',
  },
  {
    icon: MapPin,
    title: 'Find Drop-Offs',
    description: 'Locate safe disposal points near you',
    href: '/map',
    id: 'map',
  },
  {
    icon: Users,
    title: 'Community',
    description: 'Share experiences and learn from others',
    href: '/community',
    id: 'community',
  },
  {
    icon: Heart,
    title: 'Contribute',
    description: 'Join awareness drives and make a difference',
    href: '/contribute',
    id: 'contribute',
  },
];

export default function Landing() {
  const [showNavbar, setShowNavbar] = useState(false);
  const scene2Ref = useRef<HTMLDivElement>(null);
  const scene2InView = useInView(scene2Ref, { once: true, margin: '-200px' });

  useEffect(() => {
    const handleScroll = () => {
      const scene2Top = scene2Ref.current?.getBoundingClientRect().top || 0;
      setShowNavbar(scene2Top < window.innerHeight * 0.8);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const { displayedText, isComplete } = useTypingEffect("Unused medicines don't disappear.", 70, 800);

  return (
    <div className="bg-paper min-h-screen">
      <Navbar visible={showNavbar} />

      <section className="min-h-screen flex flex-col items-center justify-center px-6 relative" data-testid="scene-1">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl text-cocoa leading-tight mb-8 min-h-[1.2em]">
            <span className={!isComplete ? 'typing-cursor' : ''}>
              {displayedText}
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: isComplete ? 1 : 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="text-lg md:text-xl text-foreground/70 max-w-2xl mx-auto leading-relaxed mb-16"
            data-testid="text-subheadline"
          >
            They travel through our water, soil, and ecosystems.
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: isComplete ? 1 : 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 mt-8"
          >
            <CountUpStat value={4700} suffix="+" label="Tonnes disposed yearly" />
            <CountUpStat value={70} suffix="%" label="Reaches water systems" />
            <CountUpStat value={3} suffix="M" label="Affected ecosystems" />
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: isComplete ? 1 : 0 }}
          transition={{ duration: 0.8, delay: 1.5 }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          >
            <ChevronDown className="w-6 h-6 text-foreground/40" strokeWidth={1.5} />
          </motion.div>
        </motion.div>
      </section>

      <section
        ref={scene2Ref}
        className="min-h-screen flex flex-col items-center justify-center px-6 py-24"
        data-testid="scene-2"
      >
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={scene2InView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto text-center mb-16"
        >
          <h2 className="font-serif text-3xl md:text-5xl text-cocoa leading-tight mb-6" data-testid="text-scene2-heading">
            You can reduce the harm. Starting today.
          </h2>
          <p className="text-foreground/60 text-lg max-w-xl mx-auto">
            Small actions create lasting impact. Choose where to begin.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto w-full">
          {actionCards.map((card, index) => (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, y: 30 }}
              animate={scene2InView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
            >
              <Link href={card.href} data-testid={`card-${card.id}`}>
                <div className="group bg-linen border border-border rounded-lg p-6 cursor-pointer transition-all duration-300 hover:shadow-lg hover:-translate-y-1 h-full">
                  <div className="w-12 h-12 rounded-full bg-sage/50 flex items-center justify-center mb-4 transition-colors group-hover:bg-forest/20">
                    <card.icon className="w-6 h-6 text-forest" strokeWidth={1.5} />
                  </div>
                  <h3 className="font-serif text-xl text-cocoa mb-2">{card.title}</h3>
                  <p className="text-sm text-foreground/60 leading-relaxed">{card.description}</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      <footer className="py-12 px-6 border-t border-border" data-testid="footer">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-sm text-foreground/50">
            Medivert — Creating awareness for safer medicine disposal
          </p>
        </div>
      </footer>
    </div>
  );
}
