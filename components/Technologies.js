import { FaReact, FaNodeJs, FaPython, FaAws, FaDocker, FaDatabase } from 'react-icons/fa';
import { SiNextdotjs, SiMongodb, SiPostgresql, SiTailwindcss, SiTypescript, SiKubernetes } from 'react-icons/si';

export default function Technologies() {
  const techStack = [
    { icon: <FaReact className="text-6xl text-blue-500" />, name: 'React' },
    { icon: <SiNextdotjs className="text-6xl text-black" />, name: 'Next.js' },
    { icon: <FaNodeJs className="text-6xl text-green-600" />, name: 'Node.js' },
    { icon: <SiTypescript className="text-6xl text-blue-600" />, name: 'TypeScript' },
    { icon: <FaPython className="text-6xl text-blue-500" />, name: 'Python' },
    { icon: <SiTailwindcss className="text-6xl text-cyan-500" />, name: 'Tailwind CSS' },
    { icon: <SiMongodb className="text-6xl text-green-500" />, name: 'MongoDB' },
    { icon: <SiPostgresql className="text-6xl text-blue-600" />, name: 'PostgreSQL' },
    { icon: <FaAws className="text-6xl text-orange-500" />, name: 'AWS' },
    { icon: <FaDocker className="text-6xl text-blue-500" />, name: 'Docker' },
    { icon: <SiKubernetes className="text-6xl text-blue-600" />, name: 'Kubernetes' },
    { icon: <FaDatabase className="text-6xl text-gray-600" />, name: 'Databases' }
  ];

  return (
    <section id="technologies" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Our <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Technology Stack</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We leverage cutting-edge technologies to build robust, scalable, and performant applications.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-8">
          {techStack.map((tech, index) => (
            <div
              key={index}
              className="flex flex-col items-center justify-center p-6 bg-gradient-to-br from-gray-50 to-blue-50 rounded-xl hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 hover:scale-105"
            >
              <div className="mb-3">{tech.icon}</div>
              <p className="text-sm font-semibold text-gray-700">{tech.name}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 md:p-12">
          <div className="max-w-4xl mx-auto">
            <h3 className="text-3xl font-bold text-white mb-6 text-center">Why Choose Our Tech Stack?</h3>
            <div className="grid md:grid-cols-3 gap-6 text-white">
              <div className="text-center">
                <div className="text-4xl font-bold mb-2">⚡</div>
                <h4 className="font-semibold mb-2">High Performance</h4>
                <p className="text-blue-100 text-sm">Optimized for speed and efficiency</p>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold mb-2">🔒</div>
                <h4 className="font-semibold mb-2">Secure & Reliable</h4>
                <p className="text-blue-100 text-sm">Industry-standard security practices</p>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold mb-2">📈</div>
                <h4 className="font-semibold mb-2">Scalable</h4>
                <p className="text-blue-100 text-sm">Grows with your business needs</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
