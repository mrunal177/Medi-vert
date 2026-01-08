import { useState } from 'react';
import { motion } from 'framer-motion';
import { Navbar } from '@/components/Navbar';
import { ChevronDown, AlertTriangle, CheckCircle, XCircle, Pill, Droplets, Leaf, Heart } from 'lucide-react';

interface AccordionItemProps {
  title: string;
  children: React.ReactNode;
  icon: React.ReactNode;
  isOpen: boolean;
  onToggle: () => void;
  testId: string;
}

function AccordionItem({ title, children, icon, isOpen, onToggle, testId }: AccordionItemProps) {
  return (
    <div className="border-b border-border last:border-b-0" data-testid={testId}>
      <button
        onClick={onToggle}
        className="w-full py-5 px-4 flex items-center justify-between text-left hover:bg-sage/10 transition-colors"
        data-testid={`button-${testId}`}
      >
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-full bg-sage/30 flex items-center justify-center">
            {icon}
          </div>
          <span className="font-serif text-lg text-cocoa">{title}</span>
        </div>
        <ChevronDown 
          className={`w-5 h-5 text-foreground/40 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
          strokeWidth={1.5}
        />
      </button>
      <motion.div
        initial={false}
        animate={{ height: isOpen ? 'auto' : 0, opacity: isOpen ? 1 : 0 }}
        transition={{ duration: 0.3 }}
        className="overflow-hidden"
      >
        <div className="px-4 pb-6 pl-18">
          <div className="pl-14 text-foreground/70 leading-relaxed">
            {children}
          </div>
        </div>
      </motion.div>
    </div>
  );
}

const medicineTypes = [
  {
    id: 'tablets',
    title: 'Tablets & Capsules',
    icon: <Pill className="w-5 h-5 text-forest" strokeWidth={1.5} />,
    content: (
      <div className="space-y-3">
        <p>Expired or unused tablets and capsules are the most common type of pharmaceutical waste. They contain active compounds that can persist in the environment.</p>
        <p className="font-medium text-forest">Safe disposal: Take to designated collection points or pharmacies participating in take-back programs.</p>
      </div>
    ),
  },
  {
    id: 'liquids',
    title: 'Liquid Medicines',
    icon: <Droplets className="w-5 h-5 text-forest" strokeWidth={1.5} />,
    content: (
      <div className="space-y-3">
        <p>Syrups, solutions, and suspensions require special attention as they can easily contaminate water sources when poured down drains.</p>
        <p className="font-medium text-forest">Safe disposal: Never pour down the sink. Keep in original containers and deliver to collection points.</p>
      </div>
    ),
  },
  {
    id: 'herbal',
    title: 'Herbal & Supplements',
    icon: <Leaf className="w-5 h-5 text-forest" strokeWidth={1.5} />,
    content: (
      <div className="space-y-3">
        <p>While often perceived as "natural," herbal medicines and supplements contain concentrated compounds that can affect ecosystems.</p>
        <p className="font-medium text-forest">Safe disposal: Treat the same as conventional medicines. Do not compost.</p>
      </div>
    ),
  },
  {
    id: 'controlled',
    title: 'Controlled Substances',
    icon: <Heart className="w-5 h-5 text-forest" strokeWidth={1.5} />,
    content: (
      <div className="space-y-3">
        <p>Opioids, sedatives, and other controlled medications pose additional risks of misuse if not disposed of properly.</p>
        <p className="font-medium text-forest">Safe disposal: Many pharmacies have specific drop-boxes for controlled substances. Never share or give away.</p>
      </div>
    ),
  },
];

export default function Learn() {
  const [openSection, setOpenSection] = useState<string | null>('tablets');

  return (
    <div className="bg-paper min-h-screen">
      <Navbar visible={true} />

      <main className="pt-24 pb-16 px-6">
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-12"
          >
            <h1 className="font-serif text-4xl md:text-5xl text-cocoa mb-6" data-testid="text-page-title">
              Understanding the Impact
            </h1>
            <p className="text-lg text-foreground/70 leading-relaxed" data-testid="text-page-intro">
              Every year, millions of medicines go unused or expire. What happens next determines whether they harm or protect our environment.
            </p>
          </motion.div>

          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mb-12"
          >
            <h2 className="font-serif text-2xl text-cocoa mb-6" data-testid="text-section-why">
              Why Medicine Disposal Matters
            </h2>
            <div className="bg-linen rounded-lg p-6 space-y-4">
              <p className="text-foreground/80 leading-relaxed">
                Pharmaceuticals are designed to be biologically active — they're meant to change how organisms function. When these compounds enter our water systems, soil, and food chains, they don't stop working.
              </p>
              <p className="text-foreground/80 leading-relaxed">
                Research has documented hormonal disruption in fish, antibiotic resistance in bacteria, and ecosystem imbalances traced back to pharmaceutical contamination.
              </p>
            </div>
          </motion.section>

          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-12"
          >
            <h2 className="font-serif text-2xl text-cocoa mb-6" data-testid="text-section-consequences">
              What Happens When You Don't Dispose Properly
            </h2>
            <div className="grid gap-4">
              <div className="flex items-start gap-4 bg-wine/5 border border-wine/20 rounded-lg p-4">
                <AlertTriangle className="w-5 h-5 text-wine flex-shrink-0 mt-0.5" strokeWidth={1.5} />
                <div>
                  <p className="font-medium text-cocoa mb-1">Flushing Down the Toilet</p>
                  <p className="text-sm text-foreground/70">Medicines enter water treatment systems that aren't designed to remove pharmaceutical compounds.</p>
                </div>
              </div>
              <div className="flex items-start gap-4 bg-wine/5 border border-wine/20 rounded-lg p-4">
                <AlertTriangle className="w-5 h-5 text-wine flex-shrink-0 mt-0.5" strokeWidth={1.5} />
                <div>
                  <p className="font-medium text-cocoa mb-1">Throwing in Regular Trash</p>
                  <p className="text-sm text-foreground/70">Landfill leachate can carry active ingredients into groundwater over time.</p>
                </div>
              </div>
              <div className="flex items-start gap-4 bg-wine/5 border border-wine/20 rounded-lg p-4">
                <AlertTriangle className="w-5 h-5 text-wine flex-shrink-0 mt-0.5" strokeWidth={1.5} />
                <div>
                  <p className="font-medium text-cocoa mb-1">Keeping Expired Medicines</p>
                  <p className="text-sm text-foreground/70">Risk of accidental ingestion by children, pets, or confusion with current medications.</p>
                </div>
              </div>
            </div>
          </motion.section>

          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mb-12"
          >
            <h2 className="font-serif text-2xl text-cocoa mb-6" data-testid="text-section-methods">
              Safe vs. Unsafe Disposal
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-forest/5 border border-forest/20 rounded-lg p-5">
                <div className="flex items-center gap-2 mb-4">
                  <CheckCircle className="w-5 h-5 text-forest" strokeWidth={1.5} />
                  <span className="font-medium text-forest">Safe Methods</span>
                </div>
                <ul className="space-y-2 text-sm text-foreground/70">
                  <li>• Pharmacy take-back programs</li>
                  <li>• Authorized collection events</li>
                  <li>• DEA-authorized collectors</li>
                  <li>• Hospital disposal programs</li>
                </ul>
              </div>
              <div className="bg-wine/5 border border-wine/20 rounded-lg p-5">
                <div className="flex items-center gap-2 mb-4">
                  <XCircle className="w-5 h-5 text-wine" strokeWidth={1.5} />
                  <span className="font-medium text-wine">Unsafe Methods</span>
                </div>
                <ul className="space-y-2 text-sm text-foreground/70">
                  <li>• Flushing down toilets or sinks</li>
                  <li>• Regular household trash</li>
                  <li>• Burning or incineration at home</li>
                  <li>• Sharing with others</li>
                </ul>
              </div>
            </div>
          </motion.section>

          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <h2 className="font-serif text-2xl text-cocoa mb-6" data-testid="text-section-types">
              Medicine Types & Guidelines
            </h2>
            <div className="bg-linen rounded-lg border border-border overflow-hidden">
              {medicineTypes.map((type) => (
                <AccordionItem
                  key={type.id}
                  title={type.title}
                  icon={type.icon}
                  isOpen={openSection === type.id}
                  onToggle={() => setOpenSection(openSection === type.id ? null : type.id)}
                  testId={`accordion-${type.id}`}
                >
                  {type.content}
                </AccordionItem>
              ))}
            </div>
          </motion.section>
        </div>
      </main>
    </div>
  );
}
