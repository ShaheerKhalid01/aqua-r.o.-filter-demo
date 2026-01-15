// app/components/Highlights.js
'use client';

import { FaTruck, FaShieldAlt, FaHeadset, FaTrophy } from 'react-icons/fa';

const Highlights = () => {
  const features = [
    {
      icon: <FaTruck className="text-3xl sm:text-4xl text-blue-600" />,
      title: "Free Shipping",
      description: "Free delivery on all orders over Rs. 5,000"
    },
    {
      icon: <FaShieldAlt className="text-3xl sm:text-4xl text-blue-600" />,
      title: "2 Years Warranty",
      description: "Every product comes with warranty"
    },
    {
      icon: <FaHeadset className="text-3xl sm:text-4xl text-blue-600" />,
      title: "24/7 Support",
      description: "Dedicated support team"
    },
    {
      icon: <FaTrophy className="text-3xl sm:text-4xl text-blue-600" />,
      title: "Premium Quality",
      description: "Certified water filters"
    }
  ];

  return (
    <section className="bg-white py-8 sm:py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="flex flex-col items-center text-center p-4 sm:p-6 bg-gray-50 rounded-lg hover:shadow-md transition-all duration-300"
            >
              <div className="mb-3 sm:mb-4 p-2 sm:p-3 bg-blue-50 rounded-full">
                {feature.icon}
              </div>
              <h3 className="text-lg sm:text-xl font-semibold text-gray-800 mb-1 sm:mb-2">
                {feature.title}
              </h3>
              <p className="text-sm sm:text-base text-gray-600">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Highlights;