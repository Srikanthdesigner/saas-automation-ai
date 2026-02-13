import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useState } from 'react';

const Testimonials = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const [activeIndex, setActiveIndex] = useState(0);

  const testimonials = [
    {
      quote: "CloudFlow has completely transformed how our team collaborates. The AI-powered insights have helped us make better decisions faster than ever before.",
      name: "Sarah Johnson",
      role: "VP of Operations",
      company: "TechVision Inc.",
      avatar: "https://readdy.ai/api/search-image?query=professional%20female%20executive%20business%20woman%20wearing%20navy%20blazer%20confident%20smile%20corporate%20headshot%20portrait%20clean%20white%20background%20studio%20lighting%20high%20quality%20professional%20photography&width=120&height=120&seq=testimonial-avatar-1&orientation=squarish",
      rating: 5
    },
    {
      quote: "The security features are top-notch. We can finally focus on growing our business without worrying about data breaches or compliance issues.",
      name: "Michael Chen",
      role: "CTO",
      company: "SecureData Solutions",
      avatar: "https://readdy.ai/api/search-image?query=professional%20male%20asian%20technology%20executive%20wearing%20black%20shirt%20confident%20expression%20corporate%20headshot%20portrait%20clean%20white%20background%20studio%20lighting%20high%20quality%20professional%20photography&width=120&height=120&seq=testimonial-avatar-2&orientation=squarish",
      rating: 5
    },
    {
      quote: "Real-time collaboration has never been this seamless. Our distributed team feels more connected than when we were in the same office.",
      name: "Emily Rodriguez",
      role: "Product Manager",
      company: "InnovateLabs",
      avatar: "https://readdy.ai/api/search-image?query=professional%20female%20hispanic%20product%20manager%20wearing%20white%20blouse%20warm%20smile%20corporate%20headshot%20portrait%20clean%20white%20background%20studio%20lighting%20high%20quality%20professional%20photography&width=120&height=120&seq=testimonial-avatar-3&orientation=squarish",
      rating: 5
    },
    {
      quote: "The ROI we've seen in just 6 months is incredible. CloudFlow paid for itself within the first quarter and continues to deliver value.",
      name: "David Thompson",
      role: "CFO",
      company: "FinanceFirst Group",
      avatar: "https://readdy.ai/api/search-image?query=professional%20male%20finance%20executive%20wearing%20gray%20suit%20confident%20expression%20corporate%20headshot%20portrait%20clean%20white%20background%20studio%20lighting%20high%20quality%20professional%20photography&width=120&height=120&seq=testimonial-avatar-4&orientation=squarish",
      rating: 5
    },
    {
      quote: "Customer support is exceptional. Every question is answered promptly, and the team genuinely cares about our success.",
      name: "Lisa Anderson",
      role: "Director of IT",
      company: "GlobalTech Enterprises",
      avatar: "https://readdy.ai/api/search-image?query=professional%20female%20it%20director%20wearing%20teal%20blazer%20confident%20smile%20corporate%20headshot%20portrait%20clean%20white%20background%20studio%20lighting%20high%20quality%20professional%20photography&width=120&height=120&seq=testimonial-avatar-5&orientation=squarish",
      rating: 5
    },
    {
      quote: "Switching to CloudFlow was the best decision we made this year. The platform is intuitive, powerful, and scales perfectly with our growth.",
      name: "James Mitchell",
      role: "CEO",
      company: "GrowthTech Partners",
      avatar: "https://readdy.ai/api/search-image?query=professional%20male%20ceo%20executive%20leader%20wearing%20charcoal%20suit%20confident%20expression%20corporate%20headshot%20portrait%20clean%20white%20background%20studio%20lighting%20high%20quality%20professional%20photography&width=120&height=120&seq=testimonial-avatar-6&orientation=squarish",
      rating: 5
    }
  ];

  const nextTestimonial = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section id="testimonials" ref={ref} className="py-32 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center space-x-2 px-4 py-2 bg-gray-50 border border-gray-200 rounded-full mb-6">
            <i className="ri-chat-quote-line text-accent-600"></i>
            <span className="text-sm font-medium text-gray-700">Customer Stories</span>
          </div>
          <h2 className="text-5xl lg:text-6xl font-display font-bold text-navy-900 leading-tight mb-6">
            Loved by Teams
            <br />
            <span className="bg-gradient-to-r from-primary-600 to-accent-600 bg-clip-text text-transparent">
              Around the World
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Join thousands of satisfied customers who have transformed their workflows with CloudFlow
          </p>
        </motion.div>

        {/* Main Testimonial Carousel */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative"
        >
          {/* Main Card */}
          <div className="bg-gradient-to-br from-primary-600 to-accent-600 rounded-3xl p-12 lg:p-16 shadow-2xl">
            <div className="flex flex-col items-center text-center">
              {/* Quote Icon */}
              <div className="w-16 h-16 flex items-center justify-center bg-white/20 backdrop-blur-sm rounded-full mb-8">
                <i className="ri-double-quotes-l text-4xl text-white"></i>
              </div>

              {/* Quote Text */}
              <p className="text-2xl lg:text-3xl font-light text-white leading-relaxed mb-12 max-w-4xl">
                "{testimonials[activeIndex].quote}"
              </p>

              {/* Author Info */}
              <div className="flex flex-col items-center">
                <div className="relative mb-6">
                  <img
                    src={testimonials[activeIndex].avatar}
                    alt={testimonials[activeIndex].name}
                    className="w-20 h-20 rounded-full object-cover border-4 border-white shadow-lg"
                  />
                  <div className="absolute -bottom-2 -right-2 w-10 h-10 flex items-center justify-center bg-white rounded-full shadow-lg">
                    <i className="ri-verified-badge-fill text-2xl text-accent-600"></i>
                  </div>
                </div>
                <h4 className="text-xl font-bold text-white mb-1">
                  {testimonials[activeIndex].name}
                </h4>
                <p className="text-base text-white/90 mb-1">
                  {testimonials[activeIndex].role}
                </p>
                <p className="text-sm text-white/80">
                  {testimonials[activeIndex].company}
                </p>

                {/* Star Rating */}
                <div className="flex items-center space-x-1 mt-4">
                  {[...Array(5)].map((_, i) => (
                    <i key={i} className="ri-star-fill text-xl text-yellow-300"></i>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Navigation Buttons */}
          <div className="flex items-center justify-center space-x-4 mt-12">
            <button
              onClick={prevTestimonial}
              className="w-14 h-14 flex items-center justify-center bg-gray-100 hover:bg-gray-200 rounded-full transition-all cursor-pointer group"
              aria-label="Previous testimonial"
            >
              <i className="ri-arrow-left-line text-2xl text-navy-900 group-hover:scale-110 transition-transform"></i>
            </button>

            {/* Dots Indicator */}
            <div className="flex items-center space-x-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveIndex(index)}
                  className={`transition-all cursor-pointer ${
                    index === activeIndex
                      ? 'w-12 h-3 bg-gradient-to-r from-primary-600 to-accent-600 rounded-full'
                      : 'w-3 h-3 bg-gray-300 hover:bg-gray-400 rounded-full'
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>

            <button
              onClick={nextTestimonial}
              className="w-14 h-14 flex items-center justify-center bg-gray-100 hover:bg-gray-200 rounded-full transition-all cursor-pointer group"
              aria-label="Next testimonial"
            >
              <i className="ri-arrow-right-line text-2xl text-navy-900 group-hover:scale-110 transition-transform"></i>
            </button>
          </div>
        </motion.div>

        {/* Stats Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-20 grid grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {[
            { value: '500K+', label: 'Active Users' },
            { value: '4.9/5', label: 'Average Rating' },
            { value: '10K+', label: 'Reviews' },
            { value: '150+', label: 'Countries' }
          ].map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-4xl font-bold text-navy-900 mb-2">{stat.value}</div>
              <div className="text-base text-gray-600">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;
