import { motion } from 'framer-motion';

const Hero = () => {
  const companies = [
    { name: 'TechCorp', logo: 'ri-building-line' },
    { name: 'DataFlow', logo: 'ri-database-2-line' },
    { name: 'CloudNet', logo: 'ri-cloud-line' },
    { name: 'SecureBase', logo: 'ri-shield-check-line' },
    { name: 'InnovateLab', logo: 'ri-lightbulb-line' },
  ];

  return (
    <section className="relative min-h-screen flex items-center bg-gradient-to-b from-blue-50/50 via-purple-50/30 to-white pt-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-20 w-full">
        <div className="flex flex-col items-center text-center">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center space-x-2 px-4 py-2 bg-white border border-gray-200 rounded-full mb-8 cursor-pointer hover:border-primary-500 transition-colors"
          >
            <i className="ri-sparkling-line text-accent-600"></i>
            <span className="text-sm font-medium text-gray-700">Now Available: AI-Powered Analytics</span>
          </motion.div>

          {/* Main Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-6xl lg:text-7xl font-display font-bold text-navy-900 leading-tight mb-6 max-w-5xl"
          >
            Transform Your Business
            <br />
            <span className="bg-gradient-to-r from-primary-600 to-accent-600 bg-clip-text text-transparent">
              With Intelligent Automation
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl text-gray-600 mb-10 max-w-3xl leading-relaxed"
          >
            Streamline workflows, boost productivity, and scale your operations with our cutting-edge SaaS platform trusted by over 500,000 teams worldwide.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-5 mb-16"
          >
            <a
              href="#trial"
              className="w-52 h-14 flex items-center justify-center bg-gradient-to-r from-primary-600 to-accent-600 text-white text-base font-semibold rounded-lg hover:shadow-xl transition-all cursor-pointer whitespace-nowrap"
            >
              Start Free Trial
            </a>
            <a
              href="#demo"
              className="w-52 h-14 flex items-center justify-center bg-transparent border-2 border-navy-900 text-navy-900 text-base font-semibold rounded-lg hover:bg-navy-900 hover:text-white transition-all cursor-pointer whitespace-nowrap"
            >
              Watch Demo
            </a>
          </motion.div>

          {/* Trust Badges */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="w-full"
          >
            <p className="text-sm text-gray-500 mb-6 uppercase tracking-wide">Trusted by Industry Leaders</p>
            <div className="flex flex-wrap items-center justify-center gap-8 lg:gap-12">
              {companies.map((company, index) => (
                <div
                  key={index}
                  className="flex items-center space-x-2 opacity-60 hover:opacity-100 transition-opacity cursor-pointer"
                >
                  <div className="w-8 h-8 flex items-center justify-center">
                    <i className={`${company.logo} text-2xl text-gray-600`}></i>
                  </div>
                  <span className="text-lg font-semibold text-gray-700">{company.name}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
