import React, { useEffect, useState } from 'react';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '../firebase';

interface Product {
  name: string;
  price: number;
  desc: string;
  imageURL: string;
}

const Products = () => {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    const fetchProducts = async () => {
      const snapshot = await getDocs(collection(db, 'products'));
      const items: Product[] = snapshot.docs.map((doc) => doc.data() as Product);
      setProducts(items);
    };

    fetchProducts();
  }, []);

  return (
    <div className="p-6 max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
      {products.map((product, idx) => (
        <div key={idx} className="bg-white rounded-xl shadow-md p-4 border hover:shadow-lg transition-all">
          <img
            src={product.imageURL}
            alt={product.name}
            className="w-full h-48 object-cover rounded-md mb-4"
          />
          <h3 className="text-xl font-semibold text-amber-800">{product.name}</h3>
          <p className="text-gray-600 text-sm">{product.desc}</p>
          <p className="mt-2 font-bold text-amber-700">₹ {product.price}</p>
        </div>
      ))}
    </div>
  );
};

export default Products;
