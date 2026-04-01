import { Link } from "react-router-dom";

const products = [
  {
    id: 1,
    name: "Denim Jacket",
    price: 599,
    slug: "denim-jacket",
    image:
      "https://images.unsplash.com/photo-1591047139829-d91aecb6caea"
  },
  {
    id: 2,
    name: "Casual T-Shirt",
    price: 399,
    slug: "casual-tshirt",
    image:
      "https://images.unsplash.com/photo-1520975928316-56f6d1b24b0f"
  },
  {
    id: 3,
    name: "Hoodie",
    price: 799,
    slug: "hoodie",
    image:
      "https://images.unsplash.com/photo-1618354691373-d851c5c3a990"
  },
  {
    id: 4,
    name: "Summer Shirt",
    price: 499,
    slug: "summer-shirt",
    image:
      "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf"
  }
];

export default function AllProducts() {
  return (
    <div className="max-w-7xl mx-auto p-6">

      {/* PAGE TITLE */}

      <h1 className="text-3xl font-bold mb-8">
        All Products
      </h1>

      {/* PRODUCT GRID */}

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">

        {products.map((product) => (

          <div
            key={product.id}
            className="border rounded-xl p-4 hover:shadow-lg transition"
          >

            <img
              src={product.image}
              className="w-full h-48 object-cover rounded-lg"
            />

            <h2 className="mt-3 font-semibold">
              {product.name}
            </h2>

            <p className="text-gray-600">
              ₹{product.price}
            </p>

            <Link to={`/products/${product.slug}`}>
              <button className="mt-3 w-full bg-black text-white py-2 rounded-lg">
                View Product
              </button>
            </Link>

          </div>

        ))}

      </div>

    </div>
  );
}