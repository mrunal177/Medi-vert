import { motion } from 'framer-motion';
import { Navbar } from '@/components/Navbar';
import { Megaphone, MapPinPlus, Users, ArrowRight, Calendar, CheckCircle } from 'lucide-react';

const contributeOptions = [
  {
    id: 'awareness',
    icon: Megaphone,
    title: 'Join Awareness Drives',
    description: 'Participate in community events and help spread the word about safe medicine disposal in your neighborhood.',
    action: 'View upcoming events',
    color: 'forest',
  },
  {
    id: 'locations',
    icon: MapPinPlus,
    title: 'Share Disposal Locations',
    description: 'Know a pharmacy or collection point that accepts unused medicines? Help others by adding it to our map.',
    action: 'Add a location',
    color: 'clay',
  },
  {
    id: 'volunteer',
    icon: Users,
    title: 'Volunteer Opportunities',
    description: 'Join our growing network of volunteers helping communities understand and practice safe disposal.',
    action: 'Coming soon',
    color: 'olive',
  },
];

const upcomingEvents = [
  {
    id: '1',
    title: 'Medicine Collection Drive',
    location: 'Springfield Community Center',
    date: 'Jan 15, 2026',
    time: '10:00 AM - 4:00 PM',
    spots: 12,
  },
  {
    id: '2',
    title: 'Awareness Workshop',
    location: 'Online (Zoom)',
    date: 'Jan 20, 2026',
    time: '6:00 PM - 7:30 PM',
    spots: 45,
  },
];

export default function Contribute() {
  return (
    <div className="bg-paper min-h-screen">
      <Navbar visible={true} />

      <main className="pt-24 pb-16 px-6">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-12"
          >
            <h1 className="font-serif text-4xl md:text-5xl text-cocoa mb-4" data-testid="text-page-title">
              Contribute
            </h1>
            <p className="text-lg text-foreground/70 max-w-2xl" data-testid="text-page-intro">
              Every action counts. Choose how you'd like to make a difference — no pressure, just purpose.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6 mb-16">
            {contributeOptions.map((option, index) => (
              <motion.div
                key={option.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 + index * 0.1 }}
                className="bg-linen border border-border rounded-lg p-6 flex flex-col"
                data-testid={`card-${option.id}`}
              >
                <div className={`w-12 h-12 rounded-full mb-4 flex items-center justify-center ${
                  option.color === 'forest' ? 'bg-forest/10' :
                  option.color === 'clay' ? 'bg-clay/10' : 'bg-olive/10'
                }`}>
                  <option.icon className={`w-6 h-6 ${
                    option.color === 'forest' ? 'text-forest' :
                    option.color === 'clay' ? 'text-clay' : 'text-olive'
                  }`} strokeWidth={1.5} />
                </div>
                <h3 className="font-serif text-xl text-cocoa mb-2">{option.title}</h3>
                <p className="text-sm text-foreground/70 leading-relaxed mb-6 flex-1">
                  {option.description}
                </p>
                <button
                  className={`flex items-center gap-2 text-sm font-medium transition-colors ${
                    option.id === 'volunteer' 
                      ? 'text-foreground/40 cursor-not-allowed' 
                      : option.color === 'forest' ? 'text-forest hover:text-forest/80' :
                        option.color === 'clay' ? 'text-clay hover:text-clay/80' : 'text-olive hover:text-olive/80'
                  }`}
                  disabled={option.id === 'volunteer'}
                  data-testid={`button-${option.id}`}
                >
                  {option.action}
                  {option.id !== 'volunteer' && <ArrowRight className="w-4 h-4" strokeWidth={1.5} />}
                </button>
              </motion.div>
            ))}
          </div>

          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <h2 className="font-serif text-2xl text-cocoa mb-6" data-testid="text-section-events">
              Upcoming Events
            </h2>
            <div className="space-y-4">
              {upcomingEvents.map((event, index) => (
                <motion.div
                  key={event.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.5 + index * 0.1 }}
                  className="bg-linen border border-border rounded-lg p-5 flex flex-col md:flex-row md:items-center gap-4"
                  data-testid={`card-event-${event.id}`}
                >
                  <div className="flex-shrink-0">
                    <div className="w-14 h-14 rounded-lg bg-sage/30 flex flex-col items-center justify-center">
                      <Calendar className="w-5 h-5 text-forest mb-1" strokeWidth={1.5} />
                      <span className="text-xs text-forest font-medium">
                        {event.date.split(' ')[1].replace(',', '')}
                      </span>
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-serif text-lg text-cocoa mb-1">{event.title}</h3>
                    <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-foreground/60">
                      <span>{event.location}</span>
                      <span>•</span>
                      <span>{event.date}</span>
                      <span>•</span>
                      <span>{event.time}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-sm text-foreground/50">
                      <span className="text-forest font-medium">{event.spots}</span> spots left
                    </div>
                    <button
                      className="flex items-center gap-2 bg-forest text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-forest/90 transition-colors"
                      data-testid={`button-register-${event.id}`}
                    >
                      <CheckCircle className="w-4 h-4" strokeWidth={1.5} />
                      Register
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.section>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="mt-12 bg-cocoa/5 border border-cocoa/10 rounded-lg p-6 text-center"
            data-testid="cta-newsletter"
          >
            <h3 className="font-serif text-xl text-cocoa mb-2">Stay Updated</h3>
            <p className="text-sm text-foreground/60 mb-4 max-w-md mx-auto">
              Get notified about new events, collection drives, and ways to contribute in your area.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Your email address"
                className="flex-1 px-4 py-2 bg-white border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-forest/30 focus:border-forest/50"
                data-testid="input-email"
              />
              <button
                className="bg-wine text-white px-5 py-2 rounded-lg text-sm font-medium hover:bg-wine-soft transition-colors"
                data-testid="button-subscribe"
              >
                Subscribe
              </button>
            </div>
          </motion.div>
        </div>
      </main>
    </div>
  );
}
