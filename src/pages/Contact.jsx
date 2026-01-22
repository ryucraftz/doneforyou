// src/pages/Contact.jsx
import { Mail, Phone, Instagram, Youtube, Send, MapPin, Clock } from "lucide-react";

export default function Contact() {
  return (
    <div className="min-h-screen bg-white text-gray-600 flex items-center justify-center px-4 py-12">
      <div className="max-w-4xl w-full">
        {/* Heading */}
        <h1 className="text-3xl md:text-4xl font-extrabold text-center text-black mb-2">
          Contact Us
        </h1>
        <p className="text-gray-600 text-center mb-8 text-sm md:text-base">
          We’re here to help! Reach out to us through the following:
        </p>

        {/* Cards Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Email Card */}
          <div className="bg-gray-50 rounded-xl border border-gray-200 shadow-md p-6 flex flex-col items-center text-center transition-all duration-300 hover:shadow-lg">
            <Mail size={48} className="text-gray-700 mb-3" />
            <h3 className="text-base font-semibold text-black mb-1">Email</h3>
            <a
              href="mailto:scale100million@gmail.com"
              className="bg-gray-200 text-black px-3 py-1.5 rounded-lg text-xs hover:bg-gray-300 transition"
            >
              scale100million@gmail.com
            </a>
          </div>

          {/* Phone Card */}
          <div className="bg-gray-50 rounded-xl border border-gray-200 shadow-md p-6 flex flex-col items-center text-center transition-all duration-300 hover:shadow-lg">
            <Phone size={48} className="text-gray-700 mb-3" />
            <h3 className="text-base font-semibold text-black mb-1">Phone</h3>
            <div className="flex flex-col gap-2">
              <a
                href="tel:+919325847844"
                className="bg-gray-200 text-black px-3 py-1.5 rounded-lg text-xs hover:bg-gray-300 transition"
              >
                +91 9325847844
              </a>
              <a
                href="tel:+918806400205"
                className="bg-gray-200 text-black px-3 py-1.5 rounded-lg text-xs hover:bg-gray-300 transition"
              >
                +91 8806400205
              </a>
            </div>
          </div>

          {/* Social Media Card */}
          <div className="bg-gray-50 rounded-xl border border-gray-200 shadow-md p-6 flex flex-col items-center text-center transition-all duration-300 hover:shadow-lg">
            <div className="flex gap-2 mb-3">
              <Instagram size={24} className="text-gray-700" />
              <Youtube size={24} className="text-gray-700" />
              <Send size={24} className="text-gray-700" />
            </div>

            <h3 className="text-base font-semibold text-black mb-1">Social Media</h3>
            <div className="flex flex-col gap-2 w-full">
              <a
                href="https://www.instagram.com/scale100million/"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gray-200 text-black px-3 py-1.5 rounded-lg text-xs hover:bg-gray-300 transition w-full"
              >
                Instagram
              </a>
              <a
                href="https://www.youtube.com/@scale100million-yt"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gray-200 text-black px-3 py-1.5 rounded-lg text-xs hover:bg-gray-300 transition w-full"
              >
                Youtube
              </a>
              <a
                href="https://t.me/+SSG0wArwUcQyYTc1"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gray-200 text-black px-3 py-1.5 rounded-lg text-xs hover:bg-gray-300 transition w-full"
              >
                Telegram
              </a>
            </div>
          </div>

          {/* Address Card */}
          <div className="bg-gray-50 rounded-xl border border-gray-200 shadow-md p-6 flex flex-col items-center text-center transition-all duration-300 hover:shadow-lg">
            <MapPin size={48} className="text-gray-700 mb-3" />
            <h3 className="text-base font-semibold text-black mb-1">Business Address</h3>
            <p className="text-sm text-gray-700">
              NIRMAN AJINKYATARA, VADGAON BUDRUK 411041, Vadgaon Budruk, MH, 411041
            </p>
          </div>

          {/* Working Hours Card */}
          <div className="bg-gray-50 rounded-xl border border-gray-200 shadow-md p-6 flex flex-col items-center text-center transition-all duration-300 hover:shadow-lg">
            <Clock size={48} className="text-gray-700 mb-3" />
            <h3 className="text-base font-semibold text-black mb-1">
              Working Hours
            </h3>
            <p className="text-gray-600 text-sm">Monday – Sunday</p>
            <p className="bg-gray-200 text-black px-3 py-1.5 rounded-lg text-xs mt-1">
              10:00 AM – 10:00 PM
            </p>
          </div>

          {/* Billing Name Card */}
          <div className="bg-gray-50 rounded-xl border border-gray-200 shadow-md p-6 flex flex-col items-center text-center transition-all duration-300 hover:shadow-lg">
            <div className="w-12 h-12 flex items-center justify-center bg-gray-200 rounded-full mb-3">
              <span className="text-xl font-bold text-gray-700">$</span>
            </div>
            <h3 className="text-base font-semibold text-black mb-1">
              Billing Name
            </h3>
            <p className="text-gray-700 text-sm font-medium">
              Abhay Mukund Lagad
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}