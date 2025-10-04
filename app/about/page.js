import { FaRocket, FaUsers, FaLightbulb, FaAward, FaHistory, FaGlobe } from 'react-icons/fa';

export const metadata = {
  title: "About Us - amatechxoft",
  description: "Learn about amatechxoft - a passionate team of software developers and innovators creating exceptional digital solutions.",
};

export default function AboutPage() {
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

  const timeline = [
    {
      year: '2014',
      title: 'Company Founded',
      description: 'Started our journey with a vision to transform businesses through technology.'
    },
    {
      year: '2017',
      title: 'Expanded Services',
      description: 'Added mobile app development and cloud solutions to our portfolio.'
    },
    {
      year: '2020',
      title: 'Global Reach',
      description: 'Began serving clients worldwide with remote-first approach.'
    },
    {
      year: '2024',
      title: 'AI Integration',
      description: 'Leading the way in AI-powered software solutions and automation.'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-blue-50 via-white to-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              About <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">amatechxoft</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We are a team of passionate software developers, designers, and innovators dedicated to creating exceptional digital solutions that transform businesses and drive success.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6 text-gray-900">Our Story</h2>
              <p className="text-gray-600 mb-4">
                Founded in 2014, amatechxoft began as a small team with a big vision: to bridge the gap between innovative technology and practical business solutions. Over the years, we&apos;ve grown into a trusted partner for businesses of all sizes.
              </p>
              <p className="text-gray-600 mb-4">
                Our expertise spans across web development, mobile applications, cloud solutions, and custom software development. We pride ourselves on delivering solutions that not only meet current needs but also scale for future growth.
              </p>
              <p className="text-gray-600">
                Today, we continue to push the boundaries of what&apos;s possible in software development, embracing new technologies and methodologies to deliver exceptional value to our clients.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-6 bg-white rounded-xl shadow-lg">
                <FaHistory className="text-3xl text-blue-600 mb-3" />
                <h3 className="text-xl font-bold mb-2">10+ Years</h3>
                <p className="text-gray-600">Of Excellence</p>
              </div>
              <div className="p-6 bg-white rounded-xl shadow-lg">
                <FaGlobe className="text-3xl text-purple-600 mb-3" />
                <h3 className="text-xl font-bold mb-2">Global</h3>
                <p className="text-gray-600">Client Base</p>
              </div>
              <div className="p-6 bg-white rounded-xl shadow-lg">
                <FaAward className="text-3xl text-blue-600 mb-3" />
                <h3 className="text-xl font-bold mb-2">500+</h3>
                <p className="text-gray-600">Projects</p>
              </div>
              <div className="p-6 bg-white rounded-xl shadow-lg">
                <FaUsers className="text-3xl text-purple-600 mb-3" />
                <h3 className="text-xl font-bold mb-2">Expert</h3>
                <p className="text-gray-600">Team</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 text-gray-900">Our Values</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              The principles that guide everything we do and shape our approach to software development.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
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
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 text-gray-900">Our Journey</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Key milestones in our growth and evolution as a technology company.
            </p>
          </div>

          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-px h-full w-0.5 bg-gradient-to-b from-blue-600 to-purple-600"></div>
            <div className="space-y-12">
              {timeline.map((item, index) => (
                <div key={index} className={`relative flex items-center ${index % 2 === 0 ? 'justify-start' : 'justify-end'}`}>
                  <div className={`w-1/2 ${index % 2 === 0 ? 'pr-8' : 'pl-8'}`}>
                    <div className="bg-white p-6 rounded-xl shadow-lg">
                      <span className="text-sm font-semibold text-blue-600 mb-2 block">{item.year}</span>
                      <h3 className="text-xl font-bold mb-2 text-gray-900">{item.title}</h3>
                      <p className="text-gray-600">{item.description}</p>
                    </div>
                  </div>
                  <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full border-4 border-white shadow-lg"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-white text-center">
            <h2 className="text-4xl font-bold mb-6">Our Mission</h2>
            <p className="text-xl mb-8 max-w-3xl mx-auto">
              To empower businesses with innovative technology solutions that drive growth, efficiency, and success in the digital age. We believe in building software that makes a difference.
            </p>
            
            <div className="grid md:grid-cols-3 gap-8 mt-12">
              <div className="p-6 bg-white/10 backdrop-blur-sm rounded-xl">
                <h3 className="text-2xl font-bold mb-4">Vision</h3>
                <p className="text-blue-100">
                  To be the leading software development company that transforms businesses through innovative technology solutions and exceptional service.
                </p>
              </div>
              <div className="p-6 bg-white/10 backdrop-blur-sm rounded-xl">
                <h3 className="text-2xl font-bold mb-4">Mission</h3>
                <p className="text-blue-100">
                  Delivering excellence in every project while building lasting partnerships with our clients and contributing to their long-term success.
                </p>
              </div>
              <div className="p-6 bg-white/10 backdrop-blur-sm rounded-xl">
                <h3 className="text-2xl font-bold mb-4">Values</h3>
                <p className="text-blue-100">
                  Innovation, quality, integrity, and client satisfaction are at the core of everything we do and every solution we create.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}