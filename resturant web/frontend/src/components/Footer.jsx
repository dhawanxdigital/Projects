import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="relative bg-brand-dark text-white overflow-hidden">

      {/* Top CTA */}

      <div className="border-b border-white/10">

        <div className="max-w-7xl mx-auto px-4 md:px-8 py-16 md:py-20">

          <div className="flex flex-col lg:flex-row items-center justify-between gap-10">

            <div>

              <span className="text-brand-orange uppercase tracking-[4px] text-xs font-semibold block mb-4">
                Limited Time Offer
              </span>

              <h2 className="font-serif text-4xl md:text-5xl font-bold leading-tight mb-4">

                Get 20% Off
                <br />

                Your First Order

              </h2>

              <p className="text-white/60 max-w-xl leading-relaxed">
                Use code
                <span className="text-brand-orange font-semibold">
                  {' '}SAVORIA20{' '}
                </span>
                at checkout and enjoy premium dining at home.
              </p>

            </div>

            <Link
              to="/menu"
              className="bg-brand-orange text-white px-8 py-4 rounded-full font-semibold hover:bg-orange-600 transition-all whitespace-nowrap"
            >
              Order Now
            </Link>

          </div>

        </div>

      </div>

      {/* Footer Main */}

      <div className="max-w-7xl mx-auto px-4 md:px-8 py-20">

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">

          {/* Brand */}

          <div>

            <div className="flex items-center gap-3 mb-5">

              <div className="w-10 h-10 rounded-full bg-brand-orange flex items-center justify-center">

                <i className="ri-restaurant-2-line text-white text-lg"></i>

              </div>

              <h2 className="font-serif text-3xl font-bold">
                Savoria
              </h2>

            </div>

            <p className="text-white/60 leading-relaxed text-sm mb-6">
              Fine dining crafted with passion.
              Every dish tells a story of quality,
              tradition and innovation.
            </p>

            <button className="border border-brand-orange text-brand-orange px-6 py-3 rounded-full text-sm font-medium hover:bg-brand-orange hover:text-white transition-all">
              Get in Touch
            </button>

          </div>

          {/* Navigation */}

          <div>

            <h3 className="text-white font-semibold uppercase tracking-widest text-sm mb-6">
              Navigation
            </h3>

            <ul className="space-y-4 text-white/60 text-sm">

              <li>
                <Link
                  to="/"
                  className="hover:text-brand-orange transition-all"
                >
                  Home
                </Link>
              </li>

              <li>
                <Link
                  to="/menu"
                  className="hover:text-brand-orange transition-all"
                >
                  Menu
                </Link>
              </li>

              <li>
                <Link
                  to="/about"
                  className="hover:text-brand-orange transition-all"
                >
                  About
                </Link>
              </li>

              <li>
                <Link
                  to="/contact"
                  className="hover:text-brand-orange transition-all"
                >
                  Contact
                </Link>
              </li>

            </ul>

          </div>

          {/* Social */}

          <div>

            <h3 className="text-white font-semibold uppercase tracking-widest text-sm mb-6">
              Follow Us
            </h3>

            <ul className="space-y-4 text-white/60 text-sm">

              <li className="flex items-center gap-3 hover:text-brand-orange transition-all cursor-pointer">

                <i className="ri-instagram-line"></i>

                Instagram

              </li>

              <li className="flex items-center gap-3 hover:text-brand-orange transition-all cursor-pointer">

                <i className="ri-youtube-line"></i>

                YouTube

              </li>

              <li className="flex items-center gap-3 hover:text-brand-orange transition-all cursor-pointer">

                <i className="ri-facebook-circle-line"></i>

                Facebook

              </li>

              <li className="flex items-center gap-3 hover:text-brand-orange transition-all cursor-pointer">

                <i className="ri-twitter-x-line"></i>

                Twitter / X

              </li>

            </ul>

          </div>

          {/* Hours */}

          <div>

            <h3 className="text-white font-semibold uppercase tracking-widest text-sm mb-6">
              Hours
            </h3>

            <ul className="space-y-4 text-white/60 text-sm">

              <li className="flex justify-between gap-5">
                <span>Mon - Fri</span>
                <span>11am - 11pm</span>
              </li>

              <li className="flex justify-between gap-5">
                <span>Saturday</span>
                <span>10am - 12am</span>
              </li>

              <li className="flex justify-between gap-5">
                <span>Sunday</span>
                <span>10am - 10pm</span>
              </li>

            </ul>

            <div className="mt-8 pt-6 border-t border-white/10 text-white/50 text-sm space-y-3">

              <p className="flex items-start gap-3">

                <i className="ri-map-pin-line mt-0.5"></i>

                42 Gourmet Lane,
                New York, NY 10001

              </p>

              <p className="flex items-center gap-3">

                <i className="ri-phone-line"></i>

                +1 (212) 555-0192

              </p>

            </div>

          </div>

        </div>

        {/* Bottom */}

        <div className="mt-20 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-5 text-white/40 text-sm">

          <p>
            © 2026 Savoria. All rights reserved.
          </p>

          <p>
            Crafted with
            <span className="text-brand-orange">
              {' '}♥{' '}
            </span>
            for food lovers
          </p>

        </div>

      </div>

      {/* Background Text */}

      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 pointer-events-none select-none overflow-hidden">

        <h1 className="font-serif text-[120px] md:text-[220px] font-bold text-white/[0.02] leading-none whitespace-nowrap">

          SAVORIA

        </h1>

      </div>

    </footer>
  );
}