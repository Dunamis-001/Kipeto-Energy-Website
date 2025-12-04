import { motion } from 'motion/react';
import { Handshake, ExternalLink, DollarSign } from 'lucide-react';
import dfcLogo from 'figma:asset/7e3f444bddcb1490c8ce812579f4e29c512e435a.png';
import atidiLogo from 'figma:asset/524a81ce52860109c99d7566ce482db5fc0bb38b.png';
import tncLogo from 'figma:asset/ffdbea1b2d5ef80c153b5bd93aea7410412d5bc9.png';

const partners = [
  {
    name: 'U.S. Development Finance Corporation',
    logo: dfcLogo,
    description: 'Provided over $230 million of external debt financing, supporting the development and construction of the Kipeto Wind Farm.',
    contribution: '$230M+ Debt Financing',
    url: 'https://www.dfc.gov/'
  },
  {
    name: 'African Trade Insurance Agency',
    logo: atidiLogo,
    description: 'Provided a critical liquidity facility to support the project\'s financial stability and operational continuity.',
    contribution: 'Liquidity Facility',
    url: 'https://www.ati-aca.org/'
  },
  {
    name: 'The Nature Conservancy',
    logo: tncLogo,
    description: 'Contributed an innovative nature-based loan towards Kipeto\'s biodiversity programme, advancing conservation efforts.',
    contribution: 'Nature-Based Loan',
    url: 'https://www.nature.org/'
  }
];

export function Partners() {
  return (
    <section id="our-partners" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-light-mint/30 px-4 py-2 rounded-full mb-4 shadow-sm">
            <Handshake size={20} className="text-kipeto-green" />
            <span className="text-kipeto-green" style={{ fontSize: '0.875rem', fontWeight: 600 }}>
              Financial & Development Partners
            </span>
          </div>
          <h2 className="text-deep-green mb-4">Our Partners</h2>
          <p className="text-deep-green/70 max-w-3xl mx-auto">
            Kipeto is supported by leading international development finance institutions and 
            conservation organizations who share our vision for sustainable energy in Africa.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {partners.map((partner, index) => (
            <motion.div
              key={partner.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15, duration: 0.6 }}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
              className="bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all overflow-hidden border border-light-mint/20"
            >
              {/* Logo Header */}
              <div className="h-40 bg-gradient-to-br from-light-mint/10 to-white flex items-center justify-center p-6">
                <img 
                  src={partner.logo} 
                  alt={partner.name}
                  className="max-w-full max-h-full object-contain"
                />
              </div>

              {/* Card Content */}
              <div className="p-6">
                <div className="mb-4">
                  <div className="inline-flex items-center gap-2 bg-kipeto-green/10 px-3 py-1 rounded-full mb-3">
                    <DollarSign size={14} className="text-kipeto-green" />
                    <span className="text-kipeto-green" style={{ fontSize: '0.75rem', fontWeight: 600 }}>
                      {partner.contribution}
                    </span>
                  </div>
                  <h3 className="text-deep-green" style={{ fontSize: '1.125rem' }}>{partner.name}</h3>
                </div>
                
                <p className="text-deep-green/70 mb-6" style={{ fontSize: '0.9375rem', lineHeight: 1.7 }}>
                  {partner.description}
                </p>

                <motion.a
                  href={partner.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ x: 5 }}
                  className="inline-flex items-center gap-2 text-kipeto-green hover:text-deep-green transition-colors"
                  style={{ fontSize: '0.875rem', fontWeight: 600 }}
                >
                  Learn More
                  <ExternalLink size={14} />
                </motion.a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Financial Summary */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="mt-16 bg-gradient-to-r from-light-mint/20 to-kipeto-green/10 rounded-3xl p-8 border border-light-mint/30"
        >
          <div className="max-w-3xl mx-auto text-center">
            <h3 className="text-deep-green mb-4">Collaborative Financing</h3>
            <p className="text-deep-green/70" style={{ fontSize: '1rem', lineHeight: 1.7 }}>
              Through strategic partnerships with international development finance institutions and 
              conservation organizations, Kipeto Energy secured comprehensive funding that supports 
              both our renewable energy mission and commitment to environmental stewardship.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
