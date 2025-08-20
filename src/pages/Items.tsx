import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useLocation } from 'react-router-dom';
import { Filter, Grid, List } from 'lucide-react';
import { db } from '../firebase';
import { collection, getDocs } from 'firebase/firestore';

const Items = () => {
  const location = useLocation();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [viewMode, setViewMode] = useState('grid');
  const [dynamicProducts, setDynamicProducts] = useState([]);

  const categories = ['All', 'Almirah', 'Chairs', 'Beds', 'Divan', 'Laptop Tables', 'Reception Tables'];

  const products = [
    {
      id: 1,
      name: '3 Door Steel Almirah',
      category: 'Almirah',
      image: 'images/almirah 1.jpg',
      description: 'GODREJ INTERIO Almirah Neolite 3-Door Steel Almirah, Cupboard for Clothes'
    },
    {
      id: 2,
      name: '2-Door Steel Almirah',
      category: 'Almirah',
      image: 'images/almirah 2.jpg',
      description: 'GODREJ INTERIO Slimline Metal 2 Door Almirah In Textured Purple Finish'
    },
    {
      id: 3,
      name: 'High back ergonomic office revoloving chair',
      category: 'Chairs',
      image: 'images/chair 1.webp',
      description: 'Fire Retardant, Fabric Easy Cleaning, Water Resistance, Quality Tilt Mechanism, Multi position locking system.'
    },
    {
      id: 4,
      name: 'Office Chair with Adjustable Lumbar Support',
      category: 'Chairs',
      image: 'images/chair 2.webp',
      description: 'Adjustable Lumbar, Adjustable Height, Arm Rest, Rolling, Swivel, Bearing.'
    },
    {
      id: 5,
      name: '2 Door With Locker Mild Steel Almirah',
      category: 'Almirah',
      image: 'images/almirah 3.jpg',
      description: '2 Door With Locker Steel Blue Almirah, 4 Shelves, Without Mirror'
    },
    {
      id: 6,
      name: 'Wooden Double Cot With Storage',
      category: 'Beds',
      image: 'images/bed1.jpg',
      description: 'Item dimensions L x W x H 	190.5 x 152.4 x 45.7 Centimeters.'
    },
    {
      id: 7,
      name: 'Wooden Diwan Cot',
      category: 'Divan',
      image: 'images/diwan1.webp',
      description: 'Seating Capacity:3 ,Seater Storage Included:Without Storage. Shape:Rectangular, Color:Brown'
    },
    {
      id: 8,
      name: 'Single Sheesham Divan Bed Without Storage',
      category: 'Divan',
      image: 'images/diwan 2.webp',
      description: 'Colour:Brown Product Dimensions: 188L x 81.3W x 50.8H Centimeters'
    },
    {
      id: 9,
      name: 'Double Door Steel Almirah with Mirror',
      category: 'Almirah',
      image: 'images/almirah 4.jpg',
      description: '2 Door Steel Almirahs with dressing mirror.'
    },
    {
      id: 10,
      name: 'Executive High Back Leather Plus',
      category: 'Chairs',
   
      image: 'images/chair 3.jpg',
      description: 'This executive LeatherPlus chair is beautifully upholstered with black LeatherPlus, a combination of leather and polyurethane has as soft as it is durable'
    },
    {
      id: 11,
      name: 'Reception Desk Shell',
      category: 'Reception Tables',
      image: 'images/reception table 1.jpeg',
      description: 'Dimension : 71"(w) x 72"(d) x 42"(h) Top Finish : [AWL] Autumn Walnut w/Silver Handle.'
    },
    {
      id: 12,
      name: 'Glass Door Office Almira',
      category: 'Almirah',
      image: 'images/almirah 5.jpg',
      description: 'Powder coated steel almirah with glass door and 4 shelves.'
    },
    {
      id: 13,
      name: 'Practice Board Computer Table',
      category: 'Laptop Tables',
      image: 'images/system table 5.webp',
      description: 'Compact and portable laptop table perfect for work and study.Material : Particle Board  Size :  4*2 Feet  Portable : Yes'
    },
    {
      id: 14,
      name: 'Locker Wardrobe 4 Doors Slim Frame',
      category: 'Almirah',
      image: 'images/almirah 6.jpg',
      description: '4 Doors Metal Locker Wardrobe, Double Color Metal Locker Wardrobe, 4 Doors wardrobe locker designs'
    },
    {
      id: 15,
      name: 'Black Leatherette Visitor Chair',
      category: 'Chairs',
      image: 'images/chair 4.webp',
      description: 'Black Leatherette Audace Office Visitor Chair.'
    },
    {
      id: 16,
      name: 'Desk Computer Workstation Table',
      category: 'Laptop Tables',
      image: 'images/system table 4.webp',
      description: 'Shape:Rectangular  Product Dimensions:56D x 56W x 44H Centimeters Colour:Beige'
    },
    {
      id: 17,
      name: 'Steel Office Shelf Storage Cabinet',
      category: 'Almirah',
      image: 'images/almirah 7.jpg',
      description: 'Mild Steel Office Grey 5 Shelf Storage Cabinet,Paint Coated and also available in Powder Coated'
    },
    {
      id: 18,
      name: 'Single Wooden Diwan Bed',
      category: 'Divan',
      image: 'images/diwan3.webp',
      description: 'Single Wooden Diwan Bed,with polish and shinin finish.Storage capacity available: No external storage. '
    },
    {
      id: 19,
      name: 'Metal Restaurant Chair',
      category: 'Chairs',
      image: 'images/chair 6.jpg',
      description: 'This Metal Restaurant Chair look elegant and stylish with comfortable sitting.'
    },
    {
      id: 20,
      name: 'Reception Desk with Shelf',
      category: 'Reception Tables',
      image: 'images/reception table 2.jpg',
      description: 'Color:Natural Elm,Desktop supports 200 pounds and includes wire management to keep cords and cables out of the way.'
    },
    {
      id: 21,
      name: 'premium chrome base chair',
      category: 'Chairs',
      image: 'images/chair 9.jpg',
      description: 'Solid Back,Arm_Rest,Ergonomic with Head Support'
    },
    {
      id: 22,
      name: 'Wooden Computer Table',
      category: 'Laptop Tables',
      image: 'images/system table 1.png',
      description: 'Material:Wooden Color:Brown Shape:Rectangular'
    },
    {
      id: 23,
      name: 'Mesh Chair',
      category: 'Chairs',
      image: 'images/chair 7.jpg',
      description: 'Kylin Mesh Chair For Office in Black - Fixed Handle - High Back - Chrome Base, Net Seat and Back For Workstation.'
    },
    {
      id: 24,
      name: ' Wooden Cot Bed, With Storage',
      category: 'Beds',
      image: 'images/bed 2.webp',
      description: 'Black Leatherette Audace Office Visitor Chair.'
    },
    {
      id: 25,
      name: 'Wooden Zipsa Cutting Diwan',
      category: 'Divan',
      image: 'images/diwan4.webp',
      description: 'Primary Material Wooden Upholstery Material Velvet Shape Rectangular Suitable For Home Color Brown Appearance Modern Size 6x2feet'
    },
    {
      id: 26,
      name: 'King Size Bed',
      category: 'Beds',
      image: 'images/bed3.webp',
      description: 'King Size (72 x 78-Inch),Solid Wood Frame & Comfortable Sleeping, Spacious Storage.'
    },
    {
      id: 27,
      name: 'Wooden Glossy Computer Table,',
      category: 'Laptop Tables',
      image: 'images/system table2.png',
      description: 'computer table featuring a glossy finish and integrated storage.'
    },
    {
      id: 28,
      name: 'Mesh Mid Back Office Chair',
      category: 'Chairs',
      image: 'images/chair 8.webp',
      description: 'Adjustable Seat Height, Head Support, Seat Lock, Wheels, Locking Mechanism'
    },
    {
      id: 29,
      name: 'Wooden Cash Counter',
      category: 'Reception Tables',
      image: 'images/reception table 3.jpg',
      description: 'he Wooden Cash Counter in a timeless Grey finish, measuring 36x18 inches, an essential addition to any retail space. '
    },
    {
      id: 30,
      name: 'Cash Counter Table',
      category: 'Reception Tables',
      image: 'images/reception table 4.jpg',
      description: 'Categories: Cash Counter, Study Table, Table.Lenght	81 cm Width	41 cm Height	122 cm'
    }
  ];

  useEffect(() => {
    if (location.state?.category) {
      setSelectedCategory(location.state.category);
    }
  }, [location.state]);

  const filteredProducts = selectedCategory === 'All' 
    ? products 
    : products.filter(product => product.category === selectedCategory);

  return (
    <div className="min-h-screen bg-amber-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-amber-900 mb-4">Our Products</h1>
          <p className="text-xl text-gray-600">
            Discover our complete collection of premium furniture pieces.
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div className="flex items-center space-x-4">
              <Filter size={20} className="text-amber-600" />
              <div className="flex flex-wrap gap-2">
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
                      selectedCategory === category
                        ? 'bg-amber-600 text-white'
                        : 'bg-amber-100 text-amber-700 hover:bg-amber-200'
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>
            
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded-lg transition-colors ${
                  viewMode === 'grid' ? 'bg-amber-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                <Grid size={20} />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 rounded-lg transition-colors ${
                  viewMode === 'list' ? 'bg-amber-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                <List size={20} />
              </button>
            </div>
          </div>
        </div>

        <div className={`grid gap-6 ${
          viewMode === 'grid' 
            ? 'md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4' 
            : 'grid-cols-1'
        }`}>
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className={`bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden ${
                viewMode === 'list' ? 'flex' : ''
              }`}
            >
              <div className={`${
                viewMode === 'list' ? 'w-64 flex-shrink-0' : 'aspect-square'
              } overflow-hidden`}>
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6 flex-1">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-amber-600 bg-amber-100 px-3 py-1 rounded-full">
                    {product.category}
                  </span>
                  <span className="text-xl font-bold text-amber-900">{product.price}</span>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">{product.name}</h3>
                <p className="text-gray-600 mb-4 leading-relaxed">{product.description}</p>
              </div>
            </div>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-12">
            <p className="text-xl text-gray-500">No products found in this category.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Items;