import React from 'react';

const References = () => {
  const referenceImages = [
    {
      url: 'https://images.pexels.com/photos/1648776/pexels-photo-1648776.jpeg',
      title: 'Modern Living Room',
      style: 'Contemporary'
    },
    {
      url: 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg',
      title: 'Rustic Dining',
      style: 'Traditional'
    },
    {
      url: 'https://images.pexels.com/photos/1350789/pexels-photo-1350789.jpeg',
      title: 'Minimalist Bedroom',
      style: 'Scandinavian'
    },
    {
      url: 'https://images.pexels.com/photos/164595/pexels-photo-164595.jpeg',
      title: 'Cozy Reading Nook',
      style: 'Bohemian'
    },
    {
      url: 'https://cdn.decorilla.com/online-decorating/wp-content/uploads/2024/05/Contemporary-executive-office-design-by-Decorilla-1024x574.jpeg?width=900',
      title: 'Executive Office',
      style: 'Professional'
    },
    {
      url: 'https://images.pexels.com/photos/1454806/pexels-photo-1454806.jpeg',
      title: 'Master Suite',
      style: 'Luxury'
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-amber-900 mb-4">Design Inspiration</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Get inspired by these beautifully designed spaces featuring our furniture collections.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {referenceImages.map((image, index) => (
            <div key={index} className="group relative overflow-hidden rounded-xl shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="aspect-square overflow-hidden">
                <img
                  src={image.url}
                  alt={image.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                <h3 className="text-lg font-semibold mb-1">{image.title}</h3>
                <p className="text-sm text-gray-200">{image.style} Style</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default References;