'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white">
      {/* ===== Navigation ===== */}
      <nav className="fixed top-0 w-full bg-white shadow-md z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <span className="text-3xl">🏨</span>
            <div className="hidden sm:block">
              <h1 className="text-xl font-bold text-gray-800">Deniz</h1>
              <p className="text-xs text-gray-600">Airport Hotel</p>
            </div>
          </div>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center space-x-8">
            <Link href="#home" className="text-gray-700 hover:text-blue-600 font-semibold">Home</Link>
            <Link href="#rooms" className="text-gray-700 hover:text-blue-600 font-semibold">Rooms</Link>
            <Link href="/en/booking" className="text-gray-700 hover:text-blue-600 font-semibold">Booking</Link>
            <Link href="/en/contact" className="text-gray-700 hover:text-blue-600 font-semibold">Contact</Link>
            <button className="px-4 py-2 rounded font-bold bg-blue-600 text-white">EN</button>
            <button className="px-4 py-2 rounded font-bold bg-gray-200 text-gray-800">TR</button>
          </div>

          {/* Mobile Menu Button */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-gray-700 text-2xl"
          >
            ☰
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-t p-4 space-y-4">
            <Link href="#home" className="block text-gray-700 hover:text-blue-600 font-semibold">Home</Link>
            <Link href="#rooms" className="block text-gray-700 hover:text-blue-600 font-semibold">Rooms</Link>
            <Link href="/en/booking" className="block text-gray-700 hover:text-blue-600 font-semibold">Booking</Link>
            <Link href="/en/contact" className="block text-gray-700 hover:text-blue-600 font-semibold">Contact</Link>
          </div>
        )}
      </nav>

      {/* ===== HERO SECTION ===== */}
      <section 
        id="home"
        className="mt-20 h-screen relative flex items-center justify-center overflow-hidden"
      >
        {/* Background Image */}
        <div className="absolute inset-0 w-full h-full">
          <Image
            src="/images/hero-banner.jpg"
            alt="Hotel Hero Image"
            fill
            className="object-cover"
            priority
          />
          {/* Dark Overlay */}
          <div className="absolute inset-0 bg-black opacity-40"></div>
        </div>

        {/* Hero Text Content */}
        <div className="relative text-center text-white px-4 max-w-3xl z-10">
          <h2 className="text-5xl md:text-7xl font-bold mb-6">
            Welcome to Deniz Airport Hotel
          </h2>
          <p className="text-xl md:text-2xl text-gray-100 mb-8">
            Experience luxury and comfort in the heart of Nicosia, Cyprus
          </p>
          <div className="space-x-4 flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/en/booking"
              className="inline-block bg-yellow-500 hover:bg-yellow-600 text-black px-8 py-4 rounded-lg font-bold transition transform hover:scale-105"
            >
              Book Now
            </Link>
            <button className="inline-block border-2 border-white text-white px-8 py-4 rounded-lg font-bold hover:bg-white hover:text-gray-800 transition transform hover:scale-105">
              Learn More
            </button>
          </div>
        </div>

        {/* Down Arrow */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10 animate-bounce">
          <div className="text-white text-4xl">↓</div>
        </div>
      </section>

      {/* ===== ROOMS SECTION ===== */}
      <section id="rooms" className="py-24 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          {/* Section Title */}
          <div className="text-center mb-16">
            <span className="text-blue-600 text-lg font-semibold mb-2 block">OUR ACCOMMODATIONS</span>
            <h3 className="text-5xl font-bold text-gray-800 mb-4">Rooms & Suites</h3>
            <p className="text-xl text-gray-600">
              Discover our thoughtfully designed rooms offering ultimate comfort and luxury
            </p>
          </div>

          {/* Three Rooms Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Room 1: Standard */}
            <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-2xl transition">
              <div className="relative h-64">
                <Image
                  src="/images/room-standard.jpg"
                  alt="Standard Room"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-8">
                <h4 className="text-2xl font-bold text-gray-800">Standard Room</h4>
                <p className="text-gray-600 my-4">Perfect for solo travelers and couples seeking comfort and convenience.</p>
                <div className="space-y-2 mb-6">
                  <div className="flex items-center text-gray-700">
                    <span className="text-green-500 mr-2">✓</span>
                    <span>Free High-Speed WiFi</span>
                  </div>
                  <div className="flex items-center text-gray-700">
                    <span className="text-green-500 mr-2">✓</span>
                    <span>Air Conditioning</span>
                  </div>
                  <div className="flex items-center text-gray-700">
                    <span className="text-green-500 mr-2">✓</span>
                    <span>Flat-Screen TV</span>
                  </div>
                </div>
                <div className="border-t pt-6 flex justify-between items-center">
                  <p className="text-3xl font-bold text-blue-600">$89</p>
                  <Link href="/en/booking" className="bg-blue-600 text-white px-6 py-2 rounded-lg font-bold hover:bg-blue-700 transition">
                    Book
                  </Link>
                </div>
              </div>
            </div>

            {/* Room 2: Deluxe */}
            <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-2xl transition md:scale-105">
              <div className="relative h-64">
                <Image
                  src="/images/room-deluxe.jpg"
                  alt="Deluxe Room"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-8">
                <h4 className="text-2xl font-bold text-gray-800">Deluxe Room</h4>
                <p className="text-gray-600 my-4">Upgrade your stay with premium amenities and enhanced comfort features.</p>
                <div className="space-y-2 mb-6">
                  <div className="flex items-center text-gray-700">
                    <span className="text-green-500 mr-2">✓</span>
                    <span>Free WiFi</span>
                  </div>
                  <div className="flex items-center text-gray-700">
                    <span className="text-green-500 mr-2">✓</span>
                    <span>Luxury Jacuzzi Bath</span>
                  </div>
                  <div className="flex items-center text-gray-700">
                    <span className="text-green-500 mr-2">✓</span>
                    <span>City View Balcony</span>
                  </div>
                </div>
                <div className="border-t pt-6 flex justify-between items-center">
                  <p className="text-3xl font-bold text-purple-600">$189</p>
                  <Link href="/en/booking" className="bg-purple-600 text-white px-6 py-2 rounded-lg font-bold hover:bg-purple-700 transition">
                    Book
                  </Link>
                </div>
              </div>
            </div>

            {/* Room 3: Suite */}
            <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-2xl transition">
              <div className="relative h-64">
                <Image
                  src="/images/room-suite.jpg"
                  alt="Luxury Suite"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-8">
                <h4 className="text-2xl font-bold text-gray-800">Luxury Suite</h4>
                <p className="text-gray-600 my-4">Ultimate luxury experience with spacious living areas and exclusive amenities.</p>
                <div className="space-y-2 mb-6">
                  <div className="flex items-center text-gray-700">
                    <span className="text-green-500 mr-2">✓</span>
                    <span>Free WiFi</span>
                  </div>
                  <div className="flex items-center text-gray-700">
                    <span className="text-green-500 mr-2">✓</span>
                    <span>Full Kitchen</span>
                  </div>
                  <div className="flex items-center text-gray-700">
                    <span className="text-green-500 mr-2">✓</span>
                    <span>24/7 Concierge Service</span>
                  </div>
                </div>
                <div className="border-t pt-6 flex justify-between items-center">
                  <p className="text-3xl font-bold text-yellow-600">$349</p>
                  <Link href="/en/booking" className="bg-yellow-500 text-black px-6 py-2 rounded-lg font-bold hover:bg-yellow-600 transition">
                    Book
                  </Link>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ===== AMENITIES SECTION ===== */}
      <section className="py-24 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <h3 className="text-5xl font-bold text-center mb-16 text-gray-800">Hotel Amenities</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { icon: '🌐', name: 'Free WiFi' },
              { icon: '🏊', name: 'Swimming Pool' },
              { icon: '🍽️', name: 'Restaurant' },
              { icon: '🧘', name: 'Spa & Wellness' },
              { icon: '🚕', name: 'Airport Transfer' },
              { icon: '🏋️', name: '24/7 Gym' },
              { icon: '🛎️', name: 'Concierge Service' },
              { icon: '🎉', name: 'Event Spaces' },
            ].map((item, idx) => (
              <div key={idx} className="text-center p-4 rounded-lg hover:bg-gray-50 transition">
                <div className="text-6xl mb-3">{item.icon}</div>
                <h4 className="font-bold text-gray-800">{item.name}</h4>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CALL TO ACTION ===== */}
      <section className="py-24 px-4 bg-blue-600 text-white">
        <div className="max-w-3xl mx-auto text-center">
          <h3 className="text-5xl font-bold mb-6">Ready to Book?</h3>
          <p className="text-xl mb-8">Experience comfort and luxury at Deniz Airport Hotel. Reserve your room today!</p>
          <Link 
            href="/en/booking" 
            className="inline-block bg-yellow-500 hover:bg-yellow-600 text-black px-10 py-4 rounded-lg font-bold transition transform hover:scale-105"
          >
            Reserve Now
          </Link>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer className="bg-gray-900 text-gray-300 py-16 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* About */}
          <div>
            <h4 className="text-white text-lg font-bold mb-4">Deniz Airport Hotel</h4>
            <p className="text-sm">Premium hotel accommodation in Nicosia, Cyprus. Experience comfort and luxury.</p>
          </div>
          
          {/* Quick Links */}
          <div>
            <h4 className="text-white text-lg font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="#home" className="hover:text-white transition">Home</Link></li>
              <li><Link href="#rooms" className="hover:text-white transition">Rooms</Link></li>
              <li><Link href="/en/booking" className="hover:text-white transition">Booking</Link></li>
              <li><Link href="/en/contact" className="hover:text-white transition">Contact</Link></li>
            </ul>
          </div>
          
          {/* Contact */}
          <div>
            <h4 className="text-white text-lg font-bold mb-4">Contact Information</h4>
            <ul className="space-y-2 text-sm">
              <li>📞 +90 (392) XXX XXXX</li>
              <li>📧 info@denizhotel.com</li>
              <li>📍 Nicosia, Cyprus</li>
              <li>⏰ Open 24/7</li>
            </ul>
          </div>
          
          {/* Social Media */}
          <div>
            <h4 className="text-white text-lg font-bold mb-4">Follow Us</h4>
            <div className="space-y-2 text-sm">
              <div className="hover:text-white transition cursor-pointer">📘 Facebook</div>
              <div className="hover:text-white transition cursor-pointer">📷 Instagram</div>
              <div className="hover:text-white transition cursor-pointer">🐦 Twitter</div>
              <div className="hover:text-white transition cursor-pointer">▶️ YouTube</div>
            </div>
          </div>
        </div>
        
        {/* Copyright */}
        <div className="border-t border-gray-700 pt-8 text-center text-sm text-gray-500">
          <p>&copy; 2026 Deniz Airport Hotel. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
