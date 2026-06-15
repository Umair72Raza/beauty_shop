import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'

export default function Services() {
  const serviceCategories = [
    {
      id: 'hair',
      title: 'Hair Cut & Finish',
      description: 'Precision cuts tailored to your unique features, lifestyle, and hair texture.',
      items: [
        {
          name: "Women's Cut & Finish",
          price: "£55",
          description: "Includes a thorough consultation, refreshing wash, head massage, precision cut, and styling."
        },
        {
          name: "Men's Cut",
          price: "£35",
          description: "A tailored wash, cut, and scalp massage, finished with premium styling products."
        },
        {
          name: "Cut & Blow Dry",
          price: "£65",
          description: "Our signature wash and precision cut, followed by a bouncy, long-lasting blow dry finish."
        }
      ]
    },
    {
      id: 'colour',
      title: 'Bespoke Colouring',
      description: 'Bespoke colouring techniques focusing on dimension, tone, and maintaining hair integrity.',
      items: [
        {
          name: "Full Colour",
          price: "£85",
          description: "All-over permanent or semi-permanent colour tailored to add depth, shine, and rich tones."
        },
        {
          name: "Balayage",
          price: "£120",
          description: "Bespoke, hand-painted highlights that blend seamlessly for a soft, natural-looking regrowth."
        },
        {
          name: "Root Touch-up",
          price: "£60",
          description: "Precise application to cover regrowth, maintaining seamless consistency with your existing colour."
        }
      ]
    },
    {
      id: 'treatments',
      title: 'Restorative Treatments',
      description: 'Intense treatments to repair, nourish, and protect your hair from root to tip.',
      items: [
        {
          name: "Deep Conditioning Treatment",
          price: "£40",
          description: "A customized hair mask infused with botanical extracts to restore deep moisture and elasticity."
        },
        {
          name: "Keratin Treatment",
          price: "£150",
          description: "A premium smoothing therapy that eliminates frizz, adds intense shine, and cuts down drying time."
        }
      ]
    },
    {
      id: 'styling',
      title: 'Styling & Occasions',
      description: 'Elegant styles for your everyday events, meetings, or special life moments.',
      items: [
        {
          name: "Blow Dry",
          price: "£35",
          description: "A relaxing wash and condition followed by a professional blowout using premium styling tools."
        },
        {
          name: "Special Occasion Updo",
          price: "£70",
          description: "Artistic updos, braids, or editorial styling tailored for weddings, galas, or special evenings."
        }
      ]
    }
  ]

  return (
    <>
      <Helmet>
        <title>Services & Prices | Studio Bloom | Brixton Salon</title>
        <meta name="description" content="Explore our menu of hair cutting, custom colouring (balayage, root touch-up), restorative treatments, and professional blow dries at Studio Bloom in Brixton." />
      </Helmet>

      {/* Header Banner */}
      <section className="bg-salon-stone/20 py-16 md:py-24 border-b border-salon-stone/40">
        <div className="max-w-4xl mx-auto px-6 text-center space-y-4">
          <span className="text-xs uppercase tracking-widest text-salon-olive font-medium">Our Menu</span>
          <h1 className="text-4xl md:text-5xl font-light font-serif">Services & Pricing</h1>
          <div className="w-12 h-[1px] bg-salon-stone mx-auto my-4"></div>
          <p className="text-xs md:text-sm font-light text-salon-charcoal/70 tracking-wide max-w-xl mx-auto leading-relaxed">
            We operate a gender-neutral pricing policy based on time and complexity. 
            All services include a complimentary consultation and premium organic haircare products.
          </p>
        </div>
      </section>

      {/* Services List Section */}
      <section className="bg-salon-cream py-20 md:py-28">
        <div className="max-w-5xl mx-auto px-6 md:px-12">
          <div className="space-y-20 md:space-y-28">
            
            {serviceCategories.map((category) => (
              <div key={category.id} className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-16">
                
                {/* Category Title/Desc */}
                <div className="lg:col-span-1 space-y-3">
                  <h2 className="text-2xl font-serif text-salon-charcoal leading-tight">{category.title}</h2>
                  <p className="text-xs text-salon-charcoal/60 leading-relaxed font-light font-sans">
                    {category.description}
                  </p>
                </div>

                {/* Items List */}
                <div className="lg:col-span-2 space-y-10">
                  {category.items.map((item, index) => (
                    <div key={index} className="group space-y-2">
                      <div className="flex justify-between items-baseline gap-4">
                        <h3 className="font-serif text-base md:text-lg text-salon-charcoal group-hover:text-salon-olive transition-colors duration-300">
                          {item.name}
                        </h3>
                        <span className="font-serif text-base font-light text-salon-charcoal">
                          {item.price}
                        </span>
                      </div>
                      <div className="salon-line"></div>
                      <p className="text-xs text-salon-charcoal/60 leading-relaxed font-light font-sans">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>

              </div>
            ))}

          </div>
        </div>
      </section>

      {/* Booking Notice Section */}
      <section className="bg-[#FAF9F6] border-t border-salon-stone/40 py-16 md:py-24 text-center px-6">
        <div className="max-w-2xl mx-auto space-y-6">
          <h2 className="text-2xl md:text-3xl font-light font-serif">Bespoke Adjustments</h2>
          <p className="text-xs md:text-sm font-light text-salon-charcoal/70 leading-relaxed">
            Need something specific, or not sure which service is right for you? We offer complimentary 15-minute consultations to discuss options, examine hair texture, and perform skin allergy patch tests.
          </p>
          <div className="pt-4 flex justify-center space-x-4">
            <Link to="/book" className="btn-primary">
              Book Appointment
            </Link>
            <Link to="/contact" className="btn-secondary">
              Get in Touch
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
