import Link from 'next/link';
import {
  FaArrowRight,
  FaCheckCircle,
  FaPlay,
  FaCode,
  FaMobile,
  FaCloud,
  FaCog,
  FaStar,
  FaRocket,
  FaShieldAlt,
  FaLightbulb,
  FaChartLine,
  FaUsers,
  FaAward,
  FaHandshake,
  FaPhone,
  FaEnvelope,
} from 'react-icons/fa';

export default function Home() {
  const stats = [
    { number: '500+', label: 'Projects Completed' },
    { number: '98%', label: 'Client Satisfaction' },
    { number: '150+', label: 'Happy Clients' },
    { number: '24/7', label: 'Support Available' },
  ];

  const features = [
    {
      icon: FaLightbulb,
      title: 'Innovation First',
      description: 'Cutting-edge technology solutions that drive business growth.',
    },
    {
      icon: FaShieldAlt,
      title: 'Secure & Reliable',
      description: 'Enterprise-grade security with 99.9% uptime guarantee.',
    },
    {
      icon: FaChartLine,
      title: 'Scalable Solutions',
      description: 'Built to grow with your business needs and requirements.',
    },
    {
      icon: FaUsers,
      title: 'Expert Team',
      description: '24/7 dedicated support from experienced professionals.',
    },
  ];

  const services = [
    {
      title: 'Web Platforms',
      description:
        'Craft high-performance web applications with modern architectures and measurable business outcomes.',
      features: ['React & Next.js', 'Headless CMS', 'Performance optimization', 'SEO-ready delivery'],
      price: 'Starting at $5,000',
      icon: FaCode,
      accent: 'bg-emerald-50 text-emerald-600 ring-emerald-200',
    },
    {
      title: 'Mobile Products',
      description:
        'Build native and cross-platform experiences that keep users engaged everywhere they go.',
      features: ['Swift & Kotlin', 'React Native', 'App Store & Play Store launch', 'Growth analytics'],
      price: 'Starting at $8,000',
      icon: FaMobile,
      accent: 'bg-blue-50 text-blue-600 ring-blue-200',
    },
    {
      title: 'Cloud Transformation',
      description:
        'Scale with resilient infrastructure, observability, and automated deployments across cloud providers.',
      features: ['AWS & Azure', 'Kubernetes & containers', 'CI/CD automation', 'Observability suites'],
      price: 'Starting at $3,000',
      icon: FaCloud,
      accent: 'bg-purple-50 text-purple-600 ring-purple-200',
    },
    {
      title: 'Custom Systems',
      description:
        'Design tailor-made platforms, integrations, and internal tools that accelerate your operations.',
      features: ['Domain-driven design', 'API integrations', 'Data architecture', 'Lifecycle maintenance'],
      price: 'Starting at $10,000',
      icon: FaCog,
      accent: 'bg-orange-50 text-orange-600 ring-orange-200',
    },
  ];

  const process = [
    {
      step: '01',
      title: 'Discovery & Strategy',
      description: 'Deep-dive workshops to align stakeholders, define success, and map opportunities.',
    },
    {
      step: '02',
      title: 'Experience Design',
      description: 'Rapid prototyping with validated UX flows and visual systems that scale.',
    },
    {
      step: '03',
      title: 'Build & Iterate',
      description: 'Agile delivery with automated testing, code reviews, and security-first practices.',
    },
    {
      step: '04',
      title: 'Launch & Care',
      description: 'Rollouts, training, and 24/7 support to keep your product performing.',
    },
  ];

  const testimonials = [
    {
      name: 'Sarah Johnson',
      position: 'CEO, TechFlow Inc.',
      rating: 5,
      text: 'amatechxoft delivered our e-commerce platform ahead of schedule. The craftsmanship and strategic guidance elevated our entire business.',
      avatar: 'SJ',
    },
    {
      name: 'Michael Chen',
      position: 'CTO, InnovateLab',
      rating: 5,
      text: 'Our mobile launch saw a 300% engagement lift. Their team feels like an extension of ours—proactive, transparent, and brilliant.',
      avatar: 'MC',
    },
    {
      name: 'Emily Rodriguez',
      position: 'Product Manager, StartupX',
      rating: 5,
      text: 'Complex requirements turned into a cohesive platform. amatechxoft is our go-to for any mission-critical initiative.',
      avatar: 'ER',
    },
  ];

  return (
    <main className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(147,51,234,0.05),transparent_50%),radial-gradient(circle_at_bottom_left,_rgba(59,130,246,0.05),transparent_50%)]" />
        
        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            {/* Left Content */}
            <div>
              <h1 className="text-5xl font-bold leading-tight text-slate-900 sm:text-6xl lg:text-7xl">
                Empower ideas
                <br />
                with{' '}
                <span className="bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-400 bg-clip-text text-transparent">
                  NEXT-GEN
                </span>
                <br />
                <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-blue-500 bg-clip-text text-transparent">
                  SOFTWARE
                </span>
              </h1>

              <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-600">
                Setting new standards and delivering exceptional user experiences redefining industry standard Our cutting-edge software
              </p>

              <div className="mt-10 flex flex-wrap items-center gap-4">
                <Link
                  href="/contact"
                  className="group inline-flex items-center justify-center gap-2 rounded-full bg-blue-600 px-8 py-4 text-base font-semibold text-white shadow-lg shadow-blue-600/30 transition hover:bg-blue-700 hover:shadow-xl hover:shadow-blue-600/40"
                >
                  Get Started
                  <FaArrowRight className="text-sm transition-transform group-hover:translate-x-1" />
                </Link>
                <button className="group flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-pink-500 to-orange-400 shadow-lg shadow-pink-500/30 transition hover:scale-105 hover:shadow-xl">
                  <FaPlay className="ml-1 text-white" />
                </button>
              </div>
            </div>

            {/* Right Content - Dashboard Preview */}
            <div className="relative">
              <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl shadow-blue-600/10">
                {/* Dashboard Header */}
                <div className="mb-4 flex items-center justify-between border-b border-slate-200 pb-4">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-400" />
                    <div>
                      <p className="text-sm font-semibold text-slate-900">Dashboard</p>
                      <p className="text-xs text-slate-500">UI Design Team</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="h-8 w-8 rounded-full bg-slate-100" />
                    <div className="h-8 w-8 rounded-full bg-emerald-500" />
                  </div>
                </div>

                {/* Dashboard Content */}
                <div className="space-y-4">
                  {/* Analytics Cards */}
                  <div className="grid grid-cols-2 gap-3">
                    <div className="rounded-2xl bg-gradient-to-br from-blue-50 to-cyan-50 p-4">
                      <div className="mb-3 flex items-center justify-between">
                        <span className="text-xs font-medium text-slate-600">Analytics</span>
                        <FaChartLine className="text-blue-500" />
                      </div>
                      <div className="space-y-1">
                        <div className="h-2 w-16 rounded bg-blue-200" />
                        <div className="h-2 w-12 rounded bg-blue-200" />
                      </div>
                    </div>
                    <div className="rounded-2xl bg-gradient-to-br from-orange-50 to-red-50 p-4">
                      <div className="mb-3 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-orange-400 to-red-500 text-2xl font-bold text-white">
                        64%
                      </div>
                    </div>
                  </div>

                  {/* Project List */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between rounded-xl bg-slate-50 p-3">
                      <div className="flex items-center gap-3">
                        <div className="h-8 w-8 rounded-full bg-gradient-to-br from-blue-400 to-cyan-400" />
                        <div>
                          <p className="text-sm font-medium text-slate-900">Design Masterclass</p>
                          <p className="text-xs text-slate-500">10 tasks open</p>
                        </div>
                      </div>
                      <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-600">
                        In Progress
                      </span>
                    </div>
                    <div className="flex items-center justify-between rounded-xl bg-slate-50 p-3">
                      <div className="flex items-center gap-3">
                        <div className="h-8 w-8 rounded-full bg-gradient-to-br from-orange-400 to-yellow-400" />
                        <div>
                          <p className="text-sm font-medium text-slate-900">Design Masterclass</p>
                          <p className="text-xs text-slate-500">10 tasks open</p>
                        </div>
                      </div>
                      <span className="rounded-full bg-orange-100 px-3 py-1 text-xs font-semibold text-orange-600">
                        On Hold
                      </span>
                    </div>
                    <div className="flex items-center justify-between rounded-xl bg-slate-50 p-3">
                      <div className="flex items-center gap-3">
                        <div className="h-8 w-8 rounded-full bg-gradient-to-br from-emerald-400 to-green-400" />
                        <div>
                          <p className="text-sm font-medium text-slate-900">Design Masterclass</p>
                          <p className="text-xs text-slate-500">10 tasks open</p>
                        </div>
                      </div>
                      <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-600">
                        Completed
                      </span>
                    </div>
                  </div>

                  {/* Analytics Chart */}
                  <div className="rounded-xl bg-slate-50 p-4">
                    <p className="mb-3 text-xs font-medium text-slate-600">Apple</p>
                    <div className="flex items-end justify-between gap-2">
                      <div className="h-8 w-full rounded-t-lg bg-gradient-to-t from-emerald-400 to-emerald-300" />
                      <div className="h-12 w-full rounded-t-lg bg-gradient-to-t from-blue-400 to-blue-300" />
                      <div className="h-6 w-full rounded-t-lg bg-gradient-to-t from-orange-400 to-orange-300" />
                      <div className="h-16 w-full rounded-t-lg bg-gradient-to-t from-cyan-400 to-cyan-300" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Elements */}
              <div className="absolute -right-4 -top-4 h-24 w-24 rounded-full bg-gradient-to-br from-blue-400 to-cyan-400 opacity-20 blur-2xl" />
              <div className="absolute -bottom-4 -left-4 h-32 w-32 rounded-full bg-gradient-to-br from-purple-400 to-pink-400 opacity-20 blur-2xl" />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="group rounded-2xl border border-slate-200 bg-white p-6 text-center transition hover:-translate-y-1 hover:border-blue-300 hover:shadow-lg"
              >
                <p className="text-3xl font-bold text-slate-900">{stat.number}</p>
                <p className="mt-2 text-sm font-medium text-slate-600">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-white to-slate-50 py-24">
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-16 text-center">
            <h2 className="text-4xl font-bold text-slate-900 sm:text-5xl">
              Why Choose <span className="bg-gradient-to-r from-blue-600 to-cyan-400 bg-clip-text text-transparent">amatechxoft</span>
            </h2>
            <p className="mt-4 text-lg text-slate-600">
              Delivering cutting-edge solutions with unmatched expertise
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div
                  key={index}
                  className="group rounded-2xl border border-slate-200 bg-white p-8 transition hover:-translate-y-2 hover:border-blue-300 hover:shadow-xl"
                >
                  <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-cyan-400 text-white shadow-lg shadow-blue-500/30">
                    <Icon className="text-2xl" />
                  </div>
                  <h3 className="mb-3 text-xl font-semibold text-slate-900">{feature.title}</h3>
                  <p className="text-sm leading-relaxed text-slate-600">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-16 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-wider text-blue-600">Our Services</p>
              <h2 className="mt-4 text-4xl font-bold text-slate-900 sm:text-5xl">
                Premium Software Solutions
              </h2>
              <p className="mt-4 text-lg text-slate-600">
                Delivering excellence through innovative technology and expert craftsmanship
              </p>
            </div>
            <div className="md:text-right">
              <Link
                href="/services"
                className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
              >
                View All Services
                <FaArrowRight className="text-sm" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-4">
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <div
                  key={service.title}
                  className="group relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-8 transition hover:-translate-y-2 hover:border-blue-300 hover:shadow-2xl"
                >
                  <div className={`flex h-14 w-14 items-center justify-center rounded-xl ${service.accent}`}>
                    <Icon className="text-2xl" />
                  </div>
                  <h3 className="mt-6 text-2xl font-semibold text-slate-900">{service.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">{service.description}</p>
                  <ul className="mt-6 space-y-3">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-center text-sm text-slate-600">
                        <FaCheckCircle className="mr-2 text-blue-500" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8 flex items-center justify-between">
                    <span className="text-sm font-semibold text-blue-600">{service.price}</span>
                    <Link
                      href="/services"
                      className="inline-flex items-center text-sm font-semibold text-slate-800 transition group-hover:text-blue-600"
                    >
                      Learn more
                      <FaArrowRight className="ml-2 text-xs transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="bg-gradient-to-b from-slate-50 to-white py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-16 text-center">
            <p className="text-sm font-semibold uppercase tracking-wider text-blue-600">Testimonials</p>
            <h2 className="mt-4 text-4xl font-bold text-slate-900 sm:text-5xl">
              What Our Clients Say
            </h2>
            <p className="mt-4 text-lg text-slate-600">
              Trusted by industry leaders worldwide
            </p>
          </div>

          <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-3">
            {testimonials.map((testimonial) => (
              <div
                key={testimonial.name}
                className="group flex h-full flex-col justify-between rounded-3xl border border-slate-200 bg-white p-8 transition hover:-translate-y-2 hover:border-blue-300 hover:shadow-2xl"
              >
                <div>
                  <div className="flex items-center gap-1 text-blue-500">
                    {Array.from({ length: testimonial.rating }).map((_, index) => (
                      <FaStar key={index} />
                    ))}
                  </div>
                  <p className="mt-6 text-base leading-relaxed text-slate-600">
                    &ldquo;{testimonial.text}&rdquo;
                  </p>
                </div>
                <div className="mt-8 flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-cyan-400 text-sm font-bold text-white">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <p className="font-semibold text-slate-900">{testimonial.name}</p>
                    <p className="text-sm text-slate-500">{testimonial.position}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative bg-slate-50 py-24">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(16,185,129,0.12),_transparent_65%)] opacity-70" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-16 lg:grid-cols-[1.2fr_0.8fr]">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.35em] text-emerald-600">Why amatechxoft</p>
              <h2 className="mt-4 text-4xl font-bold text-slate-900 sm:text-5xl">
                A long-term partner obsessed with your outcomes
              </h2>
              <p className="mt-4 text-lg text-slate-600">
                We embed seamlessly with your teams, translate complex ideas into lovable products, and keep
                everything shipping with clockwork precision.
              </p>

              <div className="mt-10 space-y-6">
                <div className="flex items-start gap-4">
                  <span className="rounded-2xl bg-emerald-100 p-3 text-emerald-600">
                    <FaAward className="text-xl" />
                  </span>
                  <div>
                    <h3 className="text-xl font-semibold text-slate-900">Award-winning craftsmanship</h3>
                    <p className="text-sm text-slate-600">
                      Recognized for design systems, engineering quality, and product strategy worldwide.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <span className="rounded-2xl bg-blue-100 p-3 text-blue-600">
                    <FaUsers className="text-xl" />
                  </span>
                  <div>
                    <h3 className="text-xl font-semibold text-slate-900">Specialists that plug right in</h3>
                    <p className="text-sm text-slate-600">
                      Cross-functional experts matched to your vertical, ready to co-own KPIs from day one.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <span className="rounded-2xl bg-purple-100 p-3 text-purple-600">
                    <FaShieldAlt className="text-xl" />
                  </span>
                  <div>
                    <h3 className="text-xl font-semibold text-slate-900">Security woven into every sprint</h3>
                    <p className="text-sm text-slate-600">
                      Secure SDLC, automated testing, and compliance best practices are standard, not optional.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <span className="rounded-2xl bg-orange-100 p-3 text-orange-600">
                    <FaHandshake className="text-xl" />
                  </span>
                  <div>
                    <h3 className="text-xl font-semibold text-slate-900">Partnership beyond launch</h3>
                    <p className="text-sm text-slate-600">
                      Continuous optimization, analytics, and support to keep momentum long after go-live.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-white p-10 shadow-[0_25px_60px_-30px_rgba(15,23,42,0.25)]">
              <h3 className="text-2xl font-bold text-slate-900">Let&apos;s talk about what&apos;s next</h3>
              <p className="mt-4 text-sm leading-relaxed text-slate-600">
                Share your current challenge and we&apos;ll assemble a tailored roadmap, complete with timeline, team
                composition, and investment ranges.
              </p>

              <div className="mt-8 space-y-4">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 text-blue-600">
                    <FaPhone />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-slate-900">Call us</p>
                    <p className="text-sm text-slate-600">+1 (555) 123-4567</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-cyan-100 text-cyan-600">
                    <FaEnvelope />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-slate-900">Email</p>
                    <p className="text-sm text-slate-600">hello@amatechxoft.com</p>
                  </div>
                </div>
              </div>

              <Link
                href="/contact"
                className="mt-8 inline-flex w-full items-center justify-center rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
              >
                Schedule a free consultation
                <FaArrowRight className="ml-2 text-xs" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-gradient-to-br from-blue-600 via-blue-700 to-cyan-600 py-24 text-white">
        <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold sm:text-5xl">
            Ready to create software your customers can&apos;t live without?
          </h2>
          <p className="mt-6 text-lg text-blue-50/90">
            We help high-performing teams design, build, and evolve digital products with confidence. Let&apos;s align on
            goals and co-create a roadmap built around your next milestone.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/contact"
              className="inline-flex w-full items-center justify-center rounded-full bg-white px-8 py-4 text-base font-semibold text-blue-600 shadow-[0_20px_45px_-20px_rgba(37,99,235,0.6)] transition hover:scale-[1.02] hover:bg-blue-50 sm:w-auto"
            >
              Book a strategy call
              <FaArrowRight className="ml-2 text-sm" />
            </Link>
            <Link
              href="/about"
              className="inline-flex w-full items-center justify-center rounded-full border border-white/70 px-8 py-4 text-base font-semibold text-white transition hover:bg-white/10 sm:w-auto"
            >
              View recent work
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}