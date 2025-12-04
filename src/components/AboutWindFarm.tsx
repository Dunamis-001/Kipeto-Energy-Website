import { motion } from 'motion/react';
import { Wind, Zap, Home, MapPin, Cable, Target } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

const metrics = [
  {
    icon: Zap,
    value: '100MW',
    label: 'Onshore Wind Farm',
    description: 'Clean energy capacity'
  },
  {
    icon: Wind,
    value: '60',
    label: 'GE 1.7-103 Turbines',
    description: 'State-of-the-art technology'
  },
  {
    icon: Home,
    value: '250,000+',
    label: 'Households Powered',
    description: 'Reliable renewable energy'
  },
  {
    icon: MapPin,
    value: '33km²',
    label: 'Site Footprint',
    description: 'In the Great Rift Valley'
  },
  {
    icon: Cable,
    value: '17km',
    label: '220kV Grid Connection',
    description: 'Integrated infrastructure'
  },
  {
    icon: Target,
    value: '100%',
    label: 'Renewable',
    description: 'Zero emissions energy'
  }
];

export function AboutWindFarm() {
  return (
    <section id="about-us" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-deep-green mb-4">About the Wind Farm</h2>
          <p className="text-deep-green/70 max-w-3xl mx-auto">
            Located in Kenya's Great Rift Valley, Kipeto Wind Farm is one of East Africa's largest renewable energy projects, 
            delivering clean power to hundreds of thousands of homes.
          </p>
        </motion.div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {metrics.map((metric, index) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
              className="bg-sky-blue rounded-3xl p-8 shadow-sm hover:shadow-lg transition-all"
            >
              <div 
                className="w-16 h-16 rounded-2xl flex items-center justify-center mb-4 relative overflow-hidden"
                style={{
                  background: 'linear-gradient(135deg, #038C7F 0%, #0C3C36 100%)',
                  boxShadow: '0 8px 20px -4px rgba(3, 140, 127, 0.45), 0 6px 10px -3px rgba(3, 140, 127, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.25), inset 0 -1px 0 rgba(0, 0, 0, 0.1)'
                }}
              >
                <div 
                  className="absolute inset-0" 
                  style={{
                    background: 'radial-gradient(circle at 30% 30%, rgba(255, 255, 255, 0.25) 0%, transparent 60%)'
                  }}
                />
                <metric.icon size={30} className="text-white relative z-10" strokeWidth={1.5} />
              </div>
              <div className="text-deep-green mb-2" style={{ fontSize: '2.25rem', fontWeight: 700, lineHeight: 1.2 }}>
                {metric.value}
              </div>
              <div className="text-deep-green mb-1" style={{ fontSize: '1.125rem', fontWeight: 600 }}>
                {metric.label}
              </div>
              <p className="text-deep-green/60" style={{ fontSize: '0.9375rem' }}>
                {metric.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Image Section */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative rounded-3xl overflow-hidden shadow-2xl"
        >
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1563224699-838b293e0af5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aW5kJTIwZmFybSUyMGFlcmlhbHxlbnwxfHx8fDE3NjQ4Mzg4NTZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Kipeto wind farm aerial view"
            className="w-full h-[500px] object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-deep-green/60 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
            <h3 className="mb-2">Strategic Location</h3>
            <p style={{ fontSize: '1rem' }}>
              Positioned in one of Kenya's windiest corridors, our wind farm harnesses natural resources 
              to deliver consistent, reliable renewable energy to the national grid.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}