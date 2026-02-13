import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

export default function Stats() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const stats = [
    { number: '500K+', label: 'Active Users', icon: 'ri-user-line' },
    { number: '99.9%', label: 'Uptime SLA', icon: 'ri-shield-check-line' },
    { number: '24/7', label: 'Support Available', icon: 'ri-customer-service-line' },
    { number: '150+', label: 'Countries Served', icon: 'ri-global-line' },
  ];

  return (
    <section id="stats" className="py-20 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden" ref={ref}>
      {/* Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent-500/10 rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="relative group"
            >
              <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100 hover:border-primary-500/30">
                {/* Icon */}
                <div className="w-14 h-14 flex items-center justify-center bg-gradient-to-br from-primary-500 to-accent-500 rounded-xl mb-6 group-hover:scale-110 transition-transform duration-500">
                  <i className={`${stat.icon} text-2xl text-white`}></i>
                </div>

                {/* Number */}
                <div className="text-5xl font-bold bg-gradient-to-r from-primary-600 to-accent-600 bg-clip-text text-transparent mb-3">
                  {stat.number}
                </div>

                {/* Label */}
                <div className="text-base font-medium text-gray-600">
                  {stat.label}
                </div>

                {/* Decorative Line */}
                <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-primary-500 to-accent-500 rounded-b-2xl transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
