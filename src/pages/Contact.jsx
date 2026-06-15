import { Helmet } from 'react-helmet-async'
import { useState } from 'react'
import { MapPin, Phone, Mail, Clock, CheckCircle } from 'lucide-react'

export default function Contact() {
  const [formSubmitted, setFormSubmitted] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    service: '',
    message: ''
  })

  const services = [
    "General Enquiry",
    "Hair Cut & Finish",
    "Bespoke Colouring",
    "Restorative Treatments",
    "Styling & Occasions",
    "Press & Careers"
  ]

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Normally POST to Formspree placeholder endpoint
    // fetch('https://formspree.io/f/placeholder_id', { method: 'POST', body: JSON.stringify(formData) })
    setFormSubmitted(true)
  }

  return (
    <>
      <Helmet>
        <title>Contact Us | Studio Bloom | Brixton, London</title>
        <meta name="description" content="Get in touch with Studio Bloom in Brixton, London. View our address, opening hours, telephone number, or send us a message using our contact form." />
      </Helmet>

      {/* Header Banner */}
      <section className="bg-salon-stone/20 py-16 md:py-24 border-b border-salon-stone/40">
        <div className="max-w-4xl mx-auto px-6 text-center space-y-4">
          <span className="text-xs uppercase tracking-widest text-salon-olive font-medium">Connect</span>
          <h1 className="text-4xl md:text-5xl font-light font-serif">Contact Us</h1>
          <div className="w-12 h-[1px] bg-salon-stone mx-auto my-4"></div>
          <p className="text-xs md:text-sm font-light text-salon-charcoal/70 tracking-wide max-w-xl mx-auto leading-relaxed">
            Have questions about our treatments or want to speak with a stylist? 
            Send us a message below, and our salon coordinator will respond as soon as possible.
          </p>
        </div>
      </section>

      {/* Contact Details & Form */}
      <section className="bg-salon-cream py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
            
            {/* Contact Details side */}
            <div className="space-y-12">
              <div className="space-y-4">
                <h2 className="text-2xl font-serif text-salon-charcoal">Get In Touch</h2>
                <p className="text-xs text-salon-charcoal/70 leading-relaxed font-light font-sans max-w-md">
                  We look forward to welcoming you to our quiet retreat. If you are looking to book, you can also use our booking form for faster responses.
                </p>
              </div>

              <div className="space-y-8">
                
                {/* Location */}
                <div className="flex items-start space-x-4">
                  <div className="p-2 border border-salon-stone bg-[#FAF9F6] text-salon-olive shrink-0">
                    <MapPin size={16} strokeWidth={1.5} />
                  </div>
                  <div className="space-y-1 text-left text-xs font-sans">
                    <h3 className="uppercase tracking-wider font-semibold text-salon-charcoal">Location</h3>
                    <p className="text-salon-charcoal/75 leading-relaxed">
                      18 Acre Lane, Brixton, London SW2 5SG
                    </p>
                  </div>
                </div>

                {/* Telephone */}
                <div className="flex items-start space-x-4">
                  <div className="p-2 border border-salon-stone bg-[#FAF9F6] text-salon-olive shrink-0">
                    <Phone size={16} strokeWidth={1.5} />
                  </div>
                  <div className="space-y-1 text-left text-xs font-sans">
                    <h3 className="uppercase tracking-wider font-semibold text-salon-charcoal">Telephone</h3>
                    <p className="text-salon-charcoal/75">
                      <a href="tel:+442071234567" className="hover:text-salon-olive transition-colors duration-300">
                        +44 (0)20 7123 4567
                      </a>
                    </p>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start space-x-4">
                  <div className="p-2 border border-salon-stone bg-[#FAF9F6] text-salon-olive shrink-0">
                    <Mail size={16} strokeWidth={1.5} />
                  </div>
                  <div className="space-y-1 text-left text-xs font-sans">
                    <h3 className="uppercase tracking-wider font-semibold text-salon-charcoal">Email</h3>
                    <p className="text-salon-charcoal/75">
                      <a href="mailto:hello@studiobloom.co.uk" className="hover:text-salon-olive transition-colors duration-300">
                        hello@studiobloom.co.uk
                      </a>
                    </p>
                  </div>
                </div>

                {/* Hours */}
                <div className="flex items-start space-x-4">
                  <div className="p-2 border border-salon-stone bg-[#FAF9F6] text-salon-olive shrink-0">
                    <Clock size={16} strokeWidth={1.5} />
                  </div>
                  <div className="space-y-1 text-left text-xs font-sans w-full">
                    <h3 className="uppercase tracking-wider font-semibold text-salon-charcoal">Opening Hours</h3>
                    <div className="text-salon-charcoal/75 space-y-0.5 leading-relaxed max-w-xs">
                      <div className="flex justify-between">
                        <span>Tuesday — Saturday</span>
                        <span>9:00am — 6:00pm</span>
                      </div>
                      <div className="flex justify-between text-salon-charcoal/50">
                        <span>Sunday — Monday</span>
                        <span>Closed</span>
                      </div>
                    </div>
                  </div>
                </div>

              </div>
            </div>

            {/* Form side */}
            <div className="bg-[#FAF9F6] border border-salon-stone/40 p-8 md:p-12">
              {formSubmitted ? (
                <div className="text-center py-12 space-y-6 max-w-sm mx-auto">
                  <div className="flex justify-center text-salon-olive">
                    <CheckCircle size={48} strokeWidth={1.2} />
                  </div>
                  <h3 className="font-serif text-2xl text-salon-charcoal">Message Sent</h3>
                  <p className="text-xs text-salon-charcoal/80 leading-relaxed font-sans font-light">
                    Thank you for reaching out, <strong>{formData.name}</strong>. We have received your message regarding <strong>{formData.service}</strong> and will get back to you within 24 hours.
                  </p>
                  <button 
                    onClick={() => {
                      setFormSubmitted(false)
                      setFormData({ name: '', email: '', service: '', message: '' })
                    }}
                    className="btn-primary"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form 
                  onSubmit={handleSubmit} 
                  action="https://formspree.io/f/placeholder" 
                  method="POST" 
                  className="space-y-6"
                >
                  <div className="space-y-2">
                    <h2 className="text-xl font-serif text-salon-charcoal">Send a Message</h2>
                    <p className="text-xs text-salon-charcoal/50 font-light">We typically reply within a few hours.</p>
                  </div>

                  {/* Name */}
                  <div className="space-y-2">
                    <label htmlFor="name" className="block text-[10px] uppercase tracking-widest text-salon-charcoal/70 font-medium">
                      Your Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g. Liam Sterling"
                      className="w-full bg-salon-cream border border-salon-stone/50 px-4 py-2.5 text-xs text-salon-charcoal focus:border-salon-olive focus:outline-none transition-colors duration-300 font-sans"
                    />
                  </div>

                  {/* Email */}
                  <div className="space-y-2">
                    <label htmlFor="email" className="block text-[10px] uppercase tracking-widest text-salon-charcoal/70 font-medium">
                      Email Address
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="e.g. liam@example.com"
                      className="w-full bg-salon-cream border border-salon-stone/50 px-4 py-2.5 text-xs text-salon-charcoal focus:border-salon-olive focus:outline-none transition-colors duration-300 font-sans"
                    />
                  </div>

                  {/* Service Preference */}
                  <div className="space-y-2">
                    <label htmlFor="service" className="block text-[10px] uppercase tracking-widest text-salon-charcoal/70 font-medium">
                      Area of Enquiry
                    </label>
                    <select
                      id="service"
                      name="service"
                      required
                      value={formData.service}
                      onChange={handleChange}
                      className="w-full bg-salon-cream border border-salon-stone/50 px-4 py-2.5 text-xs text-salon-charcoal focus:border-salon-olive focus:outline-none transition-colors duration-300 font-sans appearance-none"
                    >
                      <option value="">Select an option...</option>
                      {services.map((svc, i) => (
                        <option key={i} value={svc}>{svc}</option>
                      ))}
                    </select>
                  </div>

                  {/* Message */}
                  <div className="space-y-2">
                    <label htmlFor="message" className="block text-[10px] uppercase tracking-widest text-salon-charcoal/70 font-medium">
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows="5"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="How can we help you?"
                      className="w-full bg-salon-cream border border-salon-stone/50 px-4 py-2.5 text-xs text-salon-charcoal focus:border-salon-olive focus:outline-none transition-colors duration-300 font-sans resize-none"
                    ></textarea>
                  </div>

                  {/* Submit Button */}
                  <div className="pt-2">
                    <button type="submit" className="btn-primary w-full">
                      Send Message
                    </button>
                  </div>
                </form>
              )}
            </div>

          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="bg-salon-stone/20 h-96 border-t border-salon-stone/40">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2486.299447372138!2d-0.12282218423205934!3d51.461825379628045!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4876046e7f1fffff%3A0x86bd61c8282381e0!2sAcre%20Lane%2C%20London!5e0!3m2!1sen!2suk!4v1655280000000!5m2!1sen!2suk"
          className="w-full h-full border-0 grayscale opacity-80 filter contrast-[90%] brightness-[95%]"
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Studio Bloom Detailed Location Map"
        ></iframe>
      </section>
    </>
  )
}
