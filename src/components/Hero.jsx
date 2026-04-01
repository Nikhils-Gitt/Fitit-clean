import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
const Hero = () => {
  return (
    <section className="bg-black/85 text-white shadow-2xl">
      <div className="max-w-7xl mx-auto px-6 py-24  flex flex-col items-center text-center ">

        {/* Small tag */}
        <span className="mb-4 px-4 py-1 text-sm rounded-full border border-gray-600 text-gray-300 ">
          Fast Fashion • Fast Delivery
        </span>

        {/* Heading */}
        <motion.h1
        initial={{opacity: 0, y:30}}
        whileInView={{opacity:1, y:0}}
        transition={{duration:1, ease:"easeOut"}}
        viewport={{once:false}}
        className="text-4xl md:text-5xl font-bold leading-tight">
          Get Your Style Delivered <br />
          <span className="text-white">Within <span className="text-red-500"
          >30 Minutes</span></span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p 
        initial={{opacity: 0, y:20}}
        animate={{opacity:1, y:0}}
        transition={{duration:1, delay:0.3}}
        className="mt-6 text-lg max-w-2xl text-gray-400">
          Trendy clothes delivered straight to your doorstep.
          Simple. Fast. Reliable.
        </motion.p>

        {/* Buttons */}
        <div className="mt-10 flex gap-5">
          <Link
            to="/AllProducts"
            className="bg-white text-black px-8 py-3 rounded-full font-semibold hover:bg-gray-200 transition"
          >
            Shop Now
          </Link>

          <Link
            to="/about"
            className="border border-gray-500 px-8 py-3 rounded-full font-semibold text-gray-300 hover:bg-white hover:text-black transition"
          >
            Learn More
          </Link>
          
        </div>
        <div className="mt-5">
          <form  className='flex justify-between max-w-lg max-sm:scale-75 mx-auto border border-gray-300 bg-white/90 rounded overflow-hidden '>
  <input  type="text" placeholder='Search for Products...' required  className='w-2xl pl-4 outline-none placeholder:text-black/50 text-black/80 '/>
  <button className='bg-primary text- gray  px-8 py-2 m-1.5 rounded hover:scale-105 transition-all cursor-pointer bg-black/80' type='submit'>Search</button>
</form>
</div>

      </div>
    </section>
  );
};

export default Hero;
