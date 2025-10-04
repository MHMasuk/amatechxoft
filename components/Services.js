import { FaCode, FaMobile, FaCloud, FaShoppingCart, FaPalette, FaCogs } from 'react-icons/fa';

export default function Services() {
  const services = [
    {
      icon: <FaCode className="text-5xl text-blue-600" />,
      title: 'Web Development',
      description: 'Custom web applications built with modern technologies like React, Next.js, and Node.js for optimal performance.',
      features: ['Responsive Design', 'SEO Optimized', 'Fast Performance']
    },
    {
      icon: <FaMobile className="text-5xl text-purple-600" />,
      title: 'Mobile App Development',
      description: 'Native and cross-platform mobile applications for iOS and Android that deliver exceptional user experiences.',
      features: ['iOS & Android', 'Cross-Platform', 'Native Performance']
    },
    {
      icon: <FaCloud className="text-5xl text-blue-600" />,
      title: 'Cloud Solutions',
      description: 'Scalable cloud infrastructure and deployment solutions using AWS, Azure, and Google Cloud Platform.',
      features: ['Scalable Architecture', 'High Availability', 'Cost Optimized']
    },
    {
      icon: <FaShoppingCart className="text-5xl text-purple-600" />,
      title: 'E-Commerce Solutions',
      description: 'Complete e-commerce platforms with payment integration, inventory management, and analytics.',
      features: ['Payment Gateway', 'Inventory System', 'Analytics Dashboard']
    },
    {
      icon: <FaPalette className="text-5xl text-blue-600" />,
      title: 'UI/UX Design',
      description: 'Beautiful, intuitive interfaces designed with user experience at the forefront of every decision.',
      features: ['User Research', 'Wireframing', 'Prototyping']
    },
    {
      icon: <FaCogs className="text-5xl text-purple-600" />,
      title: 'Custom Software',
      description: 'Tailored software solutions designed to solve your unique business challenges and requirements.',
      features: ['Custom Solutions', 'API Integration', 'Maintenance & Support']
    }
  ];

  return (
    <section id="services" className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Our <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Services</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive software solutions tailored to your business needs. From concept to deployment, we&apos;ve got you covered.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="group bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
            >
              <div className="mb-4 group-hover:scale-110 transition-transform duration-300">
                {service.icon}
              </div>
              <h3 className="text-2xl font-bold mb-3 text-gray-800">{service.title}</h3>
              <p className="text-gray-600 mb-4">{service.description}</p>
              <ul className="space-y-2">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center text-sm text-gray-600">
                    <span className="w-2 h-2 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full mr-2"></span>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            href="#contact"
            className="inline-block px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full font-semibold hover:shadow-xl transition-all duration-300"
          >
            Get a Free Consultation
          </a>
        </div>
      </div>
    </section>
  );
}
