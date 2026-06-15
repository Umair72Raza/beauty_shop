import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'

export default function Team() {
  const teamMembers = [
    {
      name: "Clara Vance",
      role: "Creative Director & Precision Cutting",
      bio: "With over twelve years of experience in London and Paris, Clara specializes in structured, low-maintenance shapes that move naturally. She believes a good cut should evolve beautifully between appointments.",
      image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&h=1000&q=80"
    },
    {
      name: "Marcus Thorne",
      role: "Master Colourist",
      bio: "Marcus is renowned for his bespoke freehand balayage and corrective work. He works closely with natural hair tones to achieve warm, sun-kissed textures while prioritizing hair health above all else.",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&h=1000&q=80"
    },
    {
      name: "Elena Rostova",
      role: "Styling & Keratin Specialist",
      bio: "Elena specializes in luxurious blowout styling and chemical-free smoothing treatments. Her calming approach ensures that every guest feels thoroughly relaxed during their transformation.",
      image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=800&h=1000&q=80"
    }
  ]

  return (
    <>
      <Helmet>
        <title>Our Stylists & Team | Studio Bloom | Brixton</title>
        <meta name="description" content="Meet the expert styling team at Studio Bloom in Brixton, London. Specialising in precision cutting, master hair colouring, balayage, and restorative styling." />
      </Helmet>

      {/* Header Banner */}
      <section className="bg-salon-stone/20 py-16 md:py-24 border-b border-salon-stone/40">
        <div className="max-w-4xl mx-auto px-6 text-center space-y-4">
          <span className="text-xs uppercase tracking-widest text-salon-olive font-medium">The Stylists</span>
          <h1 className="text-4xl md:text-5xl font-light font-serif">Meet Our Team</h1>
          <div className="w-12 h-[1px] bg-salon-stone mx-auto my-4"></div>
          <p className="text-xs md:text-sm font-light text-salon-charcoal/70 tracking-wide max-w-xl mx-auto leading-relaxed">
            Our small team of dedicated professionals share a common ethos: considered, high-quality, and personalized care. We train continuously to bring you the latest in sustainable haircare techniques.
          </p>
        </div>
      </section>

      {/* Team Profiles Section */}
      <section className="bg-salon-cream py-20 md:py-28">
        <div className="max-w-6xl mx-auto px-6 md:px-12">
          <div className="space-y-24 md:space-y-32">
            
            {teamMembers.map((member, index) => (
              <div 
                key={index} 
                className={`flex flex-col lg:flex-row items-center gap-12 lg:gap-20 ${
                  index % 2 === 1 ? 'lg:flex-row-reverse' : ''
                }`}
              >
                
                {/* Photo container */}
                <div className="w-full lg:w-1/2 max-w-md lg:max-w-none">
                  <div className="overflow-hidden bg-salon-stone/30 aspect-[4/5] border border-salon-stone/40">
                    <img 
                      src={member.image} 
                      alt={member.name} 
                      loading="lazy" 
                      className="w-full h-full object-cover filter grayscale contrast-[95%] hover:grayscale-0 hover:scale-[1.02] transition-all duration-700 ease-out"
                    />
                  </div>
                </div>

                {/* Info container */}
                <div className="w-full lg:w-1/2 space-y-6 text-left">
                  <div className="space-y-2">
                    <span className="text-[10px] uppercase tracking-widest text-salon-olive font-semibold">{member.role}</span>
                    <h2 className="text-3xl font-serif text-salon-charcoal">{member.name}</h2>
                  </div>
                  <div className="salon-line"></div>
                  <p className="text-sm text-salon-charcoal/80 leading-relaxed font-light font-sans">
                    {member.bio}
                  </p>
                  <div className="pt-4">
                    <Link to="/book" className="btn-secondary">
                      Book with {member.name.split(' ')[0]}
                    </Link>
                  </div>
                </div>

              </div>
            ))}

          </div>
        </div>
      </section>

      {/* Philosophy Callout */}
      <section className="bg-[#FAF9F6] border-t border-salon-stone/40 py-20 md:py-28 text-center px-6">
        <div className="max-w-2xl mx-auto space-y-6">
          <h2 className="text-2xl md:text-3xl font-light font-serif">Join Our Circle</h2>
          <p className="text-xs md:text-sm font-light text-salon-charcoal/70 leading-relaxed">
            We are always looking for creative, passionate stylists who share our values of sustainability, attention to detail, and a calm working environment.
          </p>
          <div className="pt-4">
            <a 
              href="mailto:careers@studiobloom.co.uk" 
              className="text-xs uppercase tracking-widest font-medium hover:text-salon-olive transition-colors duration-300 border-b border-salon-charcoal hover:border-salon-olive pb-1"
            >
              Get in Touch — careers@studiobloom.co.uk
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
