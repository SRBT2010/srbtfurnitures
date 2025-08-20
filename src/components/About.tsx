import React from 'react';
import { Award, Users, Palette, Truck } from 'lucide-react';

const About = () => {
  const features = [
    {
      icon: Award,
      title: 'Premium Quality',
      description: 'Handcrafted furniture made from the finest materials with attention to every detail.'
    },
    {
      icon: Users,
      title: 'Expert Craftsmanship',
      description: 'Our skilled artisans bring decades of experience to create lasting pieces.'
    },
    {
      icon: Palette,
      title: 'Custom Design',
      description: 'Personalized solutions tailored to your unique style and space requirements.'
    },
    {
      icon: Truck,
      title: 'Delivery Available',
      description: 'We can deliver and set up your furniture, or you can arrange your own delivery.'
    }
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-amber-900 mb-4">About FurniCraft</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            For past 15 years, we've been creating exceptional furniture that tells a story. 
            Every piece is crafted with passion, precision, and a commitment to sustainable practices.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div key={index} className="text-center group">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-amber-100 rounded-full mb-6 group-hover:bg-amber-200 transition-colors duration-300">
                  <Icon size={32} className="text-amber-600" />
                </div>
                <h3 className="text-xl font-semibold text-amber-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </div>
            );
          })}
        </div>

        <div className="mt-16 grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h3 className="text-3xl font-bold text-amber-900">Our Story</h3>
            <p className="text-gray-700 leading-relaxed">
             SRBT Furniture, established in 2010 at TSN Colony, Visakhapatnam (Vizag), is a one-stop solution for all furniture needs.
             Conveniently located, we offer a wide range of products and services through a dedicated team of experienced professionals.
            </p>
            <p className="text-gray-700 leading-relaxed">
              We specialize in manufacturing and supplying furniture for offices, schools, colleges, hostels, hospitals, and homes.
              Our goal is to provide quality with ease. Payments are accepted via cash, cheque, or UPI, ensuring convenience for all our customers.
            </p>
          </div>
          <div className="aspect-square rounded-xl overflow-hidden shadow-xl">
            <img
              src="images/shop1.jpg"
              alt="Furniture workshop"
              className="w-full h-full object-contain"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;