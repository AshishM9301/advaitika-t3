type Props = object

const Footer = (_props: Props) => {
  return (
    <footer className="bg-gray-900 text-gray-300" data-testid="main-footer">
      {/* Newsletter Section */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h3
              className="text-2xl font-bold text-white mb-2"
              data-testid="newsletter-title"
            >
              Stay Updated
            </h3>
            <p className="text-blue-100 mb-6">
              Subscribe to our newsletter for the latest updates and insights
            </p>
            <form
              className="max-w-md mx-auto flex gap-2"
              data-testid="newsletter-form"
            >
              <input
                placeholder="Enter your email"
                required
                className="flex-1 px-4 py-3 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-300 bg-white"
                data-testid="newsletter-email-input"
                type="email"
                value=""
              />
              <button
                type="submit"
                className="px-6 py-3 bg-white text-blue-600 rounded-lg font-medium hover:bg-blue-50 transition-colors disabled:opacity-50"
                data-testid="newsletter-submit-button"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <div className="bg-gradient-to-br from-blue-600 to-blue-800 text-white font-bold text-xl px-3 py-2 rounded-lg inline-block mb-4">
              ADVAITIKA
            </div>
            <p className="text-sm text-gray-400 mb-4">
              Delivering robust network solutions and cutting-edge wireless
              communication systems for mission-critical industries.
            </p>
            <div className="flex space-x-3">
              <a
                href="#"
                className="text-gray-400 hover:text-blue-500 transition-colors"
                aria-label="LinkedIn"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="lucide lucide-linkedin h-5 w-5"
                  aria-hidden="true"
                >
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                  <rect width="4" height="12" x="2" y="9"></rect>
                  <circle cx="4" cy="4" r="2"></circle>
                </svg>
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-blue-500 transition-colors"
                aria-label="Twitter"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="lucide lucide-twitter h-5 w-5"
                  aria-hidden="true"
                >
                  <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path>
                </svg>
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-blue-500 transition-colors"
                aria-label="Facebook"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="lucide lucide-facebook h-5 w-5"
                  aria-hidden="true"
                >
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  className="hover:text-blue-500 transition-colors"
                  data-testid="footer-about"
                  href="/about"
                  data-discover="true"
                >
                  About Us
                </a>
              </li>
              <li>
                <a
                  className="hover:text-blue-500 transition-colors"
                  data-testid="footer-business-model"
                  href="/business-model"
                  data-discover="true"
                >
                  Business Model
                </a>
              </li>
              <li>
                <a
                  className="hover:text-blue-500 transition-colors"
                  data-testid="footer-clients"
                  href="/clients"
                  data-discover="true"
                >
                  Clients
                </a>
              </li>
              <li>
                <a
                  className="hover:text-blue-500 transition-colors"
                  data-testid="footer-projects"
                  href="/projects"
                  data-discover="true"
                >
                  Projects
                </a>
              </li>
              <li>
                <a
                  className="hover:text-blue-500 transition-colors"
                  data-testid="footer-news"
                  href="/news"
                  data-discover="true"
                >
                  News &amp; Updates
                </a>
              </li>
            </ul>
          </div>

          {/* Solutions */}
          <div>
            <h4 className="text-white font-semibold mb-4">Solutions</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  className="hover:text-blue-500 transition-colors"
                  href="/solutions/mining-mineral"
                  data-discover="true"
                >
                  Mining &amp; Mineral
                </a>
              </li>
              <li>
                <a
                  className="hover:text-blue-500 transition-colors"
                  href="/solutions/oil-gas"
                  data-discover="true"
                >
                  Oil &amp; Gas
                </a>
              </li>
              <li>
                <a
                  className="hover:text-blue-500 transition-colors"
                  href="/solutions/steels-metals"
                  data-discover="true"
                >
                  Steels &amp; Metals
                </a>
              </li>
              <li>
                <a
                  className="hover:text-blue-500 transition-colors"
                  href="/solutions/power-utilities"
                  data-discover="true"
                >
                  Power Utilities
                </a>
              </li>
              <li>
                <a
                  className="hover:text-blue-500 transition-colors"
                  href="/products"
                  data-discover="true"
                >
                  View All Solutions
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Us */}
          <div>
            <h4 className="text-white font-semibold mb-4">Contact Us</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start space-x-3">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="lucide lucide-map-pin h-5 w-5 text-blue-500 flex-shrink-0 mt-0.5"
                  aria-hidden="true"
                >
                  <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"></path>
                  <circle cx="12" cy="10" r="3"></circle>
                </svg>
                <span>Corporate Office, New Delhi, India</span>
              </li>
              <li className="flex items-center space-x-3">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="lucide lucide-phone h-5 w-5 text-blue-500 flex-shrink-0"
                  aria-hidden="true"
                >
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                </svg>
                <span>+91 123 456 7890</span>
              </li>
              <li className="flex items-center space-x-3">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="lucide lucide-mail h-5 w-5 text-blue-500 flex-shrink-0"
                  aria-hidden="true"
                >
                  <path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"></path>
                  <rect x="2" y="4" width="20" height="16" rx="2"></rect>
                </svg>
                <a
                  href="mailto:info@advaitika.com"
                  className="hover:text-blue-500 transition-colors"
                >
                  info@advaitika.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center text-sm">
          <p className="text-gray-400">
            © 2025 Advaitika Technologies. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a
              className="text-gray-400 hover:text-blue-500 transition-colors"
              href="/privacy-policy"
              data-discover="true"
            >
              Privacy Policy
            </a>
            <a
              className="text-gray-400 hover:text-blue-500 transition-colors"
              href="/cookie-policy"
              data-discover="true"
            >
              Cookie Policy
            </a>
            <a
              className="text-gray-400 hover:text-blue-500 transition-colors"
              href="/terms"
              data-discover="true"
            >
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
