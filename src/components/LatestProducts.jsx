import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import api from "../utils/api";

const categories  = ["All", "Men", "Women", "Accessories"];


const LatestProducts = () => {
  const [active, setActive] = useState("All");

  useEffect(()=>{
    const fetchProducts = async()=>{
      try {
        const res= await api.get("/products/all")
        setProducts(res.data.data);
        setLoading(false)
      } catch (error) {
         console.log(error)
         setLoading(false)
      }
    }
    fetchProducts();
  })

  const[products, setProducts]= useState([]);
  const[loading, setLoading] = useState(true);

  const filteredProducts =
    active === "All"
      ? products
      : products.filter((item) => item.category === active);

  return (
    <section className="bg-white/50 text-black py-10 ">
      <div className="max-w-7xl mx-auto px-6 ">

        {/* Heading */}
        <motion.h2
         initial={{opacity: 0, y:30}}
        whileInView={{opacity:1, y:0}}
        transition={{duration:0.8, ease:"easeOut"}}
        viewport={{once:false}}
        className="relative inline-block text-5xl font-light text-gray-700 after:content-[''] after:block after:w-24 after:h[]2px] after:bf-gray-400 after:mt-3 ">
          Latest Products
        </motion.h2>
        

        {/* Category Tabs */}
        <div className="flex justify-center gap-6 mt-8 flex-wrap ">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`px-7 py-2 cursor-pointer rounded border text-sm transition
                ${
                  active === cat
                    ? "bg-black text-white"
                    : "border-gray-300 text-gray-600 hover:bg-gray-100"
                }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {loading && <p className="text-center mt-10">Loading...</p>}

        {/* Product Grid */}
        {!loading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 mt-12 cursor-pointer">
          {filteredProducts.map((item) => (
            <div
              key={item._id}
              className="border rounded-lg p-4 hover:shadow-lg transition"
            >
              <div className="h-40 bg-gray-100 rounded mb-4 flex items-center justify-center text-gray-400">
                Image
              </div>

              <h3 className="font-semibold">{item.name}</h3>
              <p className="text-sm text-gray-500">{item.category}</p>
              <p className="font-bold mt-2">{item.price}</p>

              <button className="mt-4 w-full bg-black text-white py-2 rounded hover:bg-black/90 cursor-pointer">
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      )}

      </div>
    </section>
  );
};

export default LatestProducts;
