import { FaRocket, FaUsers, FaLightbulb, FaAward } from 'react-icons/fa';

export default function About() {
  const values = [
    {
      icon: <FaRocket className="text-4xl text-blue-600" />,
      title: 'Innovation',
      description: 'We stay ahead of technology trends to deliver cutting-edge solutions.'
    },
    {
      icon: <FaUsers className="text-4xl text-purple-600" />,
      title: 'Client-Focused',
      description: 'Your success is our priority. We build lasting partnerships.'
    },
    {
      icon: <FaLightbulb className="text-4xl text-blue-600" />,
      title: 'Creative Solutions',
      description: 'We think outside the box to solve complex business challenges.'
    },
    {
      icon: <FaAward className="text-4xl text-purple-600" />,
      title: 'Quality First',
      description: 'We deliver excellence in every project, big or small.'
    }
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            About <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">amatechxoft</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We are a team of passionate software developers, designers, and innovators dedicated to creating exceptional digital solutions that transform businesses.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {values.map((value, index) => (
            <div
              key={index}
              className="p-6 bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
            >
              <div className="mb-4">{value.icon}</div>
              <h3 className="text-xl font-bold mb-2 text-gray-800">{value.title}</h3>
              <p className="text-gray-600">{value.description}</p>
            </div>
          ))}
        </div>

        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 md:p-12 text-white">
          <div className="max-w-3xl mx-auto text-center">
            <h3 className="text-3xl font-bold mb-4">Our Mission</h3>
            <p className="text-lg mb-6">
              To empower businesses with innovative technology solutions that drive growth, efficiency, and success in the digital age. We believe in building software that makes a difference.
            </p>
            <div className="grid md:grid-cols-3 gap-6 mt-8">
              <div>
                <h4 className="text-2xl font-bold mb-2">Vision</h4>
                <p className="text-blue-100">Leading the future of software innovation</p>
              </div>
              <div>
                <h4 className="text-2xl font-bold mb-2">Mission</h4>
                <p className="text-blue-100">Delivering excellence in every project</p>
              </div>
              <div>
                <h4 className="text-2xl font-bold mb-2">Values</h4>
                <p className="text-blue-100">Innovation, quality, and integrity</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
