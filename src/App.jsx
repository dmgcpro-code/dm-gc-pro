import React from 'react'
import {
  ArrowRight,
  Bath,
  BadgeCheck,
  Building2,
  CheckCircle2,
  ClipboardCheck,
  Hammer,
  Home,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
  Star,
  SunMedium,
  Users
} from 'lucide-react'

const services = [
  {
    icon: <Home className="h-6 w-6 text-blue-600" />,
    title: 'Custom Home Building',
    description: 'Design-driven residences built with disciplined project management and a dedication to craftsmanship.',
    features: ['Architect collaboration', 'Permitting & inspections', 'Energy-efficient systems']
  },
  {
    icon: <Hammer className="h-6 w-6 text-blue-600" />,
    title: 'Whole-Home Remodeling',
    description: 'Transform outdated layouts into modern, functional spaces tailored to the way your family lives.',
    features: ['Structural updates', 'Premium finishes', 'Seamless additions']
  },
  {
    icon: <Bath className="h-6 w-6 text-blue-600" />,
    title: 'Kitchens & Baths',
    description: 'High-end kitchens and spa-worthy bathrooms with careful attention to surfaces, lighting, and storage.',
    features: ['Custom cabinetry', 'Quartz & stone surfaces', 'Curated fixtures']
  },
  {
    icon: <Building2 className="h-6 w-6 text-blue-600" />,
    title: 'Commercial Build-Outs',
    description: 'Retail, office, and hospitality interiors that open on time and meet your operational goals.',
    features: ['Preconstruction planning', 'Code compliance', 'Owner walk-throughs']
  }
]

const projects = [
  {
    title: 'Waterfront Modern Residence',
    location: 'Naples, FL',
    image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80',
    scope: '4,800 sq ft new build | Smart home | Coastal finishes'
  },
  {
    title: 'Luxe Kitchen Expansion',
    location: 'Fort Myers, FL',
    image: 'https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1200&q=80',
    scope: 'Chef-grade appliances | Quartz waterfall island | Custom storage'
  },
  {
    title: 'Boutique Office Renovation',
    location: 'Cape Coral, FL',
    image: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=80',
    scope: 'Open concept | Acoustics | Millwork reception feature'
  }
]

const steps = [
  {
    title: 'Discovery & Consultation',
    copy: 'We listen to your goals, budget, and timeline, then map out a clear path from concept to completion.',
    icon: <Sparkles className="h-5 w-5 text-blue-600" />
  },
  {
    title: 'Design & Pricing',
    copy: 'Collaborate with architects and designers while we provide transparent estimates and value-engineering.',
    icon: <ClipboardCheck className="h-5 w-5 text-blue-600" />
  },
  {
    title: 'Build & Communicate',
    copy: 'Licensed crews, dedicated site supervision, and weekly updates keep your project on schedule.',
    icon: <ShieldCheck className="h-5 w-5 text-blue-600" />
  },
  {
    title: 'Delivery & Support',
    copy: 'We walk every space with you, handle the punch list, and remain available for post-project support.',
    icon: <BadgeCheck className="h-5 w-5 text-blue-600" />
  }
]

const testimonials = [
  {
    name: 'Michael R.',
    role: 'Custom Home Client',
    quote: 'DM GC PRO delivered exactly what they promised—transparent communication, fair pricing, and immaculate craftsmanship.',
    rating: 5
  },
  {
    name: 'Sofia L.',
    role: 'Kitchen Renovation',
    quote: 'Our kitchen is now the heart of our home. The team respected our timeline and kept the site spotless.',
    rating: 5
  },
  {
    name: 'Anderson Realty',
    role: 'Commercial Build-Out',
    quote: 'Professional, responsive, and proactive. They navigated permitting and kept our opening date on track.',
    rating: 4
  }
]

const stats = [
  { label: 'Projects Delivered', value: '250+' },
  { label: 'Average Client Rating', value: '4.9/5' },
  { label: 'Years of Experience', value: '15+' },
  { label: 'Licensed & Insured', value: 'CGC 1538263' }
]

const FeatureBullet = ({ text }) => (
  <div className="flex items-center space-x-2 text-sm text-gray-700">
    <CheckCircle2 className="h-4 w-4 text-green-600" />
    <span>{text}</span>
  </div>
)

const SectionTitle = ({ eyebrow, title, subtitle }) => (
  <div className="text-center max-w-3xl mx-auto space-y-3">
    <div className="inline-flex items-center px-3 py-1 text-xs font-semibold uppercase tracking-wider text-blue-700 bg-blue-50 rounded-full">
      {eyebrow}
    </div>
    <h2 className="text-3xl md:text-4xl font-bold text-gray-900">{title}</h2>
    <p className="text-gray-600">{subtitle}</p>
  </div>
)

const App = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-slate-100 text-gray-900">
      <header className="sticky top-0 z-20 backdrop-blur bg-white/80 border-b border-slate-100">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <SunMedium className="h-6 w-6 text-blue-600" />
            <div>
              <p className="text-xs uppercase text-gray-500">DM GC PRO</p>
              <p className="font-semibold text-sm text-gray-800">Remodeling & Construction</p>
            </div>
          </div>
          <nav className="hidden md:flex space-x-6 text-sm font-medium text-gray-600">
            <a href="#services" className="hover:text-blue-700">Services</a>
            <a href="#projects" className="hover:text-blue-700">Projects</a>
            <a href="#process" className="hover:text-blue-700">Process</a>
            <a href="#testimonials" className="hover:text-blue-700">Testimonials</a>
            <a href="#contact" className="hover:text-blue-700">Contact</a>
          </nav>
          <a
            href="#contact"
            className="hidden md:inline-flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-semibold shadow-sm hover:bg-blue-700 transition"
          >
            <Phone className="h-4 w-4" />
            <span>Schedule a Call</span>
          </a>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 pb-20">
        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-blue-900 via-slate-900 to-slate-800 text-white mt-8 shadow-xl">
          <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_top_left,_#38bdf8,_transparent_35%),_radial-gradient(circle_at_bottom_right,_#2563eb,_transparent_30%)]" />
          <div className="relative grid md:grid-cols-2 gap-10 p-10 md:p-14">
            <div className="space-y-6">
              <div className="inline-flex items-center space-x-2 bg-white/10 px-3 py-1 rounded-full text-sm">
                <ShieldCheck className="h-4 w-4" />
                <span>Licensed • Insured • Quality-Driven</span>
              </div>
              <h1 className="text-3xl md:text-5xl font-bold leading-tight">
                Southwest Florida construction partner for homes and commercial spaces built to last.
              </h1>
              <p className="text-lg text-white/80">
                From custom homes to full-service remodeling, our team manages every detail—planning, permits, craftsmanship, and ongoing communication.
              </p>
              <div className="flex flex-wrap gap-3">
                <a
                  href="#contact"
                  className="inline-flex items-center space-x-2 bg-white text-blue-900 px-5 py-3 rounded-lg font-semibold shadow-lg hover:translate-y-[-1px] transition"
                >
                  <span>Book a Consultation</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="#services"
                  className="inline-flex items-center space-x-2 px-5 py-3 rounded-lg border border-white/40 text-white hover:bg-white/10 transition"
                >
                  <span>View Services</span>
                </a>
              </div>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <FeatureBullet text="Start-to-finish project leadership" />
                <FeatureBullet text="Weekly site updates" />
                <FeatureBullet text="Vendor & permit coordination" />
                <FeatureBullet text="Clean, respectful job sites" />
              </div>
            </div>
            <div className="relative">
              <div className="absolute -inset-6 bg-gradient-to-br from-blue-500/30 via-cyan-500/30 to-white/5 blur-3xl" />
              <div className="relative bg-white/10 border border-white/20 rounded-2xl p-6 space-y-6 shadow-2xl backdrop-blur">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-white/70">Featured Project</p>
                    <p className="text-xl font-semibold">Waterfront Custom Build</p>
                  </div>
                  <BadgeCheck className="h-5 w-5" />
                </div>
                <div className="aspect-[4/3] overflow-hidden rounded-xl border border-white/10">
                  <img
                    src="https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1200&q=80"
                    alt="Modern kitchen remodel"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="space-y-3 text-sm text-white/80">
                  <div className="flex items-center space-x-2">
                    <MapPin className="h-4 w-4" />
                    <span>Fort Myers, Florida</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <ShieldCheck className="h-4 w-4" />
                    <span>Premium finishes, smart home integration, and energy-efficient systems.</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Users className="h-4 w-4" />
                    <span>Dedicated project manager & licensed trades.</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((stat) => (
            <div key={stat.label} className="rounded-2xl bg-white shadow-sm border border-slate-100 p-5 text-center">
              <p className="text-2xl md:text-3xl font-bold text-blue-700">{stat.value}</p>
              <p className="text-sm text-gray-600 mt-1">{stat.label}</p>
            </div>
          ))}
        </section>

        <section id="services" className="mt-20 space-y-10">
          <SectionTitle
            eyebrow="Capabilities"
            title="Residential and commercial services tailored to your project"
            subtitle="Transparent estimates, meticulous craftsmanship, and accountable scheduling across every service line."
          />
          <div className="grid md:grid-cols-2 gap-6">
            {services.map((service) => (
              <div key={service.title} className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 space-y-4 hover:shadow-md transition">
                <div className="flex items-center space-x-3">
                  <div className="h-12 w-12 rounded-full bg-blue-50 flex items-center justify-center">{service.icon}</div>
                  <div>
                    <p className="text-lg font-semibold text-gray-900">{service.title}</p>
                    <p className="text-sm text-gray-600">{service.description}</p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  {service.features.map((item) => (
                    <span key={item} className="inline-flex items-center space-x-1 text-xs font-medium px-3 py-1 bg-slate-50 text-gray-700 rounded-full">
                      <CheckCircle2 className="h-4 w-4 text-green-600" />
                      <span>{item}</span>
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="projects" className="mt-20 space-y-10">
          <SectionTitle
            eyebrow="Recent Work"
            title="Projects that blend design vision with precise execution"
            subtitle="Explore a snapshot of the homes, renovations, and commercial spaces we have delivered across Southwest Florida."
          />
          <div className="grid md:grid-cols-3 gap-6">
            {projects.map((project) => (
              <div key={project.title} className="group relative overflow-hidden rounded-2xl shadow-sm border border-slate-100">
                <img src={project.image} alt={project.title} className="h-64 w-full object-cover transition duration-500 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 via-slate-900/10 to-transparent" />
                <div className="absolute bottom-0 inset-x-0 p-4 text-white space-y-1">
                  <div className="flex items-center space-x-2 text-sm text-white/80">
                    <MapPin className="h-4 w-4" />
                    <span>{project.location}</span>
                  </div>
                  <p className="text-lg font-semibold">{project.title}</p>
                  <p className="text-sm text-white/80">{project.scope}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="process" className="mt-20 space-y-10">
          <SectionTitle
            eyebrow="Process"
            title="A proven path from consultation to completion"
            subtitle="We keep you informed at every milestone with a dedicated point of contact, weekly updates, and transparent reporting."
          />
          <div className="grid md:grid-cols-4 gap-6">
            {steps.map((step, index) => (
              <div key={step.title} className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 space-y-3">
                <div className="inline-flex items-center justify-center h-10 w-10 rounded-full bg-blue-50 text-blue-700 font-semibold">
                  {String(index + 1).padStart(2, '0')}
                </div>
                <div className="flex items-center space-x-2 text-sm text-blue-700">
                  {step.icon}
                  <span className="font-semibold">{step.title}</span>
                </div>
                <p className="text-sm text-gray-600 leading-relaxed">{step.copy}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="testimonials" className="mt-20 space-y-10">
          <SectionTitle
            eyebrow="Testimonials"
            title="Trusted by homeowners, developers, and business owners"
            subtitle="Clients choose DM GC PRO for responsive communication, clean job sites, and results that align with their vision."
          />
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((testimonial) => (
              <div key={testimonial.name} className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 space-y-4">
                <div className="flex items-center space-x-2 text-amber-500">
                  {Array.from({ length: testimonial.rating }).map((_, idx) => (
                    <Star key={idx} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <p className="text-gray-700 leading-relaxed">“{testimonial.quote}”</p>
                <div>
                  <p className="font-semibold text-gray-900">{testimonial.name}</p>
                  <p className="text-sm text-gray-500">{testimonial.role}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="contact" className="mt-20 grid md:grid-cols-3 gap-6 items-center">
          <div className="md:col-span-2 bg-white rounded-3xl border border-slate-100 shadow-sm p-8 space-y-6">
            <p className="text-sm font-semibold text-blue-700 uppercase tracking-wide">Let’s talk about your project</p>
            <h3 className="text-2xl md:text-3xl font-bold text-gray-900">Request a consultation or site visit</h3>
            <p className="text-gray-600">
              Share your goals and we’ll provide next steps within one business day. Expect transparent timelines, detailed pricing, and a dedicated project lead.
            </p>
            <div className="grid sm:grid-cols-2 gap-4 text-sm text-gray-700">
              <FeatureBullet text="Licensed & insured: CGC 1538263" />
              <FeatureBullet text="Serving Southwest Florida" />
              <FeatureBullet text="Collaborative with designers & architects" />
              <FeatureBullet text="Respectful crews and tidy job sites" />
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <a
                href="mailto:info@dmgcpro.com"
                className="flex items-center justify-center space-x-2 border border-slate-200 rounded-lg px-4 py-3 hover:border-blue-600 transition"
              >
                <Mail className="h-4 w-4 text-blue-700" />
                <span>info@dmgcpro.com</span>
              </a>
              <a
                href="tel:15551234567"
                className="flex items-center justify-center space-x-2 bg-blue-600 text-white rounded-lg px-4 py-3 font-semibold shadow-sm hover:bg-blue-700 transition"
              >
                <Phone className="h-4 w-4" />
                <span>(555) 123-4567</span>
              </a>
            </div>
          </div>
          <div className="bg-gradient-to-br from-blue-600 to-blue-700 text-white rounded-3xl p-6 space-y-4 shadow-lg">
            <div className="inline-flex items-center px-3 py-1 bg-white/15 rounded-full text-sm font-medium">
              <CheckCircle2 className="h-4 w-4 mr-2" />
              Licensed & Insured
            </div>
            <p className="text-2xl font-bold">Ready to get started?</p>
            <p className="text-white/80 text-sm">
              Tell us about your new construction or remodeling goals. We’ll assemble the right team and respond quickly.
            </p>
            <div className="space-y-3 text-sm">
              <div className="flex items-center space-x-2">
                <MapPin className="h-4 w-4" />
                <span>Southwest Florida</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="h-4 w-4" />
                <span>(555) 123-4567</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="h-4 w-4" />
                <span>info@dmgcpro.com</span>
              </div>
            </div>
            <a
              href="mailto:info@dmgcpro.com"
              className="inline-flex items-center space-x-2 bg-white text-blue-700 px-4 py-3 rounded-lg font-semibold hover:translate-y-[-1px] transition"
            >
              <span>Request Estimate</span>
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-white">
        <div className="max-w-6xl mx-auto px-6 py-8 grid md:grid-cols-3 gap-6 items-center">
          <div className="space-y-1">
            <p className="text-sm font-semibold text-gray-900">DM GC PRO • Remodeling & Construction</p>
            <p className="text-xs text-gray-600">CGC 1538263 • Southwest Florida</p>
          </div>
          <div className="flex items-center space-x-4 text-sm text-gray-600 justify-center md:justify-start">
            <ShieldCheck className="h-4 w-4 text-blue-700" />
            <span>Quality craftsmanship. Clear communication. Dependable timelines.</span>
          </div>
          <div className="flex items-center justify-end space-x-3">
            <a href="tel:15551234567" className="inline-flex items-center space-x-2 px-3 py-2 rounded-md border border-slate-200 text-sm font-semibold text-gray-700 hover:border-blue-600 transition">
              <Phone className="h-4 w-4 text-blue-700" />
              <span>(555) 123-4567</span>
            </a>
            <a href="mailto:info@dmgcpro.com" className="inline-flex items-center space-x-2 px-3 py-2 rounded-md bg-blue-600 text-white text-sm font-semibold shadow-sm hover:bg-blue-700 transition">
              <Mail className="h-4 w-4" />
              <span>Email Us</span>
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
