import { useState } from "react";

const product = {
  productName: "Denim Jacket",
  description:
    "Stylish denim jacket perfect for casual outings and daily wear.",
  variants: [
    {
      size: "S",
      color: "Black",
      price: 599,
      stock: 15,
      images: [
        "https://images.unsplash.com/photo-1591047139829-d91aecb6caea",
        "https://images.unsplash.com/photo-1520975928316-56f6d1b24b0f"
      ]
    },
    {
      size: "M",
      color: "Black",
      price: 599,
      stock: 20,
      images: [
        "https://images.unsplash.com/photo-1591047139829-d91aecb6caea",
        "https://images.unsplash.com/photo-1611312449412-6cefac5dc3e4"
      ]
    },
    {
      size: "L",
      color: "Blue",
      price: 649,
      stock: 10,
      images: [
        "https://images.unsplash.com/photo-1544441893-675973e31985",
        "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c"
      ]
    },
    {
      size: "XL",
      color: "Gray",
      price: 699,
      stock: 8,
      images: [
        "https://images.unsplash.com/photo-1520975928316-56f6d1b24b0f",
        "https://images.unsplash.com/photo-1593032465171-8a3f07d1c5f9"
      ]
    }
  ]
};

export default function SingleProduct() {

  const [selectedVariant, setSelectedVariant] = useState(product.variants[0]);
  const [mainImage, setMainImage] = useState(product.variants[0].images[0]);
  const [quantity, setQuantity] = useState(1);

  const sizes = [...new Set(product.variants.map(v => v.size))];
  const colors = [...new Set(product.variants.map(v => v.color))];

  const handleSizeChange = (size) => {
    const variant = product.variants.find(v => v.size === size);
    setSelectedVariant(variant);
    setMainImage(variant.images[0]);
  };

  const handleColorChange = (color) => {
    const variant = product.variants.find(v => v.color === color);
    setSelectedVariant(variant);
    setMainImage(variant.images[0]);
  };

  return (
    <div className="max-w-6xl mx-auto p-6">

      <div className="grid md:grid-cols-2 gap-10">

        {/* IMAGE SECTION */}

        <div>

          <img
            src={mainImage}
            className="w-full h-[450px] object-cover rounded-xl"
          />

          <div className="flex gap-3 mt-4">
            {selectedVariant.images.map((img, i) => (
              <img
                key={i}
                src={img}
                onClick={() => setMainImage(img)}
                className="w-20 h-20 object-cover rounded-lg cursor-pointer border"
              />
            ))}
          </div>

        </div>


        {/* PRODUCT INFO */}

        <div>

          <h1 className="text-3xl font-bold">
            {product.productName}
          </h1>

          <p className="text-gray-500 mt-2">
            {product.description}
          </p>

          <p className="text-2xl font-semibold mt-4">
            ₹{selectedVariant.price}
          </p>


          {/* SIZE SELECTOR */}

          <div className="mt-6">

            <h3 className="font-semibold mb-2">Select Size</h3>

            <div className="flex gap-3">

              {sizes.map(size => (
                <button
                  key={size}
                  onClick={() => handleSizeChange(size)}
                  className={`px-4 py-2 border rounded-lg 
                  ${selectedVariant.size === size ? "bg-black text-white" : ""}`}
                >
                  {size}
                </button>
              ))}

            </div>

          </div>


          {/* COLOR SELECTOR */}

          <div className="mt-6">

            <h3 className="font-semibold mb-2">Select Color</h3>

            <div className="flex gap-3">

              {colors.map(color => (
                <button
                  key={color}
                  onClick={() => handleColorChange(color)}
                  className={`px-4 py-2 border rounded-lg 
                  ${selectedVariant.color === color ? "bg-black text-white" : ""}`}
                >
                  {color}
                </button>
              ))}

            </div>

          </div>


          {/* QUANTITY */}

          <div className="mt-6">

            <h3 className="font-semibold mb-2">Quantity</h3>

            <div className="flex items-center gap-4">

              <button
                onClick={() => setQuantity(quantity - 1)}
                disabled={quantity <= 1}
                className="px-3 py-1 border rounded"
              >
                -
              </button>

              <span>{quantity}</span>

              <button
                onClick={() => setQuantity(quantity + 1)}
                disabled={quantity >= selectedVariant.stock}
                className="px-3 py-1 border rounded"
              >
                +
              </button>

            </div>

            <p className="text-sm text-gray-500 mt-2">
              Only {selectedVariant.stock} items left
            </p>

          </div>


          {/* BUTTONS */}

          <div className="mt-8 flex gap-4">

            <button className="bg-black text-white px-6 py-3 rounded-xl hover:bg-gray-800">
              Add To Cart
            </button>

            <button className="border px-6 py-3 rounded-xl hover:bg-gray-100">
              Buy Now
            </button>

          </div>

        </div>

      </div>


      {/* DESCRIPTION */}

      <div className="mt-16">

        <h2 className="text-2xl font-semibold mb-4">
          Product Description
        </h2>

        <p className="text-gray-600">
          {product.description}
        </p>

      </div>

    </div>
  );
}