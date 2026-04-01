import { useState } from "react";

const initialCart = [
  {
    id: 1,
    name: "Denim Jacket",
    price: 599,
    size: "M",
    color: "Black",
    quantity: 1,
    image:
      "https://images.unsplash.com/photo-1591047139829-d91aecb6caea"
  },
  {
    id: 2,
    name: "Casual T-Shirt",
    price: 399,
    size: "L",
    color: "White",
    quantity: 2,
    image:
      "https://images.unsplash.com/photo-1520975928316-56f6d1b24b0f"
  }
];

export default function Cart() {

  const [cartItems, setCartItems] = useState(initialCart);

  const updateQuantity = (id, type) => {
    setCartItems(items =>
      items.map(item => {
        if (item.id === id) {
          if (type === "inc") item.quantity += 1;
          if (type === "dec" && item.quantity > 1) item.quantity -= 1;
        }
        return item;
      })
    );
  };

  const removeItem = (id) => {
    setCartItems(items => items.filter(item => item.id !== id));
  };

  const subtotal = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  return (
    <div className="max-w-6xl mx-auto p-6">

      <h1 className="text-3xl font-bold mb-8">Your Cart</h1>

      <div className="grid md:grid-cols-3 gap-10">

        {/* CART ITEMS */}

        <div className="md:col-span-2 space-y-6">

          {cartItems.map(item => (

            <div
              key={item.id}
              className="flex gap-6 border p-4 rounded-xl"
            >

              <img
                src={item.image}
                className="w-28 h-28 object-cover rounded-lg"
              />

              <div className="flex-1">

                <h2 className="font-semibold text-lg">
                  {item.name}
                </h2>

                <p className="text-sm text-gray-500">
                  Size: {item.size} | Color: {item.color}
                </p>

                <p className="font-semibold mt-2">
                  ₹{item.price}
                </p>

                {/* QUANTITY */}

                <div className="flex items-center gap-3 mt-3">

                  <button
                    onClick={() => updateQuantity(item.id, "dec")}
                    className="border px-2 py-1"
                  >
                    -
                  </button>

                  <span>{item.quantity}</span>

                  <button
                    onClick={() => updateQuantity(item.id, "inc")}
                    className="border px-2 py-1"
                  >
                    +
                  </button>

                </div>

                <button
                  onClick={() => removeItem(item.id)}
                  className="text-red-500 text-sm mt-2"
                >
                  Remove
                </button>

              </div>

            </div>

          ))}

        </div>


        {/* ORDER SUMMARY */}

        <div className="border p-6 rounded-xl h-fit">

          <h2 className="text-xl font-semibold mb-4">
            Order Summary
          </h2>

          <div className="flex justify-between mb-3">
            <span>Subtotal</span>
            <span>₹{subtotal}</span>
          </div>

          <div className="flex justify-between mb-3">
            <span>Delivery</span>
            <span>Free</span>
          </div>

          <div className="flex justify-between font-semibold text-lg border-t pt-3">
            <span>Total</span>
            <span>₹{subtotal}</span>
          </div>

          <button className="w-full bg-black text-white py-3 rounded-xl mt-6">
            Checkout
          </button>

        </div>

      </div>

    </div>
  );
}