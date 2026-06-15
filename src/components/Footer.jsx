import { Link } from 'react-router-dom'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-salon-cream border-t border-salon-stone/50 py-16 md:py-24 text-salon-charcoal/80 font-sans text-xs tracking-wide">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 mb-16">
          
          {/* Address Info */}
          <div className="space-y-4">
            <h4 className="font-serif text-sm tracking-widest uppercase text-salon-charcoal">Studio Bloom</h4>
            <div className="space-y-2 leading-relaxed">
              <p>18 Acre Lane</p>
              <p>Brixton, London SW2 5SG</p>
              <p className="pt-2">
                <a 
                  href="tel:+442071234567" 
                  className="hover:text-salon-olive transition-colors duration-300"
                >
                  +44 (0)20 7123 4567
                </a>
              </p>
              <p>
                <a 
                  href="mailto:hello@studiobloom.co.uk" 
                  className="hover:text-salon-olive transition-colors duration-300"
                >
                  hello@studiobloom.co.uk
                </a>
              </p>
            </div>
          </div>

          {/* Opening Hours */}
          <div className="space-y-4">
            <h4 className="font-serif text-sm tracking-widest uppercase text-salon-charcoal">Hours</h4>
            <div className="space-y-2 leading-relaxed">
              <p>Tuesday — Saturday</p>
              <p className="text-salon-charcoal/60">9:00am — 6:00pm</p>
              <p className="pt-2">Sunday — Monday</p>
              <p className="text-salon-charcoal/60">Closed</p>
            </div>
          </div>

          {/* Quick Links & Social */}
          <div className="space-y-4 md:items-end">
            <h4 className="font-serif text-sm tracking-widest uppercase text-salon-charcoal">Connect</h4>
            <div className="flex flex-col space-y-3">
              <a 
                href="https://instagram.com" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="flex items-center space-x-2 hover:text-salon-olive transition-colors duration-300 w-fit"
              >
                <svg 
                  xmlns="http://www.w3.org/2000/svg" 
                  width="16" 
                  height="16" 
                  viewBox="0 0 24 24" 
                  fill="none" 
                  stroke="currentColor" 
                  strokeWidth="1.5" 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  className="shrink-0"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
                </svg>
                <span>@studiobloom_brixton</span>
              </a>
              <Link to="/book" className="hover:text-salon-olive transition-colors duration-300 w-fit pt-2">
                Book an Appointment &rarr;
              </Link>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="salon-line mb-8"></div>
        <div className="flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0 text-salon-charcoal/50 text-[10px] uppercase tracking-widest">
          <p>&copy; {currentYear} Studio Bloom. All rights reserved.</p>
          <div className="flex space-x-6">
            <span className="hover:text-salon-charcoal transition-colors duration-300 cursor-pointer">Privacy Policy</span>
            <span className="hover:text-salon-charcoal transition-colors duration-300 cursor-pointer">Terms & Conditions</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
