import { Helmet } from 'react-helmet-async'
import { useState } from 'react'
import { Phone, Calendar, Mail, AlertCircle } from 'lucide-react'

export default function BookNow() {
  const [formSubmitted, setFormSubmitted] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    dateTime: '',
    message: ''
  })

  const services = [
    "Women's Cut & Finish (£55)",
    "Men's Cut (£35)",
    "Cut & Blow Dry (£65)",
    "Full Colour (£85)",
    "Balayage (£120)",
    "Root Touch-up (£60)",
    "Deep Conditioning Treatment (£40)",
    "Keratin Treatment (£150)",
    "Blow Dry (£35)",
    "Special Occasion Updo (£70)",
    "Bespoke Consultation (Complimentary)"
  ]

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Placeholder endpoint integration
    // Normally POST to https://formspree.io/f/placeholder
    setFormSubmitted(true)
  }

  return (
    <>
      <Helmet>
        <title>Book an Appointment | Studio Bloom | Brixton Salon</title>
        <meta name="description" content="Request an appointment at Studio Bloom in Brixton, London. Book online via our request form or call our salon. View opening hours and styling availability." />
      </Helmet>

      {/* Header Banner */}
      <section className="bg-salon-stone/20 py-16 md:py-24 border-b border-salon-stone/40">
        <div className="max-w-4xl mx-auto px-6 text-center space-y-4">
          <span className="text-xs uppercase tracking-widest text-salon-olive font-medium">Reservations</span>
          <h1 className="text-4xl md:text-5xl font-light font-serif">Book an Appointment</h1>
          <div className="w-12 h-[1px] bg-salon-stone mx-auto my-4"></div>
          <p className="text-xs md:text-sm font-light text-salon-charcoal/70 tracking-wide max-w-xl mx-auto leading-relaxed">
            Appointments can be requested using the form below or by calling the salon directly. 
            We advise booking 2-3 weeks in advance for popular weekend slots.
          </p>
        </div>
      </section>

      {/* Booking Layout */}
      <section className="bg-salon-cream py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
            
            {/* Info Column */}
            <div className="lg:col-span-1 space-y-10">
              
              <div className="space-y-4">
                <h2 className="text-xl font-serif text-salon-charcoal">Booking Information</h2>
                <p className="text-xs text-salon-charcoal/70 leading-relaxed font-light font-sans">
                  Please submit your preferred date and time, and our salon coordinator will contact you within 24 hours to confirm your booking or offer alternatives.
                </p>
              </div>

              {/* Direct Booking Cards */}
              <div className="space-y-6">
                
                {/* Phone Call Card */}
                <div className="p-6 border border-salon-stone/50 bg-[#FAF9F6] space-y-3">
                  <div className="flex items-center space-x-2 text-salon-charcoal">
                    <Phone size={16} strokeWidth={1.5} className="text-salon-olive" />
                    <h3 className="font-serif text-sm uppercase tracking-wider font-semibold">Call to Book</h3>
                  </div>
                  <p className="text-xs text-salon-charcoal/60 leading-relaxed">
                    Prefer to speak to someone? Call us during open hours.
                  </p>
                  <p className="font-serif text-base text-salon-charcoal pt-1">
                    <a href="tel:+442071234567" className="hover:text-salon-olive transition-colors duration-300">
                      +44 (0)20 7123 4567
                    </a>
                  </p>
                </div>

                {/* Availability Card */}
                <div className="p-6 border border-salon-stone/50 bg-[#FAF9F6] space-y-3">
                  <div className="flex items-center space-x-2 text-salon-charcoal">
                    <Calendar size={16} strokeWidth={1.5} className="text-salon-olive" />
                    <h3 className="font-serif text-sm uppercase tracking-wider font-semibold">Availability</h3>
                  </div>
                  <p className="text-xs text-salon-charcoal/60 leading-relaxed">
                    Our standard hours of operations.
                  </p>
                  <div className="text-xs leading-relaxed space-y-1 text-salon-charcoal/80 pt-1 font-sans">
                    <div className="flex justify-between">
                      <span>Tuesday — Saturday</span>
                      <span className="font-medium">9:00am — 6:00pm</span>
                    </div>
                    <div className="flex justify-between text-salon-charcoal/50">
                      <span>Sunday — Monday</span>
                      <span>Closed</span>
                    </div>
                  </div>
                </div>

                {/* Important Notice */}
                <div className="flex gap-3 text-salon-charcoal/70 bg-salon-stone/10 p-4 border-l-2 border-salon-olive">
                  <AlertCircle size={18} strokeWidth={1.5} className="shrink-0 text-salon-olive" />
                  <p className="text-[10px] leading-relaxed">
                    <strong>Colour Policy:</strong> All new colour clients require a simple allergy patch test at least 48 hours prior to their appointment. This takes just 2 minutes at the salon.
                  </p>
                </div>

              </div>

            </div>

            {/* Form Column */}
            <div className="lg:col-span-2">
              <div className="bg-[#FAF9F6] border border-salon-stone/40 p-8 md:p-12">
                
                {formSubmitted ? (
                  <div className="space-y-6 py-12 text-center max-w-md mx-auto">
                    <h3 className="font-serif text-2xl text-salon-charcoal">Booking Request Received</h3>
                    <p className="text-xs text-salon-charcoal/80 leading-relaxed font-sans font-light">
                      Thank you, <strong>{formData.name}</strong>. We have received your request for <strong>{formData.service}</strong>. 
                      Our team will check our availability for <strong>{formData.dateTime}</strong> and contact you by email or phone shortly to confirm.
                    </p>
                    <button 
                      onClick={() => {
                        setFormSubmitted(false)
                        setFormData({ name: '', email: '', phone: '', service: '', dateTime: '', message: '' })
                      }}
                      className="btn-primary"
                    >
                      Submit Another Request
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="space-y-2">
                      <h2 className="text-xl font-serif text-salon-charcoal">Request Form</h2>
                      <p className="text-xs text-salon-charcoal/50 font-light">Fields marked * are required.</p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      {/* Name */}
                      <div className="space-y-2">
                        <label htmlFor="name" className="block text-[10px] uppercase tracking-widest text-salon-charcoal/70 font-medium">
                          Your Name *
                        </label>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          required
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="e.g. Eleanor Vance"
                          className="w-full bg-salon-cream border border-salon-stone/50 px-4 py-2.5 text-xs text-salon-charcoal focus:border-salon-olive focus:outline-none transition-colors duration-300 font-sans"
                        />
                      </div>

                      {/* Email */}
                      <div className="space-y-2">
                        <label htmlFor="email" className="block text-[10px] uppercase tracking-widest text-salon-charcoal/70 font-medium">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          required
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="e.g. eleanor@example.com"
                          className="w-full bg-salon-cream border border-salon-stone/50 px-4 py-2.5 text-xs text-salon-charcoal focus:border-salon-olive focus:outline-none transition-colors duration-300 font-sans"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      {/* Phone */}
                      <div className="space-y-2">
                        <label htmlFor="phone" className="block text-[10px] uppercase tracking-widest text-salon-charcoal/70 font-medium">
                          Phone Number *
                        </label>
                        <input
                          type="tel"
                          id="phone"
                          name="phone"
                          required
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="e.g. 07123 456789"
                          className="w-full bg-salon-cream border border-salon-stone/50 px-4 py-2.5 text-xs text-salon-charcoal focus:border-salon-olive focus:outline-none transition-colors duration-300 font-sans"
                        />
                      </div>

                      {/* Service Choice */}
                      <div className="space-y-2">
                        <label htmlFor="service" className="block text-[10px] uppercase tracking-widest text-salon-charcoal/70 font-medium">
                          Preferred Service *
                        </label>
                        <select
                          id="service"
                          name="service"
                          required
                          value={formData.service}
                          onChange={handleChange}
                          className="w-full bg-salon-cream border border-salon-stone/50 px-4 py-2.5 text-xs text-salon-charcoal focus:border-salon-olive focus:outline-none transition-colors duration-300 font-sans appearance-none"
                        >
                          <option value="">Select a service...</option>
                          {services.map((svc, i) => (
                            <option key={i} value={svc}>{svc}</option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* Date/Time */}
                    <div className="space-y-2">
                      <label htmlFor="dateTime" className="block text-[10px] uppercase tracking-widest text-salon-charcoal/70 font-medium">
                        Preferred Date & Time *
                      </label>
                      <input
                        type="text"
                        id="dateTime"
                        name="dateTime"
                        required
                        value={formData.dateTime}
                        onChange={handleChange}
                        placeholder="e.g. Wednesday 18th June, Afternoon"
                        className="w-full bg-salon-cream border border-salon-stone/50 px-4 py-2.5 text-xs text-salon-charcoal focus:border-salon-olive focus:outline-none transition-colors duration-300 font-sans"
                      />
                    </div>

                    {/* Message */}
                    <div className="space-y-2">
                      <label htmlFor="message" className="block text-[10px] uppercase tracking-widest text-salon-charcoal/70 font-medium">
                        Notes & Special Requests
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows="4"
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Please let us know about hair history (especially for colour jobs) or special details."
                        className="w-full bg-salon-cream border border-salon-stone/50 px-4 py-2.5 text-xs text-salon-charcoal focus:border-salon-olive focus:outline-none transition-colors duration-300 font-sans resize-none"
                      ></textarea>
                    </div>

                    {/* Submit Button */}
                    <div className="pt-2">
                      <button type="submit" className="btn-primary w-full">
                        Submit Booking Request
                      </button>
                    </div>
                  </form>
                )}

              </div>
            </div>

          </div>
        </div>
      </section>
    </>
  )
}
