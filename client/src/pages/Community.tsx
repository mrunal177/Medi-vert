import { useState } from 'react';
import { motion } from 'framer-motion';
import { Navbar } from '@/components/Navbar';
import { Bookmark, MessageCircle, User, Calendar, Lightbulb, FileText } from 'lucide-react';

interface Story {
  id: string;
  author: string;
  date: string;
  title: string;
  excerpt: string;
  category: 'experience' | 'tip';
}

interface Tip {
  id: string;
  content: string;
  author: string;
  saves: number;
}

const mockStories: Story[] = [
  {
    id: '1',
    author: 'Priya M.',
    date: 'Dec 28, 2025',
    title: 'How I cleared out 5 years of expired medicines',
    excerpt: 'I had no idea how many unused medicines had accumulated in my cabinet until I decided to organize them. The local pharmacy accepted everything, and the process was surprisingly simple...',
    category: 'experience',
  },
  {
    id: '2',
    author: 'Rahul K.',
    date: 'Dec 25, 2025',
    title: 'Teaching my parents about safe disposal',
    excerpt: 'Growing up, we always flushed expired medicines down the drain. When I learned about the environmental impact, I knew I had to share this with my family...',
    category: 'experience',
  },
  {
    id: '3',
    author: 'Ananya S.',
    date: 'Dec 20, 2025',
    title: 'Quick tip: Check expiry dates monthly',
    excerpt: 'Setting a monthly reminder to check your medicine cabinet helps prevent accumulation. I do it on the first Sunday of every month and it takes less than 10 minutes...',
    category: 'tip',
  },
];

const mockTips: Tip[] = [
  {
    id: '1',
    content: 'Keep a small box near your medicine cabinet for expired items. When it fills up, take it to a drop-off point.',
    author: 'Community Member',
    saves: 24,
  },
  {
    id: '2',
    content: 'Before buying new medicines, check if you already have unexpired versions at home.',
    author: 'Dr. Sharma',
    saves: 45,
  },
  {
    id: '3',
    content: 'Ask your pharmacist about return policies when picking up prescriptions.',
    author: 'Community Member',
    saves: 31,
  },
];

export default function Community() {
  const [activeTab, setActiveTab] = useState<'stories' | 'tips'>('stories');
  const [savedTips, setSavedTips] = useState<string[]>([]);

  const toggleSave = (tipId: string) => {
    setSavedTips((prev) =>
      prev.includes(tipId) ? prev.filter((id) => id !== tipId) : [...prev, tipId]
    );
  };

  return (
    <div className="bg-paper min-h-screen">
      <Navbar visible={true} />

      <main className="pt-24 pb-16 px-6">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-8"
          >
            <h1 className="font-serif text-4xl md:text-5xl text-cocoa mb-4" data-testid="text-page-title">
              Community
            </h1>
            <p className="text-lg text-foreground/70" data-testid="text-page-intro">
              Learn from others, share your experiences, and grow together.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mb-8"
          >
            <div className="flex gap-4 border-b border-border">
              <button
                onClick={() => setActiveTab('stories')}
                className={`pb-3 px-2 text-sm font-medium transition-colors relative ${
                  activeTab === 'stories' ? 'text-forest' : 'text-foreground/50 hover:text-foreground/70'
                }`}
                data-testid="tab-stories"
              >
                <div className="flex items-center gap-2">
                  <FileText className="w-4 h-4" strokeWidth={1.5} />
                  Stories
                </div>
                {activeTab === 'stories' && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-forest"
                  />
                )}
              </button>
              <button
                onClick={() => setActiveTab('tips')}
                className={`pb-3 px-2 text-sm font-medium transition-colors relative ${
                  activeTab === 'tips' ? 'text-forest' : 'text-foreground/50 hover:text-foreground/70'
                }`}
                data-testid="tab-tips"
              >
                <div className="flex items-center gap-2">
                  <Lightbulb className="w-4 h-4" strokeWidth={1.5} />
                  Tips
                </div>
                {activeTab === 'tips' && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-forest"
                  />
                )}
              </button>
            </div>
          </motion.div>

          {activeTab === 'stories' && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4 }}
              className="space-y-6"
            >
              {mockStories.map((story, index) => (
                <motion.article
                  key={story.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="bg-linen border border-border rounded-lg p-6 hover:shadow-md transition-shadow"
                  data-testid={`card-story-${story.id}`}
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-full bg-sage/50 flex items-center justify-center">
                      <User className="w-5 h-5 text-forest" strokeWidth={1.5} />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-cocoa">{story.author}</p>
                      <div className="flex items-center gap-2 text-xs text-foreground/50">
                        <Calendar className="w-3 h-3" strokeWidth={1.5} />
                        {story.date}
                      </div>
                    </div>
                    <span className={`ml-auto text-xs px-2 py-1 rounded-full ${
                      story.category === 'experience' 
                        ? 'bg-forest/10 text-forest' 
                        : 'bg-clay/10 text-clay'
                    }`}>
                      {story.category === 'experience' ? 'Experience' : 'Tip'}
                    </span>
                  </div>
                  <h3 className="font-serif text-xl text-cocoa mb-3">{story.title}</h3>
                  <p className="text-foreground/70 leading-relaxed mb-4">{story.excerpt}</p>
                  <button
                    className="flex items-center gap-2 text-sm text-forest hover:text-forest/80 transition-colors"
                    data-testid={`button-read-more-${story.id}`}
                  >
                    <MessageCircle className="w-4 h-4" strokeWidth={1.5} />
                    Read full story
                  </button>
                </motion.article>
              ))}

              <div className="bg-sage/20 border border-sage/30 rounded-lg p-6 text-center" data-testid="cta-login">
                <p className="text-foreground/70 mb-3">Want to share your own experience?</p>
                <button className="inline-flex items-center gap-2 bg-forest text-white px-5 py-2 rounded-lg hover:bg-forest/90 transition-colors text-sm font-medium">
                  Sign in to contribute
                </button>
              </div>
            </motion.div>
          )}

          {activeTab === 'tips' && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4 }}
              className="space-y-4"
            >
              {mockTips.map((tip, index) => (
                <motion.div
                  key={tip.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="bg-linen border border-border rounded-lg p-5"
                  data-testid={`card-tip-${tip.id}`}
                >
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-clay/10 flex items-center justify-center flex-shrink-0">
                      <Lightbulb className="w-5 h-5 text-clay" strokeWidth={1.5} />
                    </div>
                    <div className="flex-1">
                      <p className="text-foreground/80 leading-relaxed mb-3">{tip.content}</p>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-foreground/50">— {tip.author}</span>
                        <button
                          onClick={() => toggleSave(tip.id)}
                          className={`flex items-center gap-1 text-xs transition-colors ${
                            savedTips.includes(tip.id)
                              ? 'text-wine'
                              : 'text-foreground/40 hover:text-foreground/60'
                          }`}
                          data-testid={`button-save-${tip.id}`}
                        >
                          <Bookmark
                            className="w-4 h-4"
                            strokeWidth={1.5}
                            fill={savedTips.includes(tip.id) ? 'currentColor' : 'none'}
                          />
                          {tip.saves + (savedTips.includes(tip.id) ? 1 : 0)}
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}
        </div>
      </main>
    </div>
  );
}
