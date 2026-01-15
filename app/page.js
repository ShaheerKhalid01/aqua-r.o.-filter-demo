// app/page.js
'use client';

import ProductCard from './components/ProductCard';
import products from './data/products';
import Image from 'next/image';
import Categories from './data/categories';
import Highlights from './components/Highlights';

export default function Home() {
  return (
    <main className="bg-gray-50">
      {/* Hero Banner */}
      <div className="relative w-full h-64 sm:h-80 md:h-96 lg:h-[500px] overflow-hidden">
        <Image
          src="/banner1.jpg"
          alt="Water filters"
          fill
          className="object-cover w-full h-full"
          priority
        />
        <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
          <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white text-center px-4">
            Pure Water, Healthy Life
          </h1>
        </div>
      </div>

      {/* Featured Products */}
      <section className="py-8 sm:py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-center mb-8 sm:mb-12 text-gray-800">
            Featured Products
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.slice(0, 4).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <Categories />

      {/* Product Grid */}
      <section className="py-8 sm:py-12 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-center mb-8 sm:mb-12 text-gray-800">
            Popular Products
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row gap-8 items-center">
            <div className="w-full md:w-1/2">
              <Image
                src="/new pic 4.png"
                alt="About Us"
                width={600}
                height={400}
                className="rounded-lg shadow-lg w-full h-auto"
              />
            </div>
            <div className="w-full md:w-1/2">
              <h2 className="text-2xl sm:text-3xl font-bold mb-4 text-gray-800">About Us</h2>
              <p className="text-gray-600 mb-6 text-sm sm:text-base leading-relaxed">
                Aqua R.O Filter is a leading water purification company in Pakistan, 
                offering a wide range of water purification solutions to meet the diverse 
                needs of our customers. Our company is committed to providing high-quality 
                products and services to ensure the safety and health of our customers.
              </p>
              <button className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-6 rounded-md transition-colors">
                Learn More
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <Highlights />

      {/* CTA Section */}
      <section className="bg-blue-600 text-white py-12 sm:py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold mb-4">Need Help Choosing the Right System?</h2>
          <p className="text-lg sm:text-xl mb-8 max-w-3xl mx-auto">
            Our water experts are here to help you find the perfect solution for your needs.
          </p>
          <button className="bg-white text-blue-600 hover:bg-gray-100 font-semibold py-3 px-8 rounded-md transition-colors">
            Contact Us
          </button>
        </div>
      </section>
    </main>
  );
}