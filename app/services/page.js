import { FaCode, FaMobile, FaCloud, FaShoppingCart, FaPalette, FaCogs, FaCheck, FaArrowRight } from 'react-icons/fa';
import Link from 'next/link';

export const metadata = {
  title: "Our Services - amatechxoft",
  description: "Comprehensive software development services including web development, mobile apps, cloud solutions, and custom software.",
};

export default function ServicesPage() {
  const services = [
    {
      icon: <FaCode className="text-5xl text-blue-600" />,
      title: 'Web Development',
      description: 'Custom web applications built with modern technologies like React, Next.js, and Node.js for optimal performance and scalability.',
      features: ['Responsive Design', 'SEO Optimized', 'Fast Performance', 'Progressive Web Apps', 'API Integration'],
      technologies: ['React', 'Next.js', 'Node.js', 'TypeScript', 'MongoDB'],
      startingPrice: '$2,500'
    },
    {
      icon: <FaMobile className="text-5xl text-purple-600" />,
      title: 'Mobile App Development',
      description: 'Native and cross-platform mobile applications for iOS and Android that deliver exceptional user experiences.',
      features: ['iOS & Android', 'Cross-Platform', 'Native Performance', 'App Store Deployment', 'Push Notifications'],
      technologies: ['React Native', 'Flutter', 'Swift', 'Kotlin', 'Firebase'],
      startingPrice: '$5,000'
    },
    {
      icon: <FaCloud className="text-5xl text-blue-600" />,
      title: 'Cloud Solutions',
      description: 'Scalable cloud infrastructure and deployment solutions using AWS, Azure, and Google Cloud Platform.',
      features: ['Scalable Architecture', 'High Availability', 'Cost Optimized', 'Auto Scaling', 'Monitoring & Alerts'],
      technologies: ['AWS', 'Azure', 'Google Cloud', 'Docker', 'Kubernetes'],
      startingPrice: '$1,500'
    },
    {
      icon: <FaShoppingCart className="text-5xl text-purple-600" />,
      title: 'E-Commerce Solutions',
      description: 'Complete e-commerce platforms with payment integration, inventory management, and comprehensive analytics.',
      features: ['Payment Gateway', 'Inventory System', 'Analytics Dashboard', 'Multi-vendor Support', 'Mobile Responsive'],
      technologies: ['Shopify', 'WooCommerce', 'Magento', 'Stripe', 'PayPal'],
      startingPrice: '$3,500'
    },
    {
      icon: <FaPalette className="text-5xl text-blue-600" />,
      title: 'UI/UX Design',
      description: 'Beautiful, intuitive interfaces designed with user experience at the forefront of every decision.',
      features: ['User Research', 'Wireframing', 'Prototyping', 'Design Systems', 'Usability Testing'],
      technologies: ['Figma', 'Adobe XD', 'Sketch', 'InVision', 'Principle'],
      startingPrice: '$1,200'
    },
    {
      icon: <FaCogs className="text-5xl text-purple-600" />,
      title: 'Custom Software',
      description: 'Tailored software solutions designed to solve your unique business challenges and requirements.',
      features: ['Custom Solutions', 'API Integration', 'Maintenance & Support', 'Legacy System Migration', 'Automation'],
      technologies: ['Python', 'Java', 'C#', '.NET', 'PostgreSQL'],
      startingPrice: '$4,000'
    }
  ];

  const processSteps = [
    {
      step: '01',
      title: 'Discovery & Planning',
      description: 'We analyze your requirements and create a comprehensive project plan.'
    },
    {
      step: '02',
      title: 'Design & Prototyping',
      description: 'Creating wireframes and prototypes to visualize the final product.'
    },
    {
      step: '03',
      title: 'Development',
      description: 'Building your solution using best practices and modern technologies.'
    },
    {
      step: '04',
      title: 'Testing & Deployment',
      description: 'Thorough testing and smooth deployment to production environment.'
    },
    {
      step: '05',
      title: 'Support & Maintenance',
      description: 'Ongoing support and maintenance to ensure optimal performance.'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-blue-50 via-white to-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Our <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Services</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive software solutions tailored to your business needs. From concept to deployment, we deliver excellence at every step.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="group bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100"
              >
                <div className="mb-6 group-hover:scale-110 transition-transform duration-300">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-bold mb-3 text-gray-800">{service.title}</h3>
                <p className="text-gray-600 mb-6">{service.description}</p>
                
                <div className="mb-6">
                  <h4 className="font-semibold text-gray-800 mb-3">Key Features:</h4>
                  <ul className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center text-sm text-gray-600">
                        <FaCheck className="text-green-500 mr-2 text-xs" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mb-6">
                  <h4 className="font-semibold text-gray-800 mb-3">Technologies:</h4>
                  <div className="flex flex-wrap gap-2">
                    {service.technologies.map((tech, idx) => (
                      <span 
                        key={idx} 
                        className="px-2 py-1 bg-gradient-to-r from-blue-100 to-purple-100 text-blue-700 text-xs rounded-full"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                  <div>
                    <span className="text-sm text-gray-500">Starting from</span>
                    <div className="text-2xl font-bold text-blue-600">{service.startingPrice}</div>
                  </div>
                  <Link
                    href="/contact"
                    className="flex items-center text-blue-600 hover:text-purple-600 transition-colors font-medium"
                  >
                    Get Quote
                    <FaArrowRight className="ml-1 text-sm" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 text-gray-900">Our Development Process</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              A proven methodology that ensures successful project delivery and client satisfaction.
            </p>
          </div>

          <div className="grid md:grid-cols-5 gap-8">
            {processSteps.map((step, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                  {step.step}
                </div>
                <h3 className="text-lg font-semibold mb-2 text-gray-800">{step.title}</h3>
                <p className="text-gray-600 text-sm">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">Ready to Start Your Project?</h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Let&apos;s discuss your requirements and create a solution that drives your business forward.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="px-8 py-4 bg-white text-blue-600 rounded-full font-semibold hover:bg-gray-100 transition-all duration-300"
            >
              Get Free Consultation
            </Link>
            <Link
              href="/about"
              className="px-8 py-4 bg-transparent border-2 border-white text-white rounded-full font-semibold hover:bg-white hover:text-blue-600 transition-all duration-300"
            >
              Learn More About Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}