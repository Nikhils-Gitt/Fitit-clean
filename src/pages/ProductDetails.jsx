import React from "react";
import { useNavigate } from "react-router-dom";

const ProductDetails = () => {

  const navigate = useNavigate();

  // Temporary dummy product
  const product = {
    id: 1,
    name: "Black Oversized T-Shirt",
    price: 499,
    image: "https://picsum.photos/600/600",
    description:
      "Premium oversized t-shirt made from soft cotton fabric. Designed for comfort and modern streetwear style. Perfect for casual wear.",
    category: "Men",
  };

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4">

      {/* Back button */}
      <button
        onClick={() => navigate(-1)}
        className="mb-6 flex items-center gap-2 text-gray-600 hover:text-black font-medium"
      >
        ← Back to Products
      </button>

      {/* Main container */}
      <div className="max-w-6xl mx-auto bg-white rounded-2xl shadow-lg overflow-hidden grid md:grid-cols-2">

        {/* Left: Image */}
        <div className="bg-gray-50 flex items-center justify-center p-8">
          <img
            src={product.image}
            alt={product.name}
            className="rounded-xl shadow-md hover:scale-105 transition duration-300"
          />
        </div>

        {/* Right: Details */}
        <div className="p-8 flex flex-col justify-between">

          <div>

            {/* Category */}
            <p className="text-sm text-gray-500 mb-2">
              FIT.IT / {product.category}
            </p>

            {/* Name */}
            <h1 className="text-3xl font-bold text-gray-800 mb-3">
              {product.name}
            </h1>

            {/* Price */}
            <p className="text-2xl font-semibold text-green-600 mb-4">
              ₹{product.price}
            </p>

            {/* Description */}
            <p className="text-gray-600 leading-relaxed mb-6">
              {product.description}
            </p>

            {/* Size selector */}
            <div className="mb-6">
              <p className="font-medium mb-2">Select Size</p>
              <div className="flex gap-3">
                {["S", "M", "L", "XL"].map((size) => (
                  <button
                    key={size}
                    className="border px-4 py-2 rounded-lg hover:bg-black hover:text-white transition"
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

          </div>

          {/* Buttons */}
          <div className="flex gap-4">

            <button className="flex-1 bg-black text-white py-3 rounded-lg font-medium hover:bg-gray-800 transition">
              Add to Cart
            </button>

            <button className="flex-1 border border-black py-3 rounded-lg font-medium hover:bg-gray-100 transition">
              Buy Now
            </button>

          </div>

        </div>

      </div>

    </div>
  );
};

export default ProductDetails;
