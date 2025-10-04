import { FaArrowRight, FaPlay, FaCheckCircle } from 'react-icons/fa';
import Link from 'next/link';

export default function Hero() {
  return (
    <section className="relative min-h-screen bg-white overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-slate-50">
        <div className="absolute inset-0 opacity-40">
          <div className="absolute inset-0" style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, rgb(148 163 184) 1px, transparent 0)`,
            backgroundSize: '20px 20px'
          }}></div>
        </div>
        <div className="absolute inset-0 bg-white bg-opacity-60"></div>
      </div>
      
      {/* Floating Elements */}
      <div className="absolute top-20 left-10 w-32 h-32 bg-navy-100 rounded-full opacity-20 animate-pulse"></div>
      <div className="absolute bottom-20 right-10 w-48 h-48 bg-emerald-100 rounded-full opacity-20 animate-pulse delay-1000"></div>
      
      <div className="relative z-10 min-h-screen flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            
            {/* Left Column - Content */}
            <div className="text-left">
              <div className="mb-6">
                <span className="inline-flex items-center px-4 py-2 bg-emerald-50 text-emerald-700 rounded-full text-sm font-semibold border border-emerald-200">
                  <FaCheckCircle className="mr-2 text-emerald-600" />
                  Trusted by 300+ Companies Worldwide
                </span>
              </div>
              
              <h1 className="text-5xl lg:text-7xl font-bold mb-6 text-slate-900">
                Build The Future
                <span className="block text-navy-600">With Code</span>
              </h1>
              
              <h2 className="text-2xl lg:text-3xl text-slate-600 mb-6 font-medium">
                Enterprise Software Development
              </h2>
              
              <p className="text-lg text-slate-600 mb-8 max-w-xl leading-relaxed">
                We transform complex business challenges into innovative software solutions. 
                From startups to Fortune 500 companies, we deliver technology that drives growth.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 mb-12">
                <Link
                  href="/contact"
                  className="group inline-flex items-center justify-center px-8 py-4 bg-navy-600 text-white rounded-lg font-semibold text-lg hover:bg-navy-700 transition-all duration-300 shadow-lg hover:shadow-xl"
                >
                  Start Your Project
                  <FaArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
                </Link>
                
                <Link
                  href="/about"
                  className="group inline-flex items-center justify-center px-8 py-4 bg-white text-navy-600 border-2 border-navy-600 rounded-lg font-semibold text-lg hover:bg-navy-600 hover:text-white transition-all duration-300"
                >
                  <FaPlay className="mr-2" />
                  Watch Demo
                </Link>
              </div>
              
              {/* Trust Indicators */}
              <div className="flex flex-wrap items-center gap-6 text-sm text-slate-500">
                <div className="flex items-center">
                  <FaCheckCircle className="mr-2 text-emerald-500" />
                  No upfront costs
                </div>
                <div className="flex items-center">
                  <FaCheckCircle className="mr-2 text-emerald-500" />
                  Free consultation
                </div>
                <div className="flex items-center">
                  <FaCheckCircle className="mr-2 text-emerald-500" />
                  24/7 support
                </div>
              </div>
            </div>

            {/* Right Column - Stats & Features */}
            <div className="lg:pl-12">
              {/* Company Logo/Badge */}
              <div className="text-center mb-8">
                <div className="inline-block p-8 bg-white rounded-3xl shadow-2xl border border-slate-100">
                  <h3 className="text-4xl font-bold text-navy-600 mb-2">amatechxoft</h3>
                  <p className="text-slate-600">Enterprise Solutions</p>
                </div>
              </div>
              
              {/* Stats Grid */}
              <div className="grid grid-cols-2 gap-4 mb-8">
                <div className="text-center p-6 bg-white rounded-xl shadow-lg border border-slate-100">
                  <div className="text-3xl font-bold text-navy-600 mb-1">10+</div>
                  <div className="text-slate-600 text-sm">Years Experience</div>
                </div>
                <div className="text-center p-6 bg-white rounded-xl shadow-lg border border-slate-100">
                  <div className="text-3xl font-bold text-emerald-600 mb-1">500+</div>
                  <div className="text-slate-600 text-sm">Projects</div>
                </div>
                <div className="text-center p-6 bg-white rounded-xl shadow-lg border border-slate-100">
                  <div className="text-3xl font-bold text-navy-600 mb-1">300+</div>
                  <div className="text-slate-600 text-sm">Happy Clients</div>
                </div>
                <div className="text-center p-6 bg-white rounded-xl shadow-lg border border-slate-100">
                  <div className="text-3xl font-bold text-emerald-600 mb-1">99.9%</div>
                  <div className="text-slate-600 text-sm">Uptime</div>
                </div>
              </div>
              
              {/* Technology Badges */}
              <div className="text-center">
                <p className="text-slate-600 text-sm mb-4">Powered by modern technologies</p>
                <div className="flex flex-wrap justify-center gap-2">
                  <span className="px-3 py-1 bg-slate-100 text-slate-700 rounded-full text-xs font-medium">React</span>
                  <span className="px-3 py-1 bg-slate-100 text-slate-700 rounded-full text-xs font-medium">Node.js</span>
                  <span className="px-3 py-1 bg-slate-100 text-slate-700 rounded-full text-xs font-medium">AWS</span>
                  <span className="px-3 py-1 bg-slate-100 text-slate-700 rounded-full text-xs font-medium">MongoDB</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
