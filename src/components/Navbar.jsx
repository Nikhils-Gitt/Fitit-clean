import { useState } from "react";
import { FaShoppingCart } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const {user, logout}= useAuth();
  const [active, setActive] = useState("home");
const navigate = useNavigate();

  const linkClass = (name) =>
    `cursor-pointer px-4 py-2 rounded-md transition ${
      active === name
        ? "bg-white text-black"
        : "text-white hover:bg-white/20"
    }`;
    
  return (
    <nav className="bg-black/85 px-8 py-4 flex items-center justify-between  shadow-md">
      <div className="max-w-7xl  flex items-center justify-between px-5 py-4">
    <div  className="flex items-center gap-3"> 
      <img className="w-12 h-12 object-cover rounded-full cursor-pointer hover:scale-110 transition-transform duration-300 " src="/favicon.ico.jpg" alt="" />
    </div>
    <div className="flex flex-col leading-tight ml-2">
      <h1 className="text-white text-2xl font-bold">FIT.IT</h1>
      <p className="text-sm md:text-sm text-white font-bold">Fast Fashion, Faster Delivery</p>
      {user && (
  <h3 className="text-white font-semibold text-lg tracking-wide">Welcome,<span className="text-yellow-400"> {user.displayName}</span></h3>)}
    </div>
      
</div>

      {/* Links */}
      <ul className="flex gap-6">
        <li
          className={linkClass("home")}>
         <Link to="/" onClick={() => setActive("home")}>
          Home
          </Link>
        </li>
        <li
          className={linkClass("products")}>
         <Link to="/AllProducts" onClick={() => setActive("products")}
        >
          Products
          </Link>
        </li> 
         <li
          className={linkClass("new arrivals")}>
         <Link to={"/NewArrivals"} onClick={() => setActive("new arrivals")}
        >
          New Arrivals
          </Link>
        </li>
        <li
          className={linkClass("/about")}>
         <Link to ="/about" onClick={() => setActive("/about")}>
          About
          </Link>
        </li>
      </ul>
{/*Cart Icon */ }
<div className="flex gap-8 items-center">
<Link to="/cart" className="relative">
<FaShoppingCart className=" text-2xl text-white hover:text-gray-200"/></Link>
      {/* Login Button */}
    {user ? (
      <button
      onClick={()=>{
        logout();
        navigate("/");
      }}
      className="bg-red-500 text-white px-4 py-2 rounded-md hover:bg-red-600 transition">
        Logout
      </button>
    ) : ( 
      <Link to="/auth"
       className="bg-white text-black/85 px-4 py-2 rounded-md hover:bg-gray-200 transition"
       >
Login
      </Link>
    )}
      </div>
    </nav>
  );
};

export default Navbar;
