import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import { ArrowRight, Star, Clock, MapPin } from 'lucide-react'

export default function Home() {
  const featuredServices = [
    {
      name: "Women's Cut & Finish",
      description: "A tailored wash, cut, and signature blow dry designed to complement your features.",
      price: "£55"
    },
    {
      name: "Balayage",
      description: "Custom, hand-painted highlights that create a natural, sun-kissed dimension.",
      price: "£120"
    },
    {
      name: "Deep Conditioning Treatment",
      description: "An intense nourishing mask tailored to restore moisture, shine, and hair health.",
      price: "£40"
    }
  ]

  const testimonials = [
    {
      quote: "Studio Bloom is a sanctuary. The atmosphere is peaceful, and the attention to detail from the stylists is unmatched. My cut is always perfect.",
      author: "Eleanor V.",
      location: "Brixton"
    },
    {
      quote: "The only place I trust with my balayage. They take a considered approach, always keeping my hair healthy while getting the exact shade I want.",
      author: "Sophia M.",
      location: "Herne Hill"
    },
    {
      quote: "An understated, luxurious experience. No loud music or rushed appointments — just beautiful, personalised care from start to finish.",
      author: "Julian K.",
      location: "Clapham"
    }
  ]

  return (
    <>
      <Helmet>
        <title>Studio Bloom | Considered Hair & Beauty Salon | Brixton, London</title>
        <meta name="description" content="Welcome to Studio Bloom, a peaceful hair and beauty salon in Brixton, London. We offer considered, personalized care including haircuts, bespoke coloring, treatments, and styling." />
      </Helmet>

      {/* Hero Section */}
      <section className="relative h-[80vh] md:h-[90vh] flex items-center justify-center overflow-hidden bg-salon-charcoal">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=2000&q=80" 
            alt="Hair styling detail at Studio Bloom" 
            loading="eager"
            className="w-full h-full object-cover opacity-50 filter grayscale-[20%]"
          />
        </div>
        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center text-salon-cream space-y-6 animate-fade-in">
          <p className="text-xs uppercase tracking-mega text-salon-stone">Studio Bloom — Brixton</p>
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-light text-salon-cream leading-tight font-serif max-w-4xl mx-auto">
            Considered care, from cut to colour.
          </h1>
          <p className="text-sm md:text-base font-light tracking-wide max-w-xl mx-auto text-salon-cream/80 font-sans">
            A quiet space in the heart of South London dedicated to healthy hair and bespoke beauty rituals.
          </p>
          <div className="pt-4">
            <Link to="/book" className="btn-primary bg-salon-cream text-salon-charcoal border-salon-cream hover:bg-transparent hover:text-salon-cream">
              Book an Appointment
            </Link>
          </div>
        </div>
      </section>

      {/* Philosophy / Introduction */}
      <section className="bg-salon-cream py-20 md:py-32">
        <div className="max-w-4xl mx-auto px-6 text-center space-y-8 animate-slide-up">
          <span className="text-xs uppercase tracking-widest text-salon-olive font-medium">Our Philosophy</span>
          <h2 className="text-3xl md:text-4xl font-light font-serif leading-snug max-w-2xl mx-auto">
            A calm, tailored approach to beauty.
          </h2>
          <p className="text-sm md:text-base leading-relaxed text-salon-charcoal/80 font-light max-w-2xl mx-auto font-sans">
            At Studio Bloom, we believe in hair and beauty care that is both restorative and deeply personal. 
            We step away from the rushed pace of the high street to offer a peaceful, welcoming environment. 
            Every appointment begins with a thorough consultation, ensuring your cut, colour, or treatment is 
            crafted uniquely for you, with longevity and natural texture in mind.
          </p>
          <div className="pt-4 flex justify-center">
            <Link to="/team" className="flex items-center text-xs uppercase tracking-widest font-medium hover:text-salon-olive transition-colors duration-300 group">
              <span>Meet the team</span>
              <ArrowRight size={14} className="ml-2 group-hover:translate-x-1 transition-transform duration-300" />
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Services Preview */}
      <section className="bg-[#FAF9F6] border-y border-salon-stone/40 py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="text-center space-y-4 mb-16">
            <span className="text-xs uppercase tracking-widest text-salon-olive font-medium">Selected Treatments</span>
            <h2 className="text-3xl md:text-4xl font-light font-serif">Featured Services</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredServices.map((service, index) => (
              <div 
                key={index} 
                className="bg-salon-cream p-8 md:p-10 border border-salon-stone/30 hover:border-salon-stone transition-colors duration-500 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex justify-between items-baseline gap-4">
                    <h3 className="font-serif text-lg md:text-xl text-salon-charcoal">{service.name}</h3>
                    <span className="font-serif text-lg font-light text-salon-olive">{service.price}</span>
                  </div>
                  <div className="salon-line"></div>
                  <p className="text-xs text-salon-charcoal/70 leading-relaxed font-light font-sans">
                    {service.description}
                  </p>
                </div>
                <div className="pt-8 text-left">
                  <Link to="/services" className="text-[10px] uppercase tracking-widest font-semibold hover:text-salon-olive transition-colors duration-300">
                    View Full Menu &rarr;
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-salon-cream py-20 md:py-28">
        <div className="max-w-6xl mx-auto px-6 md:px-12">
          <div className="text-center space-y-4 mb-16">
            <span className="text-xs uppercase tracking-widest text-salon-olive font-medium">Client Reviews</span>
            <h2 className="text-3xl md:text-4xl font-light font-serif">Kind Words</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {testimonials.map((t, idx) => (
              <div key={idx} className="space-y-6 flex flex-col justify-between text-center md:text-left">
                <div className="flex justify-center md:justify-start space-x-1 text-salon-olive">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={14} fill="currentColor" stroke="none" />
                  ))}
                </div>
                <p className="text-sm font-light italic leading-relaxed text-salon-charcoal/90 font-sans">
                  "{t.quote}"
                </p>
                <div>
                  <p className="font-serif text-sm text-salon-charcoal">{t.author}</p>
                  <p className="text-[10px] uppercase tracking-wider text-salon-charcoal/50">{t.location}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Location Strip & Maps */}
      <section className="bg-salon-stone/20 border-t border-salon-stone/40">
        <div className="grid grid-cols-1 lg:grid-cols-2">
          {/* Info Side */}
          <div className="p-8 md:p-16 lg:p-24 flex flex-col justify-center space-y-8">
            <div className="space-y-4">
              <span className="text-xs uppercase tracking-widest text-salon-olive font-medium">Find Us</span>
              <h2 className="text-3xl font-light font-serif">In The Heart of Brixton</h2>
              <p className="text-sm text-salon-charcoal/80 font-light leading-relaxed max-w-md">
                Located on Acre Lane, our salon is a short walk from Brixton underground and overground stations, offering a peaceful retreat from the lively high street.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 text-xs">
              <div className="space-y-3">
                <div className="flex items-center space-x-2 text-salon-charcoal font-medium">
                  <MapPin size={16} strokeWidth={1.5} className="text-salon-olive" />
                  <span className="uppercase tracking-wider">Address</span>
                </div>
                <p className="leading-relaxed text-salon-charcoal/75 font-light pl-6">
                  18 Acre Lane<br />
                  Brixton, London<br />
                  SW2 5SG
                </p>
              </div>

              <div className="space-y-3">
                <div className="flex items-center space-x-2 text-salon-charcoal font-medium">
                  <Clock size={16} strokeWidth={1.5} className="text-salon-olive" />
                  <span className="uppercase tracking-wider">Opening Hours</span>
                </div>
                <p className="leading-relaxed text-salon-charcoal/75 font-light pl-6">
                  Tue — Sat: 9:00am — 6:00pm<br />
                  Sun — Mon: Closed
                </p>
              </div>
            </div>
          </div>

          {/* Map Side (Placeholder Iframe with elegant greige layout) */}
          <div className="h-80 lg:h-auto min-h-[350px] relative bg-salon-stone/40">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2486.299447372138!2d-0.12282218423205934!3d51.461825379628045!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4876046e7f1fffff%3A0x86bd61c8282381e0!2sAcre%20Lane%2C%20London!5e0!3m2!1sen!2suk!4v1655280000000!5m2!1sen!2suk"
              className="w-full h-full border-0 grayscale opacity-80 filter contrast-[90%] brightness-[95%]"
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Studio Bloom Location Map"
            ></iframe>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="bg-salon-charcoal text-salon-cream py-20 md:py-28 text-center px-6">
        <div className="max-w-3xl mx-auto space-y-6">
          <h2 className="text-3xl md:text-5xl font-light text-salon-cream font-serif">Ready for a change?</h2>
          <p className="text-sm font-light text-salon-cream/80 max-w-md mx-auto">
            Book your styling or colour service with us today. Enjoy a bespoke, relaxing salon experience.
          </p>
          <div className="pt-4">
            <Link to="/book" className="btn-primary bg-salon-cream text-salon-charcoal border-salon-cream hover:bg-transparent hover:text-salon-cream">
              Book Your Appointment
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
