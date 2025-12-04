import { motion } from 'motion/react';
import { Leaf, Bird, Heart, AlertCircle } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

const initiatives = [
  {
    icon: Bird,
    title: 'Shut-Down-On-Demand System',
    description: 'Advanced radar and camera technology to detect birds and automatically shut down turbines when necessary, ensuring wildlife safety.'
  },
  {
    icon: Heart,
    title: 'Predator-Proof Bomas',
    description: 'Building predator-proof livestock enclosures for local pastoralists, protecting both livestock and wildlife while supporting coexistence.'
  },
  {
    icon: Leaf,
    title: 'Habitat Conservation',
    description: 'Ongoing monitoring and conservation of natural habitats within and around the wind farm site to protect local ecosystems.'
  },
  {
    icon: AlertCircle,
    title: 'Environmental Monitoring',
    description: 'Continuous environmental impact assessments and biodiversity studies to ensure sustainable operations.'
  }
];

export function Biodiversity() {
  return (
    <section id="biodiversity" className="py-24 bg-gradient-to-b from-sky-blue to-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full mb-4 shadow-sm">
            <Leaf size={20} className="text-kipeto-green" />
            <span className="text-kipeto-green" style={{ fontSize: '0.875rem', fontWeight: 600 }}>
              Environmental Stewardship
            </span>
          </div>
          <h2 className="text-deep-green mb-4">Biodiversity & Conservation</h2>
          <p className="text-deep-green/70 max-w-3xl mx-auto">
            We're committed to protecting Kenya's rich biodiversity while generating clean energy. 
            Our innovative conservation programs ensure harmony between renewable energy and nature.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Wildlife Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl h-[500px]">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1732027198035-0de4dfa73b38?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxLZW55YSUyMHdpbGRsaWZlJTIwc2F2YW5uYXxlbnwxfHx8fDE3NjQ4Mzg4NTd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Kenya wildlife"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-deep-green/60 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                <h3 className="mb-2">Protecting Kenya's Wildlife</h3>
                <p style={{ fontSize: '1rem' }}>
                  Our site is home to diverse wildlife species, and we've implemented comprehensive 
                  measures to ensure their protection and wellbeing.
                </p>
              </div>
            </div>

            {/* Floating Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="absolute -bottom-8 left-8 right-8 bg-white rounded-2xl shadow-xl p-6 grid grid-cols-2 gap-4"
            >
              <div>
                <div className="text-kipeto-green mb-1" style={{ fontSize: '1.875rem', fontWeight: 700 }}>
                  24/7
                </div>
                <p className="text-deep-green/70" style={{ fontSize: '0.875rem' }}>
                  Wildlife Monitoring
                </p>
              </div>
              <div>
                <div className="text-kipeto-green mb-1" style={{ fontSize: '1.875rem', fontWeight: 700 }}>
                  100%
                </div>
                <p className="text-deep-green/70" style={{ fontSize: '0.875rem' }}>
                  Habitat Protected
                </p>
              </div>
            </motion.div>
          </motion.div>

          {/* Initiatives */}
          <div className="space-y-6 lg:pt-8">
            {initiatives.map((initiative, index) => (
              <motion.div
                key={initiative.title}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                whileHover={{ x: 5, transition: { duration: 0.2 } }}
                className="bg-white rounded-2xl p-6 shadow-md hover:shadow-lg transition-all"
              >
                <div className="flex items-start gap-4">
                  <div 
                    className="w-16 h-16 rounded-xl flex items-center justify-center flex-shrink-0 relative overflow-hidden"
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
                    <initiative.icon size={30} className="text-white relative z-10" strokeWidth={1.5} />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-deep-green mb-2">{initiative.title}</h4>
                    <p className="text-deep-green/70" style={{ fontSize: '0.9375rem' }}>
                      {initiative.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Partnership Banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-gradient-to-r from-kipeto-green to-deep-green rounded-3xl p-8 lg:p-12 text-white text-center shadow-xl mt-20"
        >
          <div className="max-w-3xl mx-auto">
            <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <Leaf size={32} className="text-white" />
            </div>
            <h3 className="mb-4">Conservation Partnerships</h3>
            <p style={{ fontSize: '1.125rem', lineHeight: 1.7 }}>
              We work closely with wildlife conservation organizations, environmental experts, and 
              local communities to develop and implement best practices in biodiversity protection. 
              Our commitment extends beyond compliance to active stewardship of Kenya's natural heritage.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="mt-8 bg-white text-kipeto-green px-8 py-4 rounded-full shadow-lg hover:shadow-xl transition-all"
              style={{ fontSize: '1.0625rem', fontWeight: 600 }}
            >
              Learn About Our Environmental Impact
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}