import { FaInstagram, FaLinkedin } from "react-icons/fa";

function Footer() {
  return (
    <footer id="c" className="mt-24 bg-gradient-to-r from-black via-gray-900 to-black text-white px-6 py-12">
      
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start gap-12">

        {/* Brand Section */}
        <div className="max-w-sm">
          <h2 className="text-3xl font-bold text-cyan-500">HackFest 2026</h2>
          <p className="text-gray-400 mt-3">
            Where innovation meets code.  
            Join us to build, learn, and grow together.
          </p>
        </div>

        {/* Contact Section */}
        <div className="flex flex-col gap-3">
          <h3 className="text-xl font-semibold text-purple-400">
            Contact Us
          </h3>

          <p className="text-gray-300">
            📞 +91-8744013901
          </p>

          <p className="text-gray-300">
            📞 +91-8744013344
          </p>

          <p className="text-gray-300">
            📧 lucknow@icssindia.org
          </p>

          <p className="text-gray-300">
            📧 info@icssindia.org
          </p>
        </div>

        {/* Social Section */}
        <div>
          <h3 className="text-xl font-semibold mb-4 text-purple-400">
            Follow Us
          </h3>

          <div className="flex gap-6">
            <a
              href="https://www.instagram.com/india_icss/"
              target="_blank"
              rel="noreferrer"
              className="text-gray-300 text-3xl hover:text-pink-500 transition duration-300"
            >
              <FaInstagram />
            </a>

            <a
              href="https://www.linkedin.com/school/icssindia/"
              target="_blank"
              rel="noreferrer"
              className="text-gray-300 text-3xl hover:text-blue-500 transition duration-300"
            >
              <FaLinkedin />
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-700 mt-10 pt-6 text-center text-gray-400 text-sm">
        © 2026 HackFest. All rights reserved.
      </div>

    </footer>
  );
}

export default Footer;
