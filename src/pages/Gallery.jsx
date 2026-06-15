import { Helmet } from 'react-helmet-async'
import { useState } from 'react'

export default function Gallery() {
  const [activeFilter, setActiveFilter] = useState('all')

  const galleryImages = [
    {
      id: 1,
      src: "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=800&q=80",
      alt: "Minimalist salon interior of Studio Bloom",
      category: "interior",
      title: "Salon Sanctuary"
    },
    {
      id: 2,
      src: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=800&q=80",
      alt: "Stylist washing a client's hair with botanical extracts",
      category: "styling",
      title: "Considered Wash"
    },
    {
      id: 3,
      src: "https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=800&q=80",
      alt: "Precision hair cutting detail",
      category: "styling",
      title: "Precision Cut"
    },
    {
      id: 4,
      src: "https://images.unsplash.com/photo-1596178065887-1198b6148b2b?auto=format&fit=crop&w=800&q=80",
      alt: "Close up of botanical skincare and oils",
      category: "products",
      title: "Botanical Apothecary"
    },
    {
      id: 5,
      src: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=800&q=80",
      alt: "Finished natural wave hairstyle",
      category: "looks",
      title: "Natural Waves"
    },
    {
      id: 6,
      src: "https://images.unsplash.com/photo-1605497746444-17dbec9d14c2?auto=format&fit=crop&w=800&q=80",
      alt: "Styling station with neutral color palette",
      category: "interior",
      title: "Personal Station"
    },
    {
      id: 7,
      src: "https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?auto=format&fit=crop&w=800&q=80",
      alt: "Bespoke color bottles lined up on a shelf",
      category: "products",
      title: "Bespoke Tones"
    },
    {
      id: 8,
      src: "https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&w=800&q=80",
      alt: "Clean modern bob haircut",
      category: "looks",
      title: "Structured Bob"
    },
    {
      id: 9,
      src: "https://images.unsplash.com/photo-1527799820374-dcf8d9d4a3ef?auto=format&fit=crop&w=800&q=80",
      alt: "Stylist performing hand-painted highlights",
      category: "styling",
      title: "Hand-Painted Colour"
    },
    {
      id: 10,
      src: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=800&q=80",
      alt: "Finished warm blonde styling",
      category: "looks",
      title: "Soft Dimension"
    }
  ]

  const filters = [
    { label: 'Show All', value: 'all' },
    { label: 'Salon Space', value: 'interior' },
    { label: 'Bespoke Styling', value: 'styling' },
    { label: 'Finished Looks', value: 'looks' },
    { label: 'Organic Products', value: 'products' }
  ]

  const filteredImages = activeFilter === 'all' 
    ? galleryImages 
    : galleryImages.filter(img => img.category === activeFilter)

  return (
    <>
      <Helmet>
        <title>Portfolio Gallery | Studio Bloom | Brixton, London</title>
        <meta name="description" content="View our portfolio gallery showcasing beautiful hairstyles, bespoke color transformations, organic haircare products, and our minimalist salon interior in Brixton." />
      </Helmet>

      {/* Header Banner */}
      <section className="bg-salon-stone/20 py-16 md:py-24 border-b border-salon-stone/40">
        <div className="max-w-4xl mx-auto px-6 text-center space-y-4">
          <span className="text-xs uppercase tracking-widest text-salon-olive font-medium">Visual Diary</span>
          <h1 className="text-4xl md:text-5xl font-light font-serif">Salon Gallery</h1>
          <div className="w-12 h-[1px] bg-salon-stone mx-auto my-4"></div>
          <p className="text-xs md:text-sm font-light text-salon-charcoal/70 tracking-wide max-w-xl mx-auto leading-relaxed">
            A window into our quiet sanctuary. Browse snapshots of our welcoming salon space, close-up styling techniques, client transformations, and premium organic formulas.
          </p>
        </div>
      </section>

      {/* Filter Tabs */}
      <section className="bg-salon-cream pt-12">
        <div className="max-w-7xl mx-auto px-6 flex flex-wrap justify-center gap-4 sm:gap-8">
          {filters.map((filter) => (
            <button
              key={filter.value}
              onClick={() => setActiveFilter(filter.value)}
              className={`text-xs uppercase tracking-widest font-medium py-2 transition-all duration-300 relative ${
                activeFilter === filter.value 
                  ? 'text-salon-charcoal font-semibold border-b border-salon-charcoal' 
                  : 'text-salon-charcoal/50 hover:text-salon-charcoal'
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>
      </section>

      {/* Editorial Grid Section */}
      <section className="bg-salon-cream py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          {/* Staggered/Masonry-like layout using tailwind columns or flex/grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredImages.map((image) => (
              <div 
                key={image.id} 
                className="group relative overflow-hidden bg-salon-stone/20 aspect-[4/5] border border-salon-stone/40 select-none animate-fade-in"
              >
                {/* Image */}
                <img
                  src={image.src}
                  alt={image.alt}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 filter grayscale contrast-[95%] group-hover:grayscale-0"
                />

                {/* Elegant Overlay */}
                <div className="absolute inset-0 bg-salon-charcoal/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-6">
                  <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 ease-out text-left space-y-1">
                    <span className="text-[9px] uppercase tracking-mega text-salon-stone font-medium">
                      {image.category}
                    </span>
                    <h3 className="font-serif text-base text-salon-cream font-light">
                      {image.title}
                    </h3>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredImages.length === 0 && (
            <div className="text-center py-20 text-salon-charcoal/50 text-sm">
              No images found in this category.
            </div>
          )}
        </div>
      </section>
    </>
  )
}
