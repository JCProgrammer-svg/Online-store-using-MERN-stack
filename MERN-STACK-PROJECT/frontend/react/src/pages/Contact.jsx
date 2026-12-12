import { Link } from "react-router-dom";
import Footer from "../components/Footer";
import Header from "../components/Header";

function Contact() {
  return (
    <div className="min-h-screen bg-[#F8F6F1]">

      <Header />

      {/* Page Header */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-8 text-center">

          <h1 className="text-4xl md:text-5xl font-['PlayDisplay'] text-[#222222]">
            Contact Us
          </h1>

          <p className="mt-4 text-[#6B6B6B]">
            We'd love to hear from you. Get in touch with the LUSTRA team.
          </p>

        </div>
      </section>


      {/* Contact Section */}
      <section className="max-w-7xl mx-auto px-8 py-16">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">

          {/* Contact Information */}
          <div className="bg-[#29443B] rounded-2xl p-8 md:p-10 text-white">

            <h2 className="text-3xl font-['PlayDisplay']">
              Let's Talk
            </h2>

            <p className="mt-4 text-gray-200 leading-7 max-w-md">
              Have a question about our products, orders, delivery, or
              anything else? Our team is here to help.
            </p>


            {/* Contact Details */}
            <div className="mt-10 space-y-7">

              {/* Location */}
              <div className="flex gap-4">

                <div className="w-11 h-11 rounded-full bg-white/10 flex items-center justify-center">
                  <i className="fa-solid fa-location-dot"></i>
                </div>

                <div>
                  <h3 className="font-medium">
                    Address
                  </h3>

                  <p className="text-sm text-gray-300 mt-1">
                    Karachi, Pakistan
                  </p>
                </div>

              </div>


              {/* Email */}
              <div className="flex gap-4">

                <div className="w-11 h-11 rounded-full bg-white/10 flex items-center justify-center">
                  <i className="fa-solid fa-envelope"></i>
                </div>

                <div>
                  <h3 className="font-medium">
                    Email
                  </h3>

                  <p className="text-sm text-gray-300 mt-1">
                    support@lustra.com
                  </p>
                </div>

              </div>


              {/* Phone */}
              <div className="flex gap-4">

                <div className="w-11 h-11 rounded-full bg-white/10 flex items-center justify-center">
                  <i className="fa-solid fa-phone"></i>
                </div>

                <div>
                  <h3 className="font-medium">
                    Phone
                  </h3>

                  <p className="text-sm text-gray-300 mt-1">
                    +92 300 1234567
                  </p>
                </div>

              </div>

            </div>


            {/* Social Icons */}
            <div className="mt-10 pt-8 border-t border-white/20">

              <p className="text-sm text-gray-300 mb-4">
                Follow us
              </p>

              <div className="flex gap-4">

                <button className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 transition">
                  <i className="fa-brands fa-facebook-f"></i>
                </button>

                <button className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 transition">
                  <i className="fa-brands fa-instagram"></i>
                </button>

                <button className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 transition">
                  <i className="fa-brands fa-twitter"></i>
                </button>

              </div>

            </div>

          </div>


          {/* Contact Form */}
          <div className="bg-white rounded-2xl border border-[#E5E0D8] p-8 md:p-10">

            <h2 className="text-2xl font-semibold text-[#222222]">
              Send Us a Message
            </h2>

            <p className="mt-2 text-sm text-[#6B6B6B]">
              Fill out the form and we'll get back to you as soon as possible.
            </p>


            <form className="mt-7 space-y-5">

              {/* Name */}
              <div>

                <label
                  htmlFor="name"
                  className="block text-sm font-medium text-[#222222] mb-2"
                >
                  Your Name
                </label>

                <input
                  id="name"
                  type="text"
                  placeholder="Enter your name"
                  className="w-full px-4 py-3 border border-[#E5E0D8] rounded-lg outline-none focus:border-[#29443B] focus:ring-1 focus:ring-[#29443B] transition"
                />

              </div>


              {/* Email */}
              <div>

                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-[#222222] mb-2"
                >
                  Email Address
                </label>

                <input
                  id="email"
                  type="email"
                  placeholder="Enter your email"
                  className="w-full px-4 py-3 border border-[#E5E0D8] rounded-lg outline-none focus:border-[#29443B] focus:ring-1 focus:ring-[#29443B] transition"
                />

              </div>


              {/* Subject */}
              <div>

                <label
                  htmlFor="subject"
                  className="block text-sm font-medium text-[#222222] mb-2"
                >
                  Subject
                </label>

                <input
                  id="subject"
                  type="text"
                  placeholder="What is your message about?"
                  className="w-full px-4 py-3 border border-[#E5E0D8] rounded-lg outline-none focus:border-[#29443B] focus:ring-1 focus:ring-[#29443B] transition"
                />

              </div>


              {/* Message */}
              <div>

                <label
                  htmlFor="message"
                  className="block text-sm font-medium text-[#222222] mb-2"
                >
                  Message
                </label>

                <textarea
                  id="message"
                  rows="5"
                  placeholder="Write your message..."
                  className="w-full px-4 py-3 border border-[#E5E0D8] rounded-lg outline-none focus:border-[#29443B] focus:ring-1 focus:ring-[#29443B] transition resize-none"
                ></textarea>

              </div>


              {/* Submit */}
              <button
                type="submit"
                className="w-full py-3 bg-[#29443B] text-white rounded-lg font-medium hover:bg-[#1F352E] transition"
              >
                Send Message
              </button>

            </form>

          </div>

        </div>

      </section>


      {/* Bottom CTA */}
      <section className="bg-white py-16">

        <div className="max-w-4xl mx-auto px-8 text-center">

          <h2 className="text-3xl font-['PlayDisplay'] text-[#222222]">
            Ready to Find Your Style?
          </h2>

          <p className="mt-3 text-[#6B6B6B]">
            Explore our latest collection and discover something you'll love.
          </p>

          <Link
            to="/shop"
            className="inline-block mt-7 px-7 py-3 bg-[#29443B] text-white rounded-lg hover:bg-[#1F352E] transition"
          >
            Shop Now
          </Link>

        </div>

      </section>

      <Footer />
    </div>
  );
}

export default Contact;