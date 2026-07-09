import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import { useState,useEffect } from "react";
import { FaRupeeSign } from "react-icons/fa";


function CartPage({product}){
  
  const [cartItems,setCartItems] = useState([])

   useEffect(()=>{
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    setCartItems(cart);
  },[])

  const totalPrice = cartItems.reduce (
    (sum,item) => sum + 799+ item.price,0
  )

  const removeFromCart = (id)=>{
    const updatedCart = cartItems.filter((item)=>item.id !==id);
    setCartItems(updatedCart)
    localStorage.setItem("cart",JSON.stringify(updatedCart));
  }

    return(
        <>
        <Navbar />
        <div className="container mx-auto mt-10 px-4">
      <div className="sm:flex shadow-md my-10">

        <div className="w-full sm:w-3/4 bg-white px-10 py-10">

          <div className="flex justify-between border-b pb-8">
            <h1 className="font-semibold text-2xl">Shopping Cart</h1>
            <h2 className="font-semibold text-2xl">{cartItems.length}items</h2>
          </div>

          {cartItems.map((item) => (
            <div
              key={item.id}
              className="md:flex items-center py-8 border-t border-gray-200"
            >
              <div className="md:w-1/4 w-full">
                <img
                  src={item.image}
                  alt="Product"
                  className="w-full rounded-lg"
                />
              </div>

              <div className="md:w-3/4 md:pl-6 mt-4 md:mt-0">
                <p className="text-xs text-gray-500">RF293</p>

                <div className="flex justify-between items-center mt-2">
                  <h3 className="font-bold text-lg">
                   {item.name}
                  </h3>

                  <select className="border rounded px-2 py-1">
                    <option>01</option>
                    <option>02</option>
                    <option>03</option>
                  </select>
                </div>

                <p className="text-sm text-gray-500 mt-2">
                  Height: 10 inches
                </p>

                <p className="text-sm text-gray-500 mt-1">
                  Color: Black
                </p>

                <p className="text-sm text-gray-500 mt-1">
                  Composition: 100% calf leather
                </p>

                <div className="flex justify-between items-center mt-5">
                  <div className="flex gap-5">
                    <button className="text-sm underline text-gray-700">
                      Add to Favorites
                    </button>

                    <button onClick={()=>removeFromCart(item.id)} className="text-sm underline text-red-500">
                      Remove
                    </button>
                  </div>

                  <p className="font-bold text-lg">{item.price}</p>
                </div>
              </div>
            </div>
          ))}

          <Link to="/" className="flex items-center mt-10 text-blue-600 font-semibold">
            <svg
              className="w-4 mr-2 fill-current"
              viewBox="0 0 448 512"
            >
              <path d="M134.059 296H436c6.627 0 12-5.373 12-12v-56c0-6.627-5.373-12-12-12H134.059v-46.059c0-21.382-25.851-32.09-40.971-16.971L7.029 239.029c-9.373 9.373-9.373 24.569 0 33.941l86.059 86.059c15.119 15.119 40.971 4.411 40.971-16.971V296z" />
            </svg>

            Continue Shopping
          </Link>
        </div>

        <div className="w-full sm:w-1/4 bg-gray-50 px-8 py-10">

          <h2 className="text-2xl font-semibold border-b pb-8">
            Order Summary
          </h2>

          <div className="flex justify-between mt-8">
            <span>{cartItems.length}items</span>
            <span><FaRupeeSign /> {totalPrice}</span>
          </div>

          <div className="mt-8">
            <label className="font-medium text-sm uppercase">
              Shipping
            </label>

            <select className="w-full mt-2 border rounded p-2">
              <option>Standard Shipping - 799 </option>
            </select>
          </div>

          <div className="mt-8">
            <label
              htmlFor="promo"
              className="font-medium text-sm uppercase"
            >
              Promo Code
            </label>

            <input
              id="promo"
              type="text"
              placeholder="Enter your code"
              className="border rounded w-full p-2 mt-2"
            />
          </div>

          <button className="mt-4 w-full bg-red-500 hover:bg-red-600 text-white py-2 rounded">
            Apply
          </button>

          <div className="border-t mt-8 pt-6">

            <div className="flex justify-between font-semibold">
              <span>Total</span>
              <span><FaRupeeSign />{totalPrice}</span>
            </div>

            <button className="w-full mt-6 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold">
              Checkout
            </button>

          </div>
        </div>

      </div>
    </div>
     </>
  );
};


export default CartPage