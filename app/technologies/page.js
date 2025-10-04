import { FaReact, FaNodeJs, FaPython, FaAws, FaDocker, FaDatabase, FaMobile, FaCloud, FaShieldAlt } from 'react-icons/fa';
import { SiNextdotjs, SiMongodb, SiPostgresql, SiTailwindcss, SiTypescript, SiKubernetes, SiRedis, SiGraphql, SiJest, SiFigma } from 'react-icons/si';

export const metadata = {
  title: "Technologies - amatechxoft",
  description: "Explore our comprehensive technology stack including React, Next.js, Node.js, Python, AWS, and more cutting-edge technologies.",
};

export default function TechnologiesPage() {
  const techCategories = [
    {
      title: 'Frontend Development',
      icon: <FaReact className="text-4xl text-blue-500" />,
      description: 'Modern frontend frameworks and libraries for exceptional user experiences.',
      technologies: [
        { icon: <FaReact className="text-4xl text-blue-500" />, name: 'React', description: 'Component-based UI library' },
        { icon: <SiNextdotjs className="text-4xl text-black" />, name: 'Next.js', description: 'Full-stack React framework' },
        { icon: <SiTypescript className="text-4xl text-blue-600" />, name: 'TypeScript', description: 'Type-safe JavaScript' },
        { icon: <SiTailwindcss className="text-4xl text-cyan-500" />, name: 'Tailwind CSS', description: 'Utility-first CSS framework' },
      ]
    },
    {
      title: 'Backend Development',
      icon: <FaNodeJs className="text-4xl text-green-600" />,
      description: 'Robust server-side technologies for scalable applications.',
      technologies: [
        { icon: <FaNodeJs className="text-4xl text-green-600" />, name: 'Node.js', description: 'JavaScript runtime environment' },
        { icon: <FaPython className="text-4xl text-blue-500" />, name: 'Python', description: 'Versatile programming language' },
        { icon: <SiGraphql className="text-4xl text-pink-500" />, name: 'GraphQL', description: 'Query language for APIs' },
        { icon: <SiRedis className="text-4xl text-red-500" />, name: 'Redis', description: 'In-memory data structure store' },
      ]
    },
    {
      title: 'Database Solutions',
      icon: <FaDatabase className="text-4xl text-gray-600" />,
      description: 'Reliable and scalable database technologies for data management.',
      technologies: [
        { icon: <SiMongodb className="text-4xl text-green-500" />, name: 'MongoDB', description: 'NoSQL document database' },
        { icon: <SiPostgresql className="text-4xl text-blue-600" />, name: 'PostgreSQL', description: 'Advanced relational database' },
        { icon: <FaDatabase className="text-4xl text-orange-500" />, name: 'MySQL', description: 'Popular relational database' },
        { icon: <SiRedis className="text-4xl text-red-500" />, name: 'Redis', description: 'High-performance caching' },
      ]
    },
    {
      title: 'Cloud & DevOps',
      icon: <FaCloud className="text-4xl text-blue-500" />,
      description: 'Cloud infrastructure and deployment automation tools.',
      technologies: [
        { icon: <FaAws className="text-4xl text-orange-500" />, name: 'AWS', description: 'Amazon Web Services cloud platform' },
        { icon: <FaDocker className="text-4xl text-blue-500" />, name: 'Docker', description: 'Containerization platform' },
        { icon: <SiKubernetes className="text-4xl text-blue-600" />, name: 'Kubernetes', description: 'Container orchestration' },
        { icon: <FaCloud className="text-4xl text-purple-500" />, name: 'Azure', description: 'Microsoft cloud platform' },
      ]
    },
    {
      title: 'Mobile Development',
      icon: <FaMobile className="text-4xl text-purple-600" />,
      description: 'Cross-platform and native mobile app development technologies.',
      technologies: [
        { icon: <FaReact className="text-4xl text-blue-500" />, name: 'React Native', description: 'Cross-platform mobile development' },
        { icon: <FaMobile className="text-4xl text-blue-600" />, name: 'Flutter', description: 'Google UI toolkit for mobile' },
        { icon: <FaMobile className="text-4xl text-gray-700" />, name: 'Swift', description: 'iOS native development' },
        { icon: <FaMobile className="text-4xl text-green-600" />, name: 'Kotlin', description: 'Android native development' },
      ]
    },
    {
      title: 'Design & Testing',
      icon: <SiFigma className="text-4xl text-purple-500" />,
      description: 'Design tools and testing frameworks for quality assurance.',
      technologies: [
        { icon: <SiFigma className="text-4xl text-purple-500" />, name: 'Figma', description: 'Collaborative design tool' },
        { icon: <SiJest className="text-4xl text-red-600" />, name: 'Jest', description: 'JavaScript testing framework' },
        { icon: <FaShieldAlt className="text-4xl text-green-500" />, name: 'Cypress', description: 'End-to-end testing' },
        { icon: <FaDatabase className="text-4xl text-blue-500" />, name: 'Storybook', description: 'UI component development' },
      ]
    }
  ];

  const benefits = [
    {
      icon: <FaShieldAlt className="text-5xl text-green-500" />,
      title: 'Security First',
      description: 'We implement industry-standard security practices and follow OWASP guidelines to protect your data and applications.'
    },
    {
      icon: <FaCloud className="text-5xl text-blue-500" />,
      title: 'Scalable Architecture',
      description: 'Our technology choices ensure your applications can grow seamlessly with your business requirements.'
    },
    {
      icon: <FaDatabase className="text-5xl text-purple-500" />,
      title: 'Performance Optimized',
      description: 'Every technology in our stack is chosen for optimal performance and efficient resource utilization.'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-blue-50 via-white to-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Our <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Technology Stack</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We leverage cutting-edge technologies to build robust, scalable, and performant applications that drive business success.
            </p>
          </div>
        </div>
      </section>

      {/* Technology Categories */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-20">
            {techCategories.map((category, categoryIndex) => (
              <div key={categoryIndex} className="mb-16">
                <div className="text-center mb-12">
                  <div className="flex justify-center mb-4">
                    {category.icon}
                  </div>
                  <h2 className="text-3xl font-bold mb-4 text-gray-900">{category.title}</h2>
                  <p className="text-lg text-gray-600 max-w-2xl mx-auto">{category.description}</p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {category.technologies.map((tech, techIndex) => (
                    <div
                      key={techIndex}
                      className="group p-6 bg-gradient-to-br from-gray-50 to-blue-50 rounded-xl hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
                    >
                      <div className="flex flex-col items-center text-center">
                        <div className="mb-4 group-hover:scale-110 transition-transform duration-300">
                          {tech.icon}
                        </div>
                        <h3 className="text-lg font-semibold text-gray-800 mb-2">{tech.name}</h3>
                        <p className="text-sm text-gray-600">{tech.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 text-gray-900">Why Our Technology Stack?</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Every technology choice is made with purpose, ensuring your project benefits from the best tools available.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="text-center p-8 bg-white rounded-xl shadow-lg">
                <div className="flex justify-center mb-6">
                  {benefit.icon}
                </div>
                <h3 className="text-xl font-bold mb-4 text-gray-800">{benefit.title}</h3>
                <p className="text-gray-600">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center text-white">
            <h2 className="text-4xl font-bold mb-6">Technology Excellence</h2>
            <p className="text-xl text-blue-100 mb-12 max-w-2xl mx-auto">
              Our commitment to staying current with technology trends ensures your project uses the best tools available.
            </p>
            
            <div className="grid md:grid-cols-4 gap-8">
              <div className="p-6">
                <div className="text-4xl font-bold mb-2">25+</div>
                <div className="text-blue-100">Technologies Mastered</div>
              </div>
              <div className="p-6">
                <div className="text-4xl font-bold mb-2">500+</div>
                <div className="text-blue-100">Projects Delivered</div>
              </div>
              <div className="p-6">
                <div className="text-4xl font-bold mb-2">10+</div>
                <div className="text-blue-100">Years Experience</div>
              </div>
              <div className="p-6">
                <div className="text-4xl font-bold mb-2">24/7</div>
                <div className="text-blue-100">Support Available</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6 text-gray-900">Ready to Build Something Amazing?</h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Let&apos;s discuss how our technology expertise can help bring your vision to life.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/contact"
              className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full font-semibold hover:shadow-xl transition-all duration-300"
            >
              Start Your Project
            </a>
            <a
              href="/services"
              className="px-8 py-4 bg-transparent border-2 border-blue-600 text-blue-600 rounded-full font-semibold hover:bg-blue-600 hover:text-white transition-all duration-300"
            >
              View Our Services
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}