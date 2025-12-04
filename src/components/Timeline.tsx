import { motion, useScroll, useTransform } from 'motion/react';
import { Calendar, Lightbulb, DollarSign, Hammer, Wind, Zap, TrendingUp, Users, Leaf, Award } from 'lucide-react';
import { useRef } from 'react';

const milestones = [
  { 
    year: '2008', 
    title: 'Project Inception', 
    description: 'Kipeto Energy project was initiated with a vision to bring sustainable wind power to Kenya.',
    icon: Lightbulb
  },
  { 
    year: '2016', 
    title: 'Financial Close', 
    description: 'Secured funding and finalized partnerships with key stakeholders to move forward with construction.',
    icon: DollarSign
  },
  { 
    year: '2018', 
    title: 'Construction Begins', 
    description: 'Broke ground on the wind farm site, beginning infrastructure development and turbine installation.',
    icon: Hammer
  },
  { 
    year: '2019', 
    title: 'Turbine Installation', 
    description: 'Completed installation of 60 GE 1.7-103 wind turbines across the 33km² site.',
    icon: Wind
  },
  { 
    year: '2020', 
    title: 'Grid Connection', 
    description: 'Successfully connected to Kenya\'s national grid via 17km 220kV transmission line.',
    icon: Zap
  },
  { 
    year: '2021', 
    title: 'Commercial Operation', 
    description: 'Officially commenced commercial operations, delivering 100MW of clean energy to the grid.',
    icon: TrendingUp
  },
  { 
    year: '2022', 
    title: 'Full Production', 
    description: 'Reached full production capacity, powering 250,000+ households with renewable energy.',
    icon: Users
  },
  { 
    year: '2023', 
    title: 'Sustainability Milestone', 
    description: 'Achieved significant environmental impact, offsetting 66,500 tonnes of CO₂ annually.',
    icon: Leaf
  },
  { 
    year: '2024', 
    title: 'UN Person of the Year', 
    description: 'Awarded United Nations Person of the Year for advancing sustainable development goals and climate action.',
    icon: Award
  }
];

export function Timeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  });

  const lineProgress = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section id="our-story-timeline" className="py-24 bg-gradient-to-b from-warm-sand via-warm-sand to-light-mint/20 relative overflow-hidden">
      {/* Decorative particles */}
      <div className="absolute inset-0 opacity-20">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-kipeto-green rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -20, 0],
              opacity: [0.2, 0.5, 0.2],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-kipeto-green/10 px-4 py-2 rounded-full mb-4">
            <Calendar size={20} className="text-kipeto-green" />
            <span className="text-kipeto-green" style={{ fontSize: '0.875rem', fontWeight: 600 }}>
              Our Journey
            </span>
          </div>
          <h2 className="text-deep-green mb-4">Our Journey</h2>
          <p className="text-deep-green/70 max-w-2xl mx-auto">
            From vision to reality—explore the key milestones that have shaped Kipeto Energy's path to becoming Kenya's leading wind energy provider.
          </p>
          
          {/* Scroll hint */}
          <motion.div
            className="mt-8 text-kipeto-green/60"
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <div className="flex flex-col items-center gap-1">
              <span style={{ fontSize: '0.75rem', fontWeight: 500 }}>Scroll to explore</span>
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M10 4V16M10 16L6 12M10 16L14 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
          </motion.div>
        </motion.div>

        {/* Desktop Timeline - Horizontal with alternating cards */}
        <div className="hidden lg:block" ref={containerRef}>
          <div className="relative">
            {/* Background Line (gray) */}
            <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-light-mint/40 transform -translate-y-1/2" />
            
            {/* Animated Progress Line */}
            <motion.div 
              className="absolute top-1/2 left-0 h-0.5 bg-gradient-to-r from-kipeto-green to-light-mint transform -translate-y-1/2"
              style={{ width: lineProgress }}
            />
            
            {/* Timeline Items */}
            <div className="grid grid-cols-9 gap-4 relative">
              {milestones.map((milestone, index) => {
                const isAbove = index % 2 === 0;
                const Icon = milestone.icon;
                
                return (
                  <motion.div
                    key={milestone.year}
                    initial={{ opacity: 0, y: isAbove ? 40 : -40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: false, amount: 0.3 }}
                    transition={{ delay: index * 0.05, duration: 0.6, type: "spring", stiffness: 100 }}
                    className="relative flex flex-col items-center"
                    style={{ paddingTop: isAbove ? '0' : '180px', paddingBottom: isAbove ? '180px' : '0' }}
                  >
                    {/* Card */}
                    <motion.div 
                      className={`bg-white rounded-lg p-3 shadow-sm w-full ${isAbove ? 'mb-6' : 'mt-6'} group cursor-pointer relative overflow-hidden`}
                      whileInView={{ scale: [0.9, 1], opacity: [0, 1] }}
                      whileHover={{ 
                        y: -8, 
                        boxShadow: "0 20px 40px rgba(3, 140, 127, 0.15)",
                      }}
                      viewport={{ once: false, amount: 0.5 }}
                      transition={{ duration: 0.4 }}
                    >
                      {/* Glow effect on hover */}
                      <div className="absolute inset-0 bg-gradient-to-br from-kipeto-green/0 via-kipeto-green/0 to-kipeto-green/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      
                      <div className="relative flex flex-col items-center text-center">
                        {/* Year Badge & Icon */}
                        <div className="flex items-center gap-1.5 mb-2">
                          <div 
                            className="w-10 h-10 rounded-full text-white flex items-center justify-center group-hover:scale-110 transition-transform relative overflow-hidden" 
                            style={{ 
                              fontSize: '0.7rem', 
                              fontWeight: 700,
                              background: 'linear-gradient(135deg, #038C7F 0%, #0C3C36 100%)',
                              boxShadow: '0 4px 12px -2px rgba(3, 140, 127, 0.5), 0 3px 6px -1px rgba(3, 140, 127, 0.35), inset 0 1px 0 rgba(255, 255, 255, 0.3), inset 0 -1px 0 rgba(0, 0, 0, 0.1)'
                            }}
                          >
                            <div 
                              className="absolute inset-0" 
                              style={{
                                background: 'radial-gradient(circle at 30% 30%, rgba(255, 255, 255, 0.3) 0%, transparent 60%)'
                              }}
                            />
                            <span className="relative z-10">{milestone.year}</span>
                          </div>
                          <div className="w-6 h-6 rounded-full bg-kipeto-green/10 flex items-center justify-center group-hover:bg-kipeto-green/20 transition-colors">
                            <Icon size={12} className="text-kipeto-green" />
                          </div>
                        </div>
                        
                        {/* Text Content */}
                        <div>
                          <h3 className="text-deep-green mb-0.5" style={{ fontSize: '0.7rem', fontWeight: 600 }}>
                            {milestone.title}
                          </h3>
                          <p className="text-deep-green/70" style={{ fontSize: '0.6rem', lineHeight: '1.3' }}>
                            {milestone.description}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                    
                    {/* Connecting Line */}
                    <motion.div 
                      className={`w-0.5 bg-gradient-to-b from-kipeto-green to-light-mint ${isAbove ? 'h-6' : 'h-6 order-first'}`}
                      initial={{ scaleY: 0, originY: isAbove ? 1 : 0 }}
                      whileInView={{ scaleY: 1 }}
                      viewport={{ once: false, amount: 0.5 }}
                      transition={{ duration: 0.4, delay: 0.2 }}
                    />
                    
                    {/* Dot on the line with pulse */}
                    <motion.div 
                      className="relative"
                      whileInView={{ scale: [0, 1.2, 1] }}
                      viewport={{ once: false, amount: 0.5 }}
                      transition={{ duration: 0.5, delay: 0.3 }}
                    >
                      {/* Pulsing glow */}
                      <motion.div
                        className="absolute inset-0 w-3 h-3 rounded-full bg-kipeto-green"
                        animate={{ scale: [1, 1.8, 1], opacity: [0.5, 0, 0.5] }}
                        transition={{ duration: 2, repeat: Infinity }}
                      />
                      <div className="w-3 h-3 rounded-full bg-kipeto-green border-2 border-warm-sand relative z-10" />
                    </motion.div>
                  </motion.div>
                );
              })}
            </div>
          </div>
          
          {/* Progress Indicator */}
          <motion.div 
            className="mt-12 text-center"
            style={{ opacity: scrollYProgress }}
          >
            <div className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm">
              <div className="w-32 h-1 bg-light-mint/40 rounded-full overflow-hidden">
                <motion.div 
                  className="h-full bg-kipeto-green rounded-full"
                  style={{ width: lineProgress }}
                />
              </div>
              <span className="text-deep-green/60" style={{ fontSize: '0.75rem', fontWeight: 500 }}>
                Journey Progress
              </span>
            </div>
          </motion.div>
        </div>

        {/* Tablet Timeline - 2 columns */}
        <div className="hidden md:block lg:hidden">
          <div className="grid grid-cols-2 gap-6">
            {milestones.map((milestone, index) => {
              const Icon = milestone.icon;
              
              return (
                <motion.div
                  key={milestone.year}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  whileHover={{ y: -4, boxShadow: "0 12px 24px rgba(3, 140, 127, 0.15)" }}
                >
                  <div className="bg-white rounded-xl p-6 shadow-sm h-full group cursor-pointer relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-kipeto-green/0 via-kipeto-green/0 to-kipeto-green/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    
                    <div className="relative">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-8 h-8 rounded-full bg-kipeto-green/10 flex items-center justify-center group-hover:bg-kipeto-green/20 transition-colors">
                          <Icon size={16} className="text-kipeto-green" />
                        </div>
                        <div 
                          className="w-12 h-12 rounded-full text-white flex items-center justify-center group-hover:scale-110 transition-transform relative overflow-hidden" 
                          style={{ 
                            fontSize: '1rem', 
                            fontWeight: 700,
                            background: 'linear-gradient(135deg, #038C7F 0%, #0C3C36 100%)',
                            boxShadow: '0 4px 12px -2px rgba(3, 140, 127, 0.5), 0 3px 6px -1px rgba(3, 140, 127, 0.35), inset 0 1px 0 rgba(255, 255, 255, 0.3), inset 0 -1px 0 rgba(0, 0, 0, 0.1)'
                          }}
                        >
                          <div 
                            className="absolute inset-0" 
                            style={{
                              background: 'radial-gradient(circle at 30% 30%, rgba(255, 255, 255, 0.3) 0%, transparent 60%)'
                            }}
                          />
                          <span className="relative z-10">'{milestone.year.slice(2)}</span>
                        </div>
                      </div>
                      <h3 className="text-deep-green mb-2">{milestone.title}</h3>
                      <p className="text-deep-green/70">
                        {milestone.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Mobile Timeline - Vertical line with cards */}
        <div className="md:hidden">
          <div className="relative">
            {/* Vertical Line */}
            <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-light-mint/40" />
            
            {/* Animated vertical progress line */}
            <motion.div
              className="absolute left-4 top-0 w-0.5 bg-gradient-to-b from-kipeto-green to-light-mint"
              style={{ height: lineProgress }}
            />
            
            {/* Timeline Items */}
            <div className="space-y-6">
              {milestones.map((milestone, index) => {
                const Icon = milestone.icon;
                
                return (
                  <motion.div
                    key={milestone.year}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1, duration: 0.5 }}
                    className="relative flex gap-6 items-start"
                  >
                    {/* Dot with pulse */}
                    <div className="relative z-10 flex-shrink-0">
                      <motion.div
                        className="absolute inset-0 w-3 h-3 rounded-full bg-kipeto-green mt-2"
                        animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
                        transition={{ duration: 2, repeat: Infinity }}
                      />
                      <div className="w-3 h-3 rounded-full bg-kipeto-green border-2 border-warm-sand mt-2 relative" />
                    </div>
                    
                    {/* Card */}
                    <motion.div 
                      className="bg-white rounded-xl p-4 shadow-sm flex-1 relative overflow-hidden group"
                      whileHover={{ scale: 1.02 }}
                    >
                      <div className="absolute inset-0 bg-gradient-to-br from-kipeto-green/0 via-kipeto-green/0 to-kipeto-green/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      
                      <div className="relative">
                        <div className="flex items-center gap-3 mb-2">
                          <div className="w-8 h-8 rounded-full bg-kipeto-green/10 flex items-center justify-center">
                            <Icon size={16} className="text-kipeto-green" />
                          </div>
                          <div 
                            className="w-12 h-12 rounded-full text-white flex items-center justify-center relative overflow-hidden" 
                            style={{ 
                              fontSize: '1rem', 
                              fontWeight: 700,
                              background: 'linear-gradient(135deg, #038C7F 0%, #0C3C36 100%)',
                              boxShadow: '0 4px 12px -2px rgba(3, 140, 127, 0.5), 0 3px 6px -1px rgba(3, 140, 127, 0.35), inset 0 1px 0 rgba(255, 255, 255, 0.3), inset 0 -1px 0 rgba(0, 0, 0, 0.1)'
                            }}
                          >
                            <div 
                              className="absolute inset-0" 
                              style={{
                                background: 'radial-gradient(circle at 30% 30%, rgba(255, 255, 255, 0.3) 0%, transparent 60%)'
                              }}
                            />
                            <span className="relative z-10">{milestone.year}</span>
                          </div>
                        </div>
                        <h3 className="text-deep-green mb-2">{milestone.title}</h3>
                        <p className="text-deep-green/70">
                          {milestone.description}
                        </p>
                      </div>
                    </motion.div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}