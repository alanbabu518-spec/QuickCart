import { FaStar, FaHeart, FaShoppingCart, FaTruck, FaRupeeSign } from "react-icons/fa";
import Navbar from "../components/Navbar";
import { useParams } from "react-router-dom";
import products from "../data/product";
import {ToastContainer,toast} from "react-toastify"

function ProductDetails() {

    const {id} = useParams()
    const product = products.find(
        (item) => item.id === Number(id)
    )

    const handleAddToCart = () =>{
      let cart = JSON.parse(localStorage.getItem("cart")) || [];

      const existingItem = cart.find(
        (item) => item.id === product.id
      )

      if(existingItem){
        toast.warning("This product already exist in cart")
        return
      }
      cart.push(product)
      localStorage.setItem("cart",JSON.stringify(cart))
      toast.success("Product Added to Cart")
    }

  return (
    <>
    <Navbar />
    <div className="bg-gray-100 min-h-screen py-4">
      <div className="max-w-8xl mx-auto bg-white rounded-3xl shadow-lg p-8">
        <div className="grid lg:grid-cols-2 gap-10">
          <div className="bg-gray-100 rounded-2xl flex justify-center items-center p-4">
            <img
              src={product.image}
              alt="Apple Watch"
              className="w-full max-w-md object-contain hover:scale-105 transition duration-300"
            />
          </div>
          <div>

            <span className="text-blue-600 font-semibold uppercase">
              {product.name}
            </span>

            <h1 className="text-4xl font-bold mt-3">
              {product.name}
            </h1>

            <div className="flex items-center gap-2 mt-4">
              <div className="flex text-yellow-500">
                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />
              </div>

              <span className="text-gray-500">
                (4.9 • 120 Reviews)
              </span>
            </div>

            <div className="flex items-center gap-4 mt-6">

              <h2 className="flex items-center text-4xl font-bold text-blue-600">
                <FaRupeeSign /> {product.price}
              </h2>

              <span className="flex items-center text-xl text-gray-400 line-through">
                <FaRupeeSign /> {product.og_price}
              </span>

              <span className="bg-green-100 text-green-600 px-3 py-1 rounded-full text-sm">
                15% OFF
              </span>

            </div>

            <p className="mt-8 text-gray-600 leading-8">
              Apple Watch Series 9 features an Always-On Retina display,
              advanced health monitoring, GPS, water resistance,
              fast charging, and seamless connectivity with your iPhone.
            </p>

            <div className="mt-6 flex items-center gap-3">
              <span className="text-green-600 font-semibold">
                ● In Stock
              </span>

              <div className="flex items-center gap-2 text-gray-500">
                <FaTruck />
                <span>Free Delivery</span>
              </div>
            </div>

            <div className="flex gap-4 mt-10">

              <button onClick={handleAddToCart} className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-xl font-semibold flex justify-center items-center gap-3 transition">
                <FaShoppingCart />
                Add to Cart
              </button>

              <button className="px-8 border-2 border-red-500 text-red-500 hover:bg-red-500 hover:text-white rounded-xl transition flex items-center justify-center">
                <FaHeart size={22} />
              </button>

            </div>

            <div className="grid grid-cols-2 gap-4 mt-10">

              <div className="bg-gray-100 p-4 rounded-xl">
                <h3 className="font-semibold">
                  Brand
                </h3>

                <p className="text-gray-500">
                  Apple
                </p>
              </div>

              <div className="bg-gray-100 p-4 rounded-xl">
                <h3 className="font-semibold">
                  Category
                </h3>

                <p className="text-gray-500">
                  Smart Watch
                </p>
              </div>

              <div className="bg-gray-100 p-4 rounded-xl">
                <h3 className="font-semibold">
                  Warranty
                </h3>

                <p className="text-gray-500">
                  1 Year
                </p>
              </div>

              <div className="bg-gray-100 p-4 rounded-xl">
                <h3 className="font-semibold">
                  Delivery
                </h3>

                <p className="text-gray-500">
                  2-4 Days
                </p>
              </div>

            </div>

          </div>

        </div>

      </div>
    </div>
    </>
  );
}

export default ProductDetails;