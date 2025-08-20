import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const Categories = () => {
  const categories = [
    {
      name: 'Almirah',
      image: 'https://5.imimg.com/data5/SELLER/Default/2023/7/327764229/VT/FU/QG/3788379/godrej-wooden-storwel-500x500.jpg',
      description: 'Elegant storage solutions'
    },
    {
      name: 'Chairs',
      image: 'https://m.media-amazon.com/images/I/717zm19+jBL.jpg',
      description: 'Comfort meets style'
    },
    {
      name: 'Beds',
      image: 'https://images.pexels.com/photos/164595/pexels-photo-164595.jpeg',
      description: 'Rest in luxury'
    },
    {
      name: 'Divan',
      image: 'https://m.media-amazon.com/images/I/61qUhLYxTZL._UF894,1000_QL80_.jpg',
      description: 'Premium comfort'
    },
    {
      name: 'Laptop Tables',
      image: 'https://5.imimg.com/data5/SELLER/Default/2023/2/RF/BB/PB/55644782/wooden-office-tables-500x500.png',
      description: 'Workspace solutions'
    },
    {
      name: 'Reception Tables',
      image: 'https://furnicraft.ae/wp-content/uploads/2023/06/reception-desk57.jpg',
      description: 'Professional elegance'
    }
  ];

  return (
    <section className="py-20 bg-amber-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-amber-900 mb-4">Our Categories</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Explore our diverse range of furniture categories, each crafted with care and attention to detail.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((category, index) => (
            <Link
              key={index}
              to="/items"
              state={{ category: category.name }}
              className="group bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
            >
              <div className="aspect-video overflow-hidden">
                <img
                  src={category.image}
                  alt={category.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-xl font-semibold text-amber-900 mb-2">{category.name}</h3>
                    <p className="text-gray-600">{category.description}</p>
                  </div>
                  <ArrowRight
                    size={20}
                    className="text-amber-600 group-hover:translate-x-1 transition-transform duration-300"
                  />
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            to="/items"
            className="inline-flex items-center px-8 py-4 bg-amber-600 text-white font-semibold rounded-lg hover:bg-amber-700 transition-all duration-300 group"
          >
            View All Products
            <ArrowRight size={20} className="ml-2 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Categories;