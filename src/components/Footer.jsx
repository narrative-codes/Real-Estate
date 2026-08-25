import { FaInstagram, FaFacebookF } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-charcoal text-white pt-20 pb-10 px-6 md:px-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
        
        {/* Brand */}
        <div className="flex flex-col items-start">
          <h2 className="text-3xl font-serif tracking-widest uppercase mb-6">Aura</h2>
          <p className="text-white/60 font-light max-w-sm text-sm leading-relaxed">
            Curating the finest luxury estates for an elite clientele. We don't just sell properties; we deliver an exceptional lifestyle.
          </p>
        </div>

        {/* Contact Info */}
        <div className="flex flex-col items-start md:items-center">
          <div>
            <h3 className="text-sm font-medium tracking-widest uppercase text-gold mb-6">Contact</h3>
            <ul className="space-y-4 text-sm text-white/70 font-light">
              <li>123 Luxury Lane, Beverly Hills, CA 90210</li>
              <li>+1 (555) 123-4567</li>
              <li>contact@auraproperties.com</li>
            </ul>
          </div>
        </div>

        {/* Socials */}
        <div className="flex flex-col items-start md:items-end">
          <div>
            <h3 className="text-sm font-medium tracking-widest uppercase text-gold mb-6">Follow Us</h3>
            <div className="flex gap-6">
              <a href="#" className="text-white/70 hover:text-white transition-colors duration-300">
                <FaInstagram className="w-5 h-5" />
              </a>
              <a href="#" className="text-white/70 hover:text-white transition-colors duration-300">
                <FaFacebookF className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

      </div>

      <div className="max-w-7xl mx-auto border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-white/40 font-light tracking-wide">
        <p>&copy; {new Date().getFullYear()} Aura Properties. All rights reserved.</p>
        <div className="flex gap-6 mt-4 md:mt-0">
          <a href="#" className="hover:text-white transition-colors duration-300">Privacy Policy</a>
          <a href="#" className="hover:text-white transition-colors duration-300">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
