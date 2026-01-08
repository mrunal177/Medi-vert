import { useState, useEffect } from 'react';
import { Link, useLocation } from 'wouter';
import { motion, AnimatePresence } from 'framer-motion';
import { Leaf, Menu, X } from 'lucide-react';

interface NavbarProps {
  visible: boolean;
}

export function Navbar({ visible }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { href: '/learn', label: 'Learn' },
    { href: '/map', label: 'Find Drop-Offs' },
    { href: '/community', label: 'Community' },
    { href: '/contribute', label: 'Contribute' },
  ];

  return (
    <AnimatePresence>
      {visible && (
        <motion.nav
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -100, opacity: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
            scrolled ? 'bg-background/95 backdrop-blur-sm shadow-md' : 'bg-transparent'
          }`}
          data-testid="navbar"
        >
          <div className="max-w-6xl mx-auto px-6 py-4">
            <div className="flex items-center justify-between">
              <Link href="/" data-testid="link-home">
                <div className="flex items-center gap-2 cursor-pointer group">
                  <Leaf className="w-6 h-6 text-forest transition-transform group-hover:rotate-12" strokeWidth={1.5} />
                  <span className="font-serif text-xl text-cocoa font-bold tracking-tight">Medivert</span>
                </div>
              </Link>

              <div className="hidden md:flex items-center gap-8">
                {navItems.map((item) => (
                  <Link key={item.href} href={item.href} data-testid={`link-${item.label.toLowerCase().replace(' ', '-')}`}>
                    <span className={`text-sm tracking-wide cursor-pointer transition-colors hover:text-forest ${
                      location === item.href ? 'text-forest font-medium' : 'text-foreground/70'
                    }`}>
                      {item.label}
                    </span>
                  </Link>
                ))}
              </div>

              <button
                className="md:hidden p-2"
                onClick={() => setMobileOpen(!mobileOpen)}
                data-testid="button-mobile-menu"
              >
                {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>

            <AnimatePresence>
              {mobileOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="md:hidden overflow-hidden"
                >
                  <div className="py-4 flex flex-col gap-4">
                    {navItems.map((item) => (
                      <Link key={item.href} href={item.href}>
                        <span
                          className={`block text-sm tracking-wide cursor-pointer transition-colors hover:text-forest ${
                            location === item.href ? 'text-forest font-medium' : 'text-foreground/70'
                          }`}
                          onClick={() => setMobileOpen(false)}
                          data-testid={`link-mobile-${item.label.toLowerCase().replace(' ', '-')}`}
                        >
                          {item.label}
                        </span>
                      </Link>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.nav>
      )}
    </AnimatePresence>
  );
}
