// app/data/categories.js
'use client';

import Image from 'next/image';

const Categories = () => {
  const categories = [
    {
      id: 1,
      name: 'Domestic Filters',
      image: '/category 1.png'
    },
    {
      id: 2,
      name: 'RO Systems',
      image: '/category 2.png'
    },
    {
      id: 3,
      name: 'Industrial Filters',
      image: '/category 3.png'
    },
    {
      id: 4,
      name: 'Accessories',
      image: '/category 4.png'
    },
    {
      id: 5,
      name: 'Spare Parts',
      image: '/category 5.png'
    }
  ];

  return (
    <section className="py-8 sm:py-12 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl sm:text-3xl font-bold text-center mb-6 sm:mb-10 text-gray-800">
          Our Product Categories
        </h2>
        <div className="relative">
          <div className="flex gap-4 sm:gap-6 overflow-x-auto pb-4 sm:pb-6 -mx-4 px-4 sm:mx-0 sm:px-0">
            {categories.map((category) => (
              <div
                key={category.id}
                className="group relative flex-shrink-0 w-40 sm:w-48 md:w-56 lg:w-64"
              >
                <div className="aspect-w-1 aspect-h-1 w-full overflow-hidden rounded-lg bg-gray-100">
                  <Image
                    src={category.image}
                    alt={category.name}
                    width={256}
                    height={256}
                    className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="mt-3 sm:mt-4">
                  <h3 className="text-sm sm:text-base font-medium text-gray-900 text-center">
                    {category.name}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Categories;