
import { Route,Routes } from "react-router-dom"
import {Home } from "./pages/Home"
import {About } from "./pages/About"
import {Navbar } from "./components/Navbar"
import {Store } from "./pages/Store"
import { ShoppingCartProvider } from "./context/shoppingCartContext"
 function App() {
  return (
    <ShoppingCartProvider>
<div className="mb-4 ">
<Navbar/>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/store" element={<Store />} />
      </Routes>
</div>
</ShoppingCartProvider>
  )
     
}

export default App
