import { motion } from 'motion/react';
import { Home, Droplet, Users, TreePine, Shield, Target, Zap, TrendingUp, Leaf } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

const impacts = [
  {
    icon: Home,
    value: '83',
    label: 'Homes Built',
    description: 'New housing for local community members'
  },
  {
    icon: Droplet,
    value: '4',
    label: 'Boreholes Installed',
    description: 'Clean water access for communities'
  },
  {
    icon: Users,
    value: '400+',
    label: 'Local Jobs Created',
    description: 'Employment opportunities during construction and operations'
  },
  {
    icon: TreePine,
    value: '66,500',
    label: 'Tonnes CO₂ Offset',
    description: 'Annual carbon emissions reduction'
  },
  {
    icon: Shield,
    value: '100%',
    label: 'Bird Protection',
    description: 'Shut-Down-On-Demand system for wildlife safety'
  },
  {
    icon: Target,
    value: '3',
    label: 'UN SDGs',
    description: 'Aligned with Goals 7, 8, and 15'
  }
];

const sdgs = [
  {
    number: 7,
    title: 'Affordable and Clean Energy',
    description: 'Providing 100MW of renewable wind power',
    icon: Zap
  },
  {
    number: 8,
    title: 'Decent Work and Economic Growth',
    description: 'Creating 400+ jobs and economic opportunities',
    icon: TrendingUp
  },
  {
    number: 15,
    title: 'Life on Land',
    description: 'Protecting biodiversity and wildlife habitats',
    icon: Leaf
  }
];

export function CommunityImpact() {
  return (
    <section id="our-community" className="py-24 bg-warm-sand">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-deep-green mb-4">Community & Impact</h2>
          <p className="text-deep-green/70 max-w-3xl mx-auto">
            Beyond generating clean energy, Kipeto Energy is committed to creating lasting positive 
            impact for local communities and the environment.
          </p>
        </motion.div>

        {/* Impact Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          {impacts.map((impact, index) => (
            <motion.div
              key={impact.label}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
              className="bg-white rounded-3xl p-8 shadow-md hover:shadow-xl transition-all"
            >
              <div 
                className="w-20 h-20 rounded-2xl flex items-center justify-center mb-6 relative overflow-hidden"
                style={{
                  background: 'linear-gradient(135deg, #038C7F 0%, #0C3C36 100%)',
                  boxShadow: '0 10px 25px -5px rgba(3, 140, 127, 0.4), 0 8px 10px -6px rgba(3, 140, 127, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.3), inset 0 -1px 0 rgba(0, 0, 0, 0.1)'
                }}
              >
                <div 
                  className="absolute inset-0" 
                  style={{
                    background: 'radial-gradient(circle at 30% 30%, rgba(255, 255, 255, 0.3) 0%, transparent 60%)'
                  }}
                />
                <impact.icon size={38} className="text-white relative z-10" strokeWidth={1.5} />
              </div>
              <div className="text-kipeto-green mb-2" style={{ fontSize: '2.5rem', fontWeight: 700, lineHeight: 1.1 }}>
                {impact.value}
              </div>
              <div className="text-deep-green mb-2" style={{ fontSize: '1.125rem', fontWeight: 600 }}>
                {impact.label}
              </div>
              <p className="text-deep-green/60" style={{ fontSize: '0.9375rem' }}>
                {impact.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Community Images */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-20">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative rounded-3xl overflow-hidden shadow-lg h-[400px]"
          >
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1761998892650-2dbe15c9c26e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwY29tbXVuaXR5JTIwc3VzdGFpbmFibGV8ZW58MXx8fHwxNzY0ODM4ODU2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Community development"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-deep-green/70 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
              <h4 className="mb-2">Community Development</h4>
              <p style={{ fontSize: '0.9375rem' }}>
                Building homes and infrastructure to support thriving local communities
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative rounded-3xl overflow-hidden shadow-lg h-[400px]"
          >
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1758906785436-ea65c5c9a41e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZW5ld2FibGUlMjBlbmVyZ3klMjB3b3JrZXJzfGVufDF8fHx8MTc2NDgzODg1N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Local employment"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-kipeto-green/70 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
              <h4 className="mb-2">Local Employment</h4>
              <p style={{ fontSize: '0.9375rem' }}>
                Creating sustainable job opportunities and skills development
              </p>
            </div>
          </motion.div>
        </div>

        {/* UN SDGs */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-white rounded-3xl p-8 lg:p-12 shadow-lg"
        >
          <div className="text-center mb-12">
            <h3 className="text-deep-green mb-4">Aligned with UN Sustainable Development Goals</h3>
            <p className="text-deep-green/70 max-w-2xl mx-auto">
              Our work directly contributes to three United Nations Sustainable Development Goals
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {sdgs.map((sdg, index) => (
              <motion.div
                key={sdg.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15, duration: 0.5 }}
                className="text-center"
              >
                <div 
                  className="w-36 h-36 mx-auto mb-6 rounded-3xl flex flex-col items-center justify-center relative overflow-hidden"
                  style={{
                    background: 'linear-gradient(135deg, #A9D1CF 0%, #038C7F 50%, #0C3C36 100%)',
                    boxShadow: '0 15px 35px -10px rgba(3, 140, 127, 0.5), 0 10px 20px -8px rgba(3, 140, 127, 0.35), inset 0 2px 4px rgba(255, 255, 255, 0.4), inset 0 -2px 4px rgba(0, 0, 0, 0.15)'
                  }}
                >
                  <div 
                    className="absolute inset-0" 
                    style={{
                      background: 'radial-gradient(circle at 35% 35%, rgba(255, 255, 255, 0.35) 0%, transparent 65%)'
                    }}
                  />
                  <div 
                    className="absolute inset-0 rounded-3xl"
                    style={{
                      border: '1px solid rgba(255, 255, 255, 0.4)',
                      borderBottom: '1px solid rgba(255, 255, 255, 0.15)'
                    }}
                  />
                  <sdg.icon size={48} className="text-white relative z-10 mb-2" strokeWidth={1.75} />
                  <span className="text-white relative z-10" style={{ fontSize: '1.5rem', fontWeight: 700, textShadow: '0 2px 8px rgba(0, 0, 0, 0.2)' }}>
                    Goal {sdg.number}
                  </span>
                </div>
                <h4 className="text-deep-green mb-2">{sdg.title}</h4>
                <p className="text-deep-green/70" style={{ fontSize: '0.9375rem' }}>
                  {sdg.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}