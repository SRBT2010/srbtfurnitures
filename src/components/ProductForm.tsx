import React, { useState } from 'react';
import axios from 'axios';
import { db } from '../firebase';
import { collection, addDoc } from 'firebase/firestore';

const ProductForm = () => {
  const [formData, setFormData] = useState({
  name: '',
  price: '',
  desc: '',
  category: '', 
  });

  const [image, setImage] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [uploadedURL, setUploadedURL] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    setImage(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!image) return alert('Please select an image');

    const data = new FormData();
    data.append('file', image);
    data.append('upload_preset', 'unsigned_upload'); // Change to your Cloudinary preset
    data.append('cloud_name', 'dk13rt9zb');    // Replace with your cloud name

    setUploading(true);
    try {
  const res = await axios.post(
    'https://api.cloudinary.com/v1_1/dk13rt9zb/image/upload',
    data
  );
  const imageUrl = res.data.secure_url;
  setUploadedURL(imageUrl);
  console.log('Uploaded Image:', imageUrl);

  // ✅ Save to Firestore
  await addDoc(collection(db, 'products'), {
    name: formData.name,
    price: parseFloat(formData.price),
    desc: formData.desc,
    category: formData.category,
    imageURL: imageUrl,
    createdAt: new Date()
  });

  alert('Product uploaded successfully!');
  // 🔁 Optional: Reset form
  setFormData({
    name: '',
    price: '',
    desc: '',
    category: '',
  });
  setImage(null);
  setUploadedURL('');
} catch (err) {
  console.error(err);
  alert('Upload failed');
} finally {
      setUploading(false);
    }
  };

  return (
    <div className="p-8 max-w-xl mx-auto">
      <h2 className="text-2xl font-semibold mb-6">Upload Product</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          name="name"
          placeholder="Product Name"
          value={formData.name}
          onChange={handleChange}
          required
          className="w-full px-4 py-2 border rounded"
        />
        <select
           name="category"
           value={formData.category}
           onChange={handleChange}
           required
           className="w-full px-4 py-2 border rounded"
        >
        <option value="">Select Category</option>
        <option value="chairs">Chairs</option>
        <option value="alamars">Alamars</option>
        <option value="beds">Beds</option>
        <option value="laptop-tables">Laptop Tables</option>
        <option value="receptionist-tables">Receptionist Tables</option>
        </select>
        <input
          type="number"
          name="price"
          placeholder="Price"
          value={formData.price}
          onChange={handleChange}
          required
          className="w-full px-4 py-2 border rounded"
        />
        <textarea
          name="desc"
          placeholder="Description"
          value={formData.desc}
          onChange={handleChange}
          className="w-full px-4 py-2 border rounded"
        />
        <input
          type="file"
          accept="image/*"
          onChange={handleImageChange}
          className="w-full"
        />
        <button
          type="submit"
          className="bg-amber-600 text-white px-4 py-2 rounded"
          disabled={uploading}
        >
          {uploading ? 'Uploading...' : 'Upload Product'}
        </button>
      </form>

      {uploadedURL && (
        <div className="mt-4">
          <img src={uploadedURL} alt="Uploaded Product" className="w-48 h-48 object-cover" />
        </div>
      )}
    </div>
  );
};

export default ProductForm;
