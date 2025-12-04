import { motion } from 'motion/react';
import { Building2, ExternalLink, Users } from 'lucide-react';
import meridiamImage from 'figma:asset/350e1733c626bb6bdf6ad300a37d1c911c0ff0eb.png';
import craftskillsImage from 'figma:asset/eb872b8d7e192c6f09f610791f9f24b50106c379.png';

const shareholders = [
  {
    name: 'Meridiam',
    logo: 'M',
    image: meridiamImage,
    description: 'A leading global investor and asset manager specializing in sustainable public infrastructure. Meridiam brings extensive experience in renewable energy projects across Africa.',
    color: 'from-blue-600 to-blue-800',
    url: 'https://www.meridiam.com/'
  },
  {
    name: 'Craftskills',
    logo: 'C',
    image: craftskillsImage,
    description: 'A Kenyan infrastructure development company committed to delivering world-class projects. Craftskills provides local expertise and ensures community engagement.',
    color: 'from-kipeto-green to-deep-green',
    url: 'https://www.craftskillseastafrica.com/'
  }
];

export function Shareholders() {
  return (
    <section id="our-shareholders" className="py-24 bg-gradient-to-b from-white to-sky-blue">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full mb-4 shadow-sm">
            <Users size={20} className="text-kipeto-green" />
            <span className="text-kipeto-green" style={{ fontSize: '0.875rem', fontWeight: 600 }}>
              Partners & Stakeholders
            </span>
          </div>
          <h2 className="text-deep-green mb-4">Our Shareholders</h2>
          <p className="text-deep-green/70 max-w-3xl mx-auto">
            Kipeto Energy is backed by world-class partners who share our commitment to sustainable 
            development and renewable energy innovation in Africa.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {shareholders.map((shareholder, index) => (
            <motion.div
              key={shareholder.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
              className="bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all overflow-hidden"
            >
              {/* Card Header */}
              <div className={`h-32 ${shareholder.image ? 'relative' : `bg-gradient-to-br ${shareholder.color}`} flex items-center justify-center relative overflow-hidden`}>
                {shareholder.image ? (
                  <>
                    <img 
                      src={shareholder.image} 
                      alt={shareholder.name}
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/20" />
                  </>
                ) : (
                  <>
                    <div className="w-20 h-20 bg-white rounded-2xl flex items-center justify-center shadow-lg">
                      <span className="text-deep-green" style={{ fontSize: '2.5rem', fontWeight: 700 }}>
                        {shareholder.logo}
                      </span>
                    </div>
                    <div className="absolute top-4 right-4">
                      <Building2 size={32} className="text-white/30" />
                    </div>
                  </>
                )}
              </div>

              {/* Card Content */}
              <div className="p-8">
                <h3 className="text-deep-green mb-4">{shareholder.name}</h3>
                <p className="text-deep-green/70 mb-6" style={{ fontSize: '1rem', lineHeight: 1.7 }}>
                  {shareholder.description}
                </p>

                <motion.a
                  href={shareholder.url}
                  whileHover={{ x: 5 }}
                  className="inline-flex items-center gap-2 text-kipeto-green hover:text-deep-green transition-colors"
                  style={{ fontSize: '0.9375rem', fontWeight: 600 }}
                >
                  Learn More
                  <ExternalLink size={16} />
                </motion.a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="mt-16 text-center"
        >
          <div className="bg-white rounded-3xl p-8 shadow-md max-w-3xl mx-auto">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="w-12 h-12 bg-kipeto-green/10 rounded-xl flex items-center justify-center">
                <Building2 size={24} className="text-kipeto-green" />
              </div>
              <h3 className="text-deep-green">Partnership Impact</h3>
            </div>
            <p className="text-deep-green/70">
              Through strong partnerships and shared vision, Kipeto Energy has successfully delivered 
              one of East Africa's most significant renewable energy projects, creating lasting value 
              for communities, investors, and the environment.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}