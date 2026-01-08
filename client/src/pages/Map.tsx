import { useState } from 'react';
import { motion } from 'framer-motion';
import { Navbar } from '@/components/Navbar';
import { Search, MapPin, Clock, Phone, Navigation } from 'lucide-react';

interface DropOffLocation {
  id: string;
  name: string;
  address: string;
  city: string;
  hours: string;
  phone: string;
  distance: string;
  type: 'pharmacy' | 'hospital' | 'collection';
}

const mockLocations: DropOffLocation[] = [
  {
    id: '1',
    name: 'Green Valley Pharmacy',
    address: '123 Oak Street',
    city: 'Springfield',
    hours: 'Mon-Sat: 9AM - 7PM',
    phone: '+1 555-0123',
    distance: '0.8 km',
    type: 'pharmacy',
  },
  {
    id: '2',
    name: 'Central Hospital',
    address: '456 Health Boulevard',
    city: 'Springfield',
    hours: '24/7',
    phone: '+1 555-0456',
    distance: '1.2 km',
    type: 'hospital',
  },
  {
    id: '3',
    name: 'City Collection Point',
    address: '789 Municipal Drive',
    city: 'Springfield',
    hours: 'Tue & Thu: 10AM - 4PM',
    phone: '+1 555-0789',
    distance: '2.1 km',
    type: 'collection',
  },
  {
    id: '4',
    name: 'MediCare Plus',
    address: '321 Wellness Lane',
    city: 'Springfield',
    hours: 'Mon-Fri: 8AM - 8PM',
    phone: '+1 555-0321',
    distance: '2.8 km',
    type: 'pharmacy',
  },
];

const typeLabels = {
  pharmacy: 'Pharmacy',
  hospital: 'Hospital',
  collection: 'Collection Point',
};

const typeColors = {
  pharmacy: 'bg-forest/10 text-forest',
  hospital: 'bg-wine/10 text-wine',
  collection: 'bg-clay/10 text-clay',
};

export default function Map() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLocation, setSelectedLocation] = useState<string | null>(null);

  const filteredLocations = mockLocations.filter(
    (loc) =>
      loc.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      loc.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
      loc.address.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="bg-paper min-h-screen">
      <Navbar visible={true} />

      <main className="pt-24 pb-16 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-8"
          >
            <h1 className="font-serif text-4xl md:text-5xl text-cocoa mb-4" data-testid="text-page-title">
              Find Drop-Off Locations
            </h1>
            <p className="text-lg text-foreground/70" data-testid="text-page-intro">
              Locate pharmacies, hospitals, and collection points near you.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mb-8"
          >
            <div className="relative max-w-md">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-foreground/40" strokeWidth={1.5} />
              <input
                type="text"
                placeholder="Search by city or pincode..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-linen border border-border rounded-lg text-foreground placeholder:text-foreground/40 focus:outline-none focus:ring-2 focus:ring-forest/30 focus:border-forest/50 transition-all"
                data-testid="input-search"
              />
            </div>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="order-2 lg:order-1"
            >
              <div className="space-y-4">
                {filteredLocations.length === 0 ? (
                  <div className="bg-linen rounded-lg p-8 text-center" data-testid="text-no-results">
                    <MapPin className="w-12 h-12 text-foreground/20 mx-auto mb-4" strokeWidth={1} />
                    <p className="text-foreground/60">No locations found. Try a different search.</p>
                  </div>
                ) : (
                  filteredLocations.map((location, index) => (
                    <motion.div
                      key={location.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: 0.1 * index }}
                      onClick={() => setSelectedLocation(location.id)}
                      className={`bg-linen border rounded-lg p-5 cursor-pointer transition-all hover:shadow-md ${
                        selectedLocation === location.id
                          ? 'border-forest ring-2 ring-forest/20'
                          : 'border-border hover:border-forest/30'
                      }`}
                      data-testid={`card-location-${location.id}`}
                    >
                      <div className="flex items-start justify-between gap-4 mb-3">
                        <div>
                          <h3 className="font-serif text-lg text-cocoa mb-1">{location.name}</h3>
                          <span className={`text-xs px-2 py-1 rounded-full ${typeColors[location.type]}`}>
                            {typeLabels[location.type]}
                          </span>
                        </div>
                        <span className="text-sm text-foreground/50 whitespace-nowrap">{location.distance}</span>
                      </div>
                      <div className="space-y-2 text-sm text-foreground/70">
                        <div className="flex items-center gap-2">
                          <MapPin className="w-4 h-4 flex-shrink-0" strokeWidth={1.5} />
                          <span>{location.address}, {location.city}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Clock className="w-4 h-4 flex-shrink-0" strokeWidth={1.5} />
                          <span>{location.hours}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Phone className="w-4 h-4 flex-shrink-0" strokeWidth={1.5} />
                          <span>{location.phone}</span>
                        </div>
                      </div>
                      <button
                        className="mt-4 flex items-center gap-2 text-sm text-forest hover:text-forest/80 transition-colors"
                        data-testid={`button-directions-${location.id}`}
                      >
                        <Navigation className="w-4 h-4" strokeWidth={1.5} />
                        Get Directions
                      </button>
                    </motion.div>
                  ))
                )}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="order-1 lg:order-2"
            >
              <div
                className="bg-sage/20 rounded-lg h-[400px] lg:h-[600px] flex items-center justify-center border border-border overflow-hidden relative"
                data-testid="map-container"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-sage/30 to-olive/20" />
                <div className="absolute inset-0 opacity-50">
                  <svg className="w-full h-full" viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice">
                    <defs>
                      <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                        <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-forest/20" />
                      </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill="url(#grid)" />
                    {filteredLocations.map((loc, i) => (
                      <g key={loc.id}>
                        <circle
                          cx={80 + (i * 70) % 240}
                          cy={80 + Math.floor(i / 3) * 100}
                          r={selectedLocation === loc.id ? 12 : 8}
                          className={`transition-all ${
                            selectedLocation === loc.id ? 'fill-wine' : 'fill-forest'
                          }`}
                        />
                        <circle
                          cx={80 + (i * 70) % 240}
                          cy={80 + Math.floor(i / 3) * 100}
                          r={selectedLocation === loc.id ? 20 : 0}
                          className="fill-wine/20 transition-all"
                        />
                      </g>
                    ))}
                  </svg>
                </div>
                <div className="relative z-10 text-center p-6">
                  <MapPin className="w-10 h-10 text-forest/40 mx-auto mb-3" strokeWidth={1} />
                  <p className="text-foreground/60 text-sm">Interactive map coming soon</p>
                  <p className="text-foreground/40 text-xs mt-1">Select a location from the list to view details</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </main>
    </div>
  );
}
