import { motion } from 'motion/react';
import { Award } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from './ui/dialog';
import unAwardImage from 'figma:asset/ac62e20024f96fb7209f526ca62725784eee27c2.png';

export function HeroSection() {
  const [isAwardModalOpen, setIsAwardModalOpen] = useState(false);

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-deep-green via-kipeto-green to-deep-green pt-20">
      {/* Animated Background Gradient Orbs */}
      <motion.div
        className="absolute top-20 right-20 w-96 h-96 bg-light-mint rounded-full blur-3xl opacity-20"
        animate={{
          scale: [1, 1.2, 1],
          x: [0, 50, 0],
          y: [0, 30, 0],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute bottom-20 left-20 w-80 h-80 bg-kipeto-green rounded-full blur-3xl opacity-20"
        animate={{
          scale: [1, 1.3, 1],
          x: [0, -30, 0],
          y: [0, -50, 0],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Award Modal */}
      <Dialog open={isAwardModalOpen} onOpenChange={setIsAwardModalOpen}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-deep-green" style={{ fontSize: '1.75rem' }}>
              🏆 2024 UN Person of the Year Award
            </DialogTitle>
            <DialogDescription>
              Recognizing transformative leadership in renewable energy and community development
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-6 mt-4">
            {/* Award Image */}
            <div className="rounded-xl overflow-hidden">
              <ImageWithFallback
                src={unAwardImage}
                alt="UN Person of the Year 2024 Award Ceremony"
                className="w-full h-80 object-cover"
              />
            </div>

            {/* Award Story */}
            <div className="space-y-4">
              <div>
                <h3 className="text-kipeto-green mb-2" style={{ fontSize: '1.25rem' }}>
                  A Historic Achievement
                </h3>
                <p className="text-deep-green/80" style={{ fontSize: '0.9375rem', lineHeight: '1.7' }}>
                  In December 2024, Kipeto Energy was honored with the prestigious UN Person of the Year Award, 
                  recognizing our groundbreaking contributions to renewable energy development in East Africa. 
                  This remarkable achievement celebrates not just our 100MW wind farm, but the transformative 
                  impact we've created across Kenya's energy landscape.
                </p>
              </div>

              <div>
                <h3 className="text-kipeto-green mb-2" style={{ fontSize: '1.25rem' }}>
                  Why We Won
                </h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="bg-warm-sand/30 rounded-lg p-4">
                    <div className="text-deep-green mb-1" style={{ fontSize: '1.5rem' }}>2,000+</div>
                    <div className="text-deep-green/70" style={{ fontSize: '0.875rem' }}>
                      Local jobs created during construction and operations
                    </div>
                  </div>
                  <div className="bg-warm-sand/30 rounded-lg p-4">
                    <div className="text-deep-green mb-1" style={{ fontSize: '1.5rem' }}>300,000 tons</div>
                    <div className="text-deep-green/70" style={{ fontSize: '0.875rem' }}>
                      Annual CO₂ emissions offset
                    </div>
                  </div>
                  <div className="bg-warm-sand/30 rounded-lg p-4">
                    <div className="text-deep-green mb-1" style={{ fontSize: '1.5rem' }}>50+</div>
                    <div className="text-deep-green/70" style={{ fontSize: '0.875rem' }}>
                      Community projects funded
                    </div>
                  </div>
                  <div className="bg-warm-sand/30 rounded-lg p-4">
                    <div className="text-deep-green mb-1" style={{ fontSize: '1.5rem' }}>98%</div>
                    <div className="text-deep-green/70" style={{ fontSize: '0.875rem' }}>
                      Community trust and approval rating
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-kipeto-green mb-2" style={{ fontSize: '1.25rem' }}>
                  Building Trust Through Action
                </h3>
                <p className="text-deep-green/80" style={{ fontSize: '0.9375rem', lineHeight: '1.7' }}>
                  The UN recognition specifically highlighted our commitment to community engagement and 
                  environmental stewardship. From establishing scholarship programs for local students to 
                  implementing comprehensive biodiversity conservation initiatives, we've demonstrated that 
                  renewable energy development can be a catalyst for holistic community advancement. Our 
                  approach has become a model for sustainable infrastructure projects across Africa.
                </p>
              </div>

              <div className="bg-light-mint/20 rounded-lg p-6 border-l-4 border-kipeto-green">
                <p className="text-deep-green italic" style={{ fontSize: '1rem', lineHeight: '1.7' }}>
                  "Kipeto Energy exemplifies how renewable infrastructure can drive economic growth, 
                  environmental protection, and social development simultaneously. Their holistic approach 
                  sets a new standard for climate action in emerging markets."
                </p>
                <p className="text-deep-green/70 mt-3" style={{ fontSize: '0.875rem' }}>
                  — UN Climate Action Committee, December 2024
                </p>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Hero Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
        >
          <h1 className="text-white mb-6">
            Powering Kenya's Future with Clean Energy
          </h1>
          <p className="text-light-mint text-xl mb-8 max-w-3xl mx-auto">
            East Africa's largest wind farm, delivering 100MW of sustainable power 
            to over 250,000 homes across Kenya
          </p>
          
          {/* UN Award Floating Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="inline-block cursor-pointer"
            onClick={() => setIsAwardModalOpen(true)}
          >
            <motion.div
              className="bg-white/95 backdrop-blur-sm rounded-full px-6 py-3 shadow-2xl flex items-center gap-3 hover:bg-white transition-all"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.98 }}
            >
              <div className="w-10 h-10 bg-gradient-to-br from-kipeto-green to-deep-green rounded-full flex items-center justify-center flex-shrink-0">
                <Award className="w-5 h-5 text-white" />
              </div>
              <div className="text-left">
                <div className="text-deep-green" style={{ fontSize: '0.75rem', fontWeight: 600 }}>
                  🏆 2024 UN Person of the Year
                </div>
                <div className="text-kipeto-green" style={{ fontSize: '0.6875rem', fontWeight: 500 }}>
                  Click to learn more
                </div>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Scrolling Stats */}
        <motion.div
          className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
        >
          <div className="text-white">
            <div className="text-4xl mb-2">100MW</div>
            <div className="text-light-mint">Installed Capacity</div>
          </div>
          <div className="text-white">
            <div className="text-4xl mb-2">60</div>
            <div className="text-light-mint">Wind Turbines</div>
          </div>
          <div className="text-white">
            <div className="text-4xl mb-2">250K+</div>
            <div className="text-light-mint">Homes Powered</div>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center pt-2">
          <motion.div
            className="w-1.5 h-1.5 bg-white rounded-full"
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </div>
      </motion.div>
    </section>
  );
}
