import { useState } from "react"
import {FaStar,FaRupeeSign} from 'react-icons/fa'
import { Link } from "react-router-dom"
import ProductDetails from "../pages/ProductDetails"

function ProductCard({product}){

  return (
  <div className="bg-white rounded-2xl shadow-md hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 overflow-hidden border border-gray-200 w-full max-w-[260px] mx-auto mt-5">

    <div className="bg-gray-100 h-44 flex items-center justify-center p-4">
      <img
        src={product.image}
        alt={product.name}
        className="h-36 object-contain transition-transform duration-300 hover:scale-105"
      />
    </div>

    <div className="p-4">
      <div className="flex items-center gap-1 text-sm text-gray-500 mb-2">
        <FaStar className="text-yellow-400" />
        <FaStar className="text-yellow-400" />
        <FaStar className="text-yellow-400" />
        <FaStar className="text-yellow-400" />
        <FaStar  />
        <span>4.8</span>
      </div>

     
      <h3 className="font-semibold text-gray-800 text-sm line-clamp-2 min-h-[40px]">
        {product.name}
      </h3>


      <div className="flex items-center gap-2 mt-3">
        <span className="flex items-center text-xl font-bold text-blue-600">
          <FaRupeeSign className="text-sm" />
          {product.price}
        </span>

        <span className="flex items-center text-sm text-gray-400 line-through">
          <FaRupeeSign className="text-xs" />
          {product.og_price}
        </span>
      </div>

      <Link to={`/products/${product.id}`}>
        <button className="mt-4 w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg text-sm font-medium transition-all duration-300">
          View Details
        </button>
      </Link>

    </div>
  </div>
);
}

export  default ProductCard