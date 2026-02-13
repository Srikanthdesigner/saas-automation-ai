import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

export default function Features() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const features = [
    {
      title: 'Enterprise-Grade Security',
      description: 'Bank-level encryption, SOC 2 compliance, and advanced threat protection ensure your data remains secure at all times.',
      image: 'https://readdy.ai/api/search-image?query=modern%20cybersecurity%20digital%20shield%20with%20glowing%20blue%20purple%20accents%20floating%20in%20minimalist%20space%20abstract%20technology%20protection%20concept%20clean%20white%20environment%20soft%20lighting%20professional%20atmosphere&width=600&height=500&seq=feat1bluepurple&orientation=landscape',
      icon: 'ri-shield-check-line',
      stats: '99.9% Uptime',
      color: 'from-blue-500 to-purple-500',
    },
    {
      title: 'Real-Time Collaboration',
      description: 'Work seamlessly with your team across time zones. Share insights, assign tasks, and track progress in real-time.',
      image: 'https://readdy.ai/api/search-image?query=modern%20workspace%20collaboration%20concept%20with%20floating%20digital%20interface%20elements%20blue%20purple%20holographic%20displays%20abstract%20professional%20environment%20clean%20minimalist%20background%20soft%20ambient%20lighting&width=600&height=500&seq=feat2bluepurple&orientation=landscape',
      icon: 'ri-team-line',
      stats: '500K+ Teams',
      color: 'from-purple-500 to-blue-500',
    },
    {
      title: 'AI-Powered Insights',
      description: 'Leverage machine learning algorithms to uncover hidden patterns, predict trends, and make data-driven decisions.',
      image: 'https://readdy.ai/api/search-image?query=artificial%20intelligence%20neural%20network%20visualization%20with%20glowing%20blue%20purple%20data%20streams%20abstract%20futuristic%20technology%20concept%20clean%20white%20background%20modern%20digital%20interface%20professional%20atmosphere&width=600&height=500&seq=feat3bluepurple&orientation=landscape',
      icon: 'ri-brain-line',
      stats: '10x Faster',
      color: 'from-blue-500 to-indigo-500',
    },
  ];

  return (
    <section id="features" className="py-24 bg-gradient-to-b from-white to-gray-50 relative overflow-hidden" ref={ref}>
      {/* Decorative Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-10 w-72 h-72 bg-gradient-to-br from-blue-200/20 to-purple-200/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-gradient-to-tr from-purple-200/20 to-blue-200/20 rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center space-x-2 px-4 py-2 bg-white border border-gray-200 rounded-full mb-6 shadow-sm">
            <i className="ri-star-line text-purple-600"></i>
            <span className="text-sm font-medium text-gray-700">Platform Features</span>
          </div>
          <h2 className="text-5xl lg:text-6xl font-display font-bold text-navy-900 leading-tight mb-6">
            Everything You Need to
            <br />
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Scale Your Business
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Our comprehensive platform provides all the tools and features your team needs to work smarter, faster, and more efficiently.
          </p>
        </motion.div>

        {/* Features List */}
        <div className="space-y-24">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: index * 0.2 }}
              className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} items-center gap-12 lg:gap-16`}
            >
              {/* Image Side */}
              <div className="w-full lg:w-1/2">
                <div className="relative group">
                  {/* Gradient Border Effect */}
                  <div className={`absolute -inset-1 bg-gradient-to-r ${feature.color} rounded-3xl blur-lg opacity-25 group-hover:opacity-40 transition-opacity duration-500`}></div>
                  
                  {/* Image Container */}
                  <div className="relative bg-white rounded-2xl overflow-hidden shadow-xl">
                    <div className="relative w-full h-96">
                      <img
                        src={feature.image}
                        alt={feature.title}
                        className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-navy-900/60 via-transparent to-transparent"></div>
                      
                      {/* Stats Badge */}
                      <div className="absolute bottom-6 left-6 px-5 py-3 bg-white/95 backdrop-blur-sm rounded-xl shadow-lg">
                        <div className="flex items-center space-x-2">
                          <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${feature.color}`}></div>
                          <span className="text-sm font-bold text-navy-900">{feature.stats}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Content Side */}
              <div className="w-full lg:w-1/2">
                <div className="space-y-6">
                  {/* Icon Badge */}
                  <div className={`inline-flex w-16 h-16 items-center justify-center bg-gradient-to-br ${feature.color} rounded-2xl shadow-lg`}>
                    <i className={`${feature.icon} text-3xl text-white`}></i>
                  </div>

                  {/* Title */}
                  <h3 className="text-4xl lg:text-5xl font-bold text-navy-900 leading-tight">
                    {feature.title}
                  </h3>

                  {/* Description */}
                  <p className="text-lg text-gray-600 leading-relaxed">
                    {feature.description}
                  </p>

                  {/* Feature Points */}
                  <div className="space-y-3 pt-4">
                    {[
                      'Advanced security protocols',
                      'Real-time monitoring & alerts',
                      'Seamless integration capabilities',
                    ].map((point, idx) => (
                      <div key={idx} className="flex items-center space-x-3">
                        <div className={`w-6 h-6 flex items-center justify-center bg-gradient-to-br ${feature.color} rounded-full flex-shrink-0`}>
                          <i className="ri-check-line text-sm text-white"></i>
                        </div>
                        <span className="text-base text-gray-700">{point}</span>
                      </div>
                    ))}
                  </div>

                  {/* Learn More Link */}
                  <div className="pt-4">
                    <a
                      href="#learn"
                      className={`inline-flex items-center space-x-2 text-base font-semibold bg-gradient-to-r ${feature.color} bg-clip-text text-transparent hover:space-x-3 transition-all cursor-pointer group`}
                    >
                      <span>Learn More</span>
                      <i className="ri-arrow-right-line text-lg group-hover:translate-x-1 transition-transform"></i>
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-32 text-center"
        >
          <div className="relative inline-block">
            {/* Gradient Border */}
            <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl blur opacity-25"></div>
            
            {/* Content */}
            <div className="relative bg-white rounded-2xl p-10 shadow-xl">
              <div className="flex flex-col sm:flex-row items-center space-y-6 sm:space-y-0 sm:space-x-8">
                <div className="text-left">
                  <h4 className="text-2xl font-bold text-navy-900 mb-2">
                    Ready to experience the difference?
                  </h4>
                  <p className="text-base text-gray-600">
                    Join thousands of teams already using CloudFlow
                  </p>
                </div>
                <a
                  href="#trial"
                  className="whitespace-nowrap px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white text-base font-semibold rounded-lg hover:shadow-xl hover:scale-105 transition-all cursor-pointer"
                >
                  Start Free Trial
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}