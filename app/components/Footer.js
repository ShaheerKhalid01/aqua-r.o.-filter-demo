// app/components/Footer.js
'use client';

import React from 'react';
import { 
  Send, 
  Smartphone, 
  Mail, 
  Facebook, 
  Twitter, 
  Youtube 
} from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#0e2264] text-white pt-8 md:pt-16 font-sans relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pb-8 md:pb-16">
          
          {/* Brand and Contact Column */}
          <div className="col-span-1 sm:col-span-2 lg:col-span-1">
            <div className="mb-6 md:mb-8 group">
              <div className="flex flex-col items-start sm:items-center lg:items-start">
                <div className="flex items-center gap-2">
                  <div className="relative">
                    <div className="w-8 h-10 border-2 border-white rounded-full flex items-center justify-center overflow-hidden">
                      <div className="w-4 h-4 bg-white rounded-full mt-2 animate-pulse"></div>
                    </div>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-3xl sm:text-4xl font-black tracking-tighter leading-none">AQUA R.O Filter<sup>®</sup></span>
                    <span className="text-[10px] font-bold tracking-[0.2em] uppercase bg-white text-[#0e2264] px-1 py-0.5 mt-1 text-center">Official Store</span>
                  </div>
                </div>
                <svg className="w-32 h-6 -mt-1 hidden sm:block" viewBox="0 0 120 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M0 10C30 10 30 15 60 15C90 15 90 10 120 10V20H0V10Z" fill="white" opacity="0.8"/>
                  <path d="M0 5C30 5 30 10 60 10C90 10 90 5 120 5V20H0V5Z" fill="white" opacity="0.4"/>
                </svg>
              </div>
            </div>

            <ul className="space-y-3 sm:space-y-4 text-sm sm:text-[15px] font-medium">
              <li className="flex items-center gap-2 sm:gap-3">
                <Send className="h-4 w-4 sm:h-5 sm:w-5 text-blue-400 rotate-[-20deg] flex-shrink-0" />
                <span>Fast Delivery Across Pakistan</span>
              </li>
              <li className="flex items-center gap-2 sm:gap-3">
                <Smartphone className="h-4 w-4 sm:h-5 sm:w-5 text-blue-400 flex-shrink-0" />
                <span>Phone: 0329-4879-030</span>
              </li>
              <li className="flex items-center gap-2 sm:gap-3">
                <Mail className="h-4 w-4 sm:h-5 sm:w-5 text-blue-400 flex-shrink-0" />
                <span className="break-all">Email: aquarofilterpk@gmail.com</span>
              </li>
            </ul>
          </div>

          {/* Quick Links Column */}
          <div className="mt-6 sm:mt-0">
            <h4 className="text-lg sm:text-xl font-bold mb-4 sm:mb-6 border-b border-white/10 pb-2 inline-block">Quick Links</h4>
            <ul className="space-y-2 sm:space-y-3 text-sm sm:text-[16px]">
              {['Home', 'About Us', 'Shop All Products', 'Contact Us'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-gray-300 hover:text-blue-400 transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support Column */}
          <div className="mt-6 sm:mt-0">
            <h4 className="text-lg sm:text-xl font-bold mb-4 sm:mb-6 border-b border-white/10 pb-2 inline-block">Support</h4>
            <ul className="space-y-2 sm:space-y-3 text-sm sm:text-[16px]">
              {['Shipping Policy', 'Privacy Policy', 'Terms & Services', 'Refund Policy'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-gray-300 hover:text-blue-400 transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Media Column */}
          <div className="mt-6 sm:mt-0">
            <h4 className="text-lg sm:text-xl font-bold mb-4 sm:mb-6 border-b border-white/10 pb-2 inline-block">Social Media</h4>
            <div className="flex gap-3">
              {[
                { icon: <Facebook className="h-5 w-5 sm:h-6 sm:w-6 fill-white text-transparent" />, 
                  bg: 'bg-[#3b5998]', 
                  url: 'https://facebook.com' 
                },
                { icon: <Twitter className="h-5 w-5 sm:h-6 sm:w-6 fill-white text-transparent" />, 
                  bg: 'bg-[#00acee]', 
                  url: 'https://twitter.com' 
                },
                { icon: <Youtube className="h-5 w-5 sm:h-6 sm:w-6 fill-white text-transparent" />, 
                  bg: 'bg-[#ff0000]', 
                  url: 'https://youtube.com' 
                }
              ].map((social, index) => (
                <a 
                  key={index}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${social.bg} w-9 h-9 sm:w-11 sm:h-11 flex items-center justify-center rounded-lg hover:scale-110 transition-all shadow-lg`}
                  aria-label={social.url.split('//')[1]}
                >
                  {social.icon}
                </a>
              ))}
            </div>
            <p className="mt-4 sm:mt-6 text-xs sm:text-sm text-white/60 italic font-medium max-w-xs">
              Follow us for latest water quality updates and healthy living tips.
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <div className="border-t border-white/10 bg-[#0c1d53] py-4 sm:py-6">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-xs sm:text-sm opacity-80 font-medium text-center md:text-left">
              &copy; {new Date().getFullYear()} Aqua Filter Official Store. All rights reserved.
            </p>
            <div className="flex items-center gap-2 sm:gap-3 flex-wrap justify-center opacity-70 hover:opacity-100 transition-opacity">
              {[
                'https://upload.wikimedia.org/wikipedia/commons/d/d6/Visa_2021.svg',
                'https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg',
                'https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg',
                'https://upload.wikimedia.org/wikipedia/commons/3/30/American_Express_logo.svg',
                'https://upload.wikimedia.org/wikipedia/commons/b/b7/Maestro_logo.png'
              ].map((logo, index) => (
                <img 
                  key={index}
                  src={logo} 
                  alt="Payment Method" 
                  className="h-3 sm:h-4 bg-white px-1.5 sm:px-2 py-0.5 sm:py-1 rounded" 
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Floating WhatsApp Button */}
      <a 
        href="https://wa.me/923294879030" 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-6 right-4 sm:right-6 z-[999] bg-[#25D366] text-white p-3 sm:p-4 rounded-full shadow-[0_10px_40px_rgba(37,211,102,0.4)] hover:scale-110 active:scale-95 transition-all flex items-center justify-center group"
        aria-label="Contact us on WhatsApp"
      >
        <svg viewBox="0 0 24 24" className="w-6 h-6 sm:w-8 sm:h-8 fill-white">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
        </svg>
        <span className="absolute -top-1 -right-1 flex h-3 w-3 sm:h-4 sm:w-4">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3 w-3 sm:h-4 sm:w-4 bg-green-500"></span>
        </span>
      </a>
    </footer>
  );
}