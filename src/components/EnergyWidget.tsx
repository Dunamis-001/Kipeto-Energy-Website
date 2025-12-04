import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Zap, TrendingUp, Wind } from 'lucide-react';

export function EnergyWidget() {
  const [currentOutput, setCurrentOutput] = useState(87);
  const [householdsPowered, setHouseholdsPowered] = useState(217500);

  useEffect(() => {
    const interval = setInterval(() => {
      // Simulate real-time fluctuation in energy output (80-95 MW)
      const newOutput = 80 + Math.random() * 15;
      setCurrentOutput(Math.round(newOutput * 10) / 10);
      setHouseholdsPowered(Math.round(newOutput * 2500));
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-gradient-to-br from-kipeto-green to-deep-green rounded-3xl p-8 lg:p-12 shadow-2xl text-white"
        >
          <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse" />
                <span style={{ fontSize: '0.875rem', fontWeight: 600 }} className="text-white/80">
                  LIVE ENERGY PRODUCTION
                </span>
              </div>
              <h3>Real-Time Wind Farm Status</h3>
            </div>
            <Wind size={48} className="text-white/30" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Current Output */}
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6">
              <div className="flex items-center gap-2 mb-4">
                <Zap size={24} className="text-green-400" />
                <span style={{ fontSize: '0.9375rem', fontWeight: 500 }} className="text-white/80">
                  Current Output
                </span>
              </div>
              <motion.div
                key={currentOutput}
                initial={{ scale: 1.1, opacity: 0.5 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.3 }}
                className="flex items-baseline gap-2"
              >
                <span style={{ fontSize: '3rem', fontWeight: 700, lineHeight: 1 }}>
                  {currentOutput}
                </span>
                <span style={{ fontSize: '1.5rem', fontWeight: 600 }} className="text-white/60">
                  MW
                </span>
              </motion.div>
            </div>

            {/* Households Powered */}
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6">
              <div className="flex items-center gap-2 mb-4">
                <TrendingUp size={24} className="text-blue-400" />
                <span style={{ fontSize: '0.9375rem', fontWeight: 500 }} className="text-white/80">
                  Households Powered
                </span>
              </div>
              <motion.div
                key={householdsPowered}
                initial={{ scale: 1.1, opacity: 0.5 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.3 }}
                className="flex items-baseline gap-2"
              >
                <span style={{ fontSize: '3rem', fontWeight: 700, lineHeight: 1 }}>
                  {householdsPowered.toLocaleString()}
                </span>
              </motion.div>
            </div>

            {/* Efficiency */}
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6">
              <div className="flex items-center gap-2 mb-4">
                <Wind size={24} className="text-cyan-400" />
                <span style={{ fontSize: '0.9375rem', fontWeight: 500 }} className="text-white/80">
                  System Status
                </span>
              </div>
              <div className="flex items-baseline gap-2 mb-4">
                <span style={{ fontSize: '3rem', fontWeight: 700, lineHeight: 1 }}>
                  {Math.round((currentOutput / 100) * 100)}
                </span>
                <span style={{ fontSize: '1.5rem', fontWeight: 600 }} className="text-white/60">
                  %
                </span>
              </div>
              <div className="w-full bg-white/20 rounded-full h-2">
                <motion.div
                  className="bg-green-400 h-2 rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: `${(currentOutput / 100) * 100}%` }}
                  transition={{ duration: 0.5 }}
                />
              </div>
            </div>
          </div>

          <div className="mt-8 pt-8 border-t border-white/20">
            <div className="flex items-center justify-between flex-wrap gap-4">
              <div>
                <p style={{ fontSize: '0.875rem' }} className="text-white/60 mb-1">
                  Last updated: {new Date().toLocaleTimeString()}
                </p>
                <p style={{ fontSize: '0.875rem' }} className="text-white/80">
                  60 turbines operational • Wind conditions optimal
                </p>
              </div>
              <Wind size={32} className="text-white/40" />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}