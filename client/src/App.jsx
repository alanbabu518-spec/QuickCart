import Navbar from "./components/Navbar"
import { Route,Router, Routes } from "react-router-dom"
import Home from "./pages/Home"
import Register from "./pages/RegisterPage"
import Login from "./pages/LoginPage"
import { ToastContainer } from "react-toastify"
import CartPage from "./pages/CartPage"
import ProductDetails from "./pages/ProductDetails"
import products from "./data/product"


function App() {
  return (
    <>
     <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/Login" element={<Login/>}/>
      <Route path="/Register" element={<Register/>}/>
      <Route path="/CartPage" element={<CartPage />} />
      <Route path="/ProductDetails" element={<ProductDetails />} />
      <Route path="/products/:id" element={<ProductDetails />} />
     </Routes>
     <ToastContainer position="top-center" />
    </>
  )
}

export default App
