export default function SJStripingHomepage() {
  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans">
      {/* Header */}
      <header className="bg-black text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <img
              src="/mnt/data/db723c0a-31da-4b86-a7a2-855c8e55298c.png"
              alt="S&J Striping LLC Logo"
              className="h-16 object-contain"
            />
          </div>

          <div className="hidden md:flex gap-6 text-sm font-medium">
            <a href="#services" className="hover:text-yellow-400">Services</a>
            <a href="#estimate" className="hover:text-yellow-400">Free Estimate</a>
            <a href="#contact" className="hover:text-yellow-400">Contact</a>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative bg-gray-900 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1506521781263-d8422e82f27a?q=80&w=1600&auto=format&fit=crop')] bg-cover bg-center" />

        <div className="relative max-w-7xl mx-auto px-6 py-28 text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-6">
            Professional Parking Lot Restriping & Pavement Marking
          </h1>

          <p className="text-lg md:text-xl max-w-3xl mx-auto text-gray-200 mb-8">
            Proudly serving Effingham County and surrounding areas across Georgia and the Lowcountry.
            Reliable striping solutions for commercial properties, apartments, retail centers, and businesses.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button className="bg-yellow-400 hover:bg-yellow-300 text-black font-bold px-8 py-4 rounded-2xl shadow-xl transition">
              Get Free Estimate
            </button>

            <button className="border border-white hover:bg-white hover:text-black px-8 py-4 rounded-2xl transition">
              Book Appointment
            </button>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-14">
          <h2 className="text-4xl font-bold mb-4">Our Services</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            High-quality striping services designed to improve safety, visibility, and curb appeal.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            'Parking Lot Restriping',
            'ADA Handicap Markings',
            'Fire Lane Striping',
            'Warehouse Striping',
            'Curb Painting & Stenciling',
            'New Layout Striping',
          ].map((service) => (
            <div
              key={service}
              className="bg-white border border-gray-200 rounded-3xl p-8 shadow-md hover:shadow-xl transition"
            >
              <div className="w-12 h-12 rounded-xl bg-yellow-400 mb-4" />
              <h3 className="text-xl font-semibold mb-2">{service}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Professional pavement marking with clean lines, durable paint, and dependable service.
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Estimate Form */}
      <section id="estimate" className="bg-gray-100 py-20 px-6">
        <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-2xl p-10">
          <div className="text-center mb-10">
            <h2 className="text-4xl font-bold mb-3">Request a Free Estimate</h2>
            <p className="text-gray-600">
              Tell us about your property and we’ll get back to you quickly.
            </p>
          </div>

          <form className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <input
              type="text"
              placeholder="Full Name"
              className="border border-gray-300 rounded-xl px-4 py-3"
            />

            <input
              type="tel"
              placeholder="Phone Number"
              className="border border-gray-300 rounded-xl px-4 py-3"
            />

            <input
              type="email"
              placeholder="Email Address"
              className="border border-gray-300 rounded-xl px-4 py-3 md:col-span-2"
            />

            <input
              type="text"
              placeholder="Property Location"
              className="border border-gray-300 rounded-xl px-4 py-3 md:col-span-2"
            />

            <textarea
              placeholder="Tell us about the job..."
              rows="5"
              className="border border-gray-300 rounded-xl px-4 py-3 md:col-span-2"
            />

            <button className="md:col-span-2 bg-black hover:bg-gray-800 text-white py-4 rounded-2xl font-semibold transition">
              Submit Request
            </button>
          </form>
        </div>
      </section>

      {/* Service Area */}
      <section className="max-w-7xl mx-auto px-6 py-20 text-center">
        <h2 className="text-4xl font-bold mb-6">Service Area</h2>

        <p className="text-gray-600 max-w-3xl mx-auto mb-10">
          Based in Effingham County, Georgia — proudly serving customers across Georgia and surrounding areas within a 3–4 hour radius.
        </p>

        <div className="flex flex-wrap justify-center gap-4">
          {[
            'Savannah',
            'Pooler',
            'Statesboro',
            'Hinesville',
            'Brunswick',
            'Augusta',
            'Macon',
            'Jacksonville',
            'Charleston',
          ].map((city) => (
            <div
              key={city}
              className="bg-yellow-100 text-black px-5 py-3 rounded-full font-medium"
            >
              {city}
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="bg-black text-white py-14 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">
          <div>
            <h3 className="text-2xl font-bold mb-4">S&J Striping LLC</h3>
            <p className="text-gray-400 leading-relaxed">
              Professional parking lot striping and pavement marking services throughout Georgia and the Lowcountry.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <div className="flex flex-col gap-2 text-gray-400">
              <a href="#services">Services</a>
              <a href="#estimate">Free Estimate</a>
              <a href="#contact">Contact</a>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <div className="text-gray-400 space-y-2">
              <p>Phone: (912) 610-3310</p>
              <p>Email: snjstripingllc@gmail.com</p>
              <p>Effingham County, GA</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
