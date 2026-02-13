import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

export default function CTA() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section id="cta" className="py-24 bg-gradient-to-b from-white via-gray-50 to-white relative overflow-hidden" ref={ref}>
      {/* Decorative Elements */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
      <div className="absolute top-40 right-10 w-72 h-72 bg-purple-100 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
      <div className="absolute -bottom-8 left-1/2 w-72 h-72 bg-indigo-100 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        {/* Main CTA Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="bg-gradient-to-br from-navy-900 via-gray-900 to-navy-900 rounded-3xl overflow-hidden shadow-2xl"
        >
          <div className="relative px-8 py-16 lg:px-16 lg:py-20">
            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 to-purple-600/10"></div>
            
            {/* Grid Pattern */}
            <div className="absolute inset-0 opacity-5" style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23ffffff' fill-opacity='1' fill-rule='evenodd'%3E%3Cpath d='M0 40L40 0H20L0 20M40 40V20L20 40'/%3E%3C/g%3E%3C/svg%3E")`
            }}></div>

            <div className="relative grid lg:grid-cols-2 gap-12 items-center">
              {/* Left Content */}
              <div className="text-white">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.2 }}
                >
                  <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full mb-6">
                    <i className="ri-vip-crown-line text-yellow-400"></i>
                    <span className="text-sm font-semibold">Enterprise-Ready Platform</span>
                  </div>

                  <h2 className="text-4xl lg:text-5xl font-display font-bold mb-6 leading-tight">
                    Scale Your Business
                    <br />
                    <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                      Without Limits
                    </span>
                  </h2>

                  <p className="text-lg text-gray-300 mb-8 leading-relaxed">
                    Join 500,000+ teams using CloudFlow to automate workflows, boost productivity, and drive growth. Start your 14-day free trial today.
                  </p>

                  {/* Feature List */}
                  <div className="space-y-3 mb-8">
                    {[
                      'Full access to all premium features',
                      'Unlimited team members & projects',
                      'Priority support & onboarding',
                      'Cancel anytime, no questions asked'
                    ].map((feature, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={inView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                        className="flex items-center gap-3"
                      >
                        <div className="w-5 h-5 flex items-center justify-center bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex-shrink-0">
                          <i className="ri-check-line text-xs text-white"></i>
                        </div>
                        <span className="text-sm text-gray-300">{feature}</span>
                      </motion.div>
                    ))}
                  </div>

                  {/* Trust Badges */}
                  <div className="flex flex-wrap items-center gap-6 pt-6 border-t border-white/10">
                    <div className="flex items-center gap-2">
                      <i className="ri-shield-check-line text-green-400 text-xl"></i>
                      <span className="text-sm text-gray-400">SOC 2 Certified</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <i className="ri-lock-line text-green-400 text-xl"></i>
                      <span className="text-sm text-gray-400">GDPR Compliant</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <i className="ri-star-fill text-yellow-400 text-xl"></i>
                      <span className="text-sm text-gray-400">4.9/5 Rating</span>
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* Right Form */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="bg-white rounded-2xl p-8 shadow-xl"
              >
                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold text-navy-900 mb-2">Start Your Free Trial</h3>
                  <p className="text-sm text-gray-600">No credit card required • 14 days free</p>
                </div>

                <form className="space-y-4">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                      Full Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-sm"
                      placeholder="John Doe"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                      Work Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-sm"
                      placeholder="you@company.com"
                    />
                  </div>

                  <div>
                    <label htmlFor="company" className="block text-sm font-medium text-gray-700 mb-2">
                      Company Name
                    </label>
                    <input
                      type="text"
                      id="company"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-sm"
                      placeholder="Acme Inc."
                    />
                  </div>

                  <div>
                    <label htmlFor="team-size" className="block text-sm font-medium text-gray-700 mb-2">
                      Team Size
                    </label>
                    <select
                      id="team-size"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-sm cursor-pointer"
                    >
                      <option>1-10 employees</option>
                      <option>11-50 employees</option>
                      <option>51-200 employees</option>
                      <option>201-500 employees</option>
                      <option>500+ employees</option>
                    </select>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-lg hover:shadow-xl transition-all cursor-pointer whitespace-nowrap group"
                  >
                    Get Started Free
                    <i className="ri-arrow-right-line ml-2 group-hover:translate-x-1 transition-transform inline-block"></i>
                  </button>

                  <p className="text-xs text-center text-gray-500 mt-4">
                    By signing up, you agree to our{' '}
                    <a href="#terms" className="text-blue-600 hover:underline cursor-pointer">Terms</a>
                    {' '}and{' '}
                    <a href="#privacy" className="text-blue-600 hover:underline cursor-pointer">Privacy Policy</a>
                  </p>
                </form>
              </motion.div>
            </div>
          </div>
        </motion.div>

        {/* Bottom Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8"
        >
          {[
            { icon: 'ri-team-line', value: '500K+', label: 'Active Teams' },
            { icon: 'ri-global-line', value: '150+', label: 'Countries' },
            { icon: 'ri-time-line', value: '99.9%', label: 'Uptime SLA' },
            { icon: 'ri-award-line', value: '4.9/5', label: 'Customer Rating' }
          ].map((stat, index) => (
            <div key={index} className="text-center">
              <div className="w-12 h-12 flex items-center justify-center bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl mx-auto mb-3">
                <i className={`${stat.icon} text-2xl bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent`}></i>
              </div>
              <div className="text-3xl font-bold text-navy-900 mb-1">{stat.value}</div>
              <div className="text-sm text-gray-600">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
