import { Search } from "lucide-react";
import ProductCard from "./ProductCard";  // ← add this

function ProductTop() {
const products = [
  { 
    id: 1, 
    name: "Wireless Headphones", 
    price: 49.99, 
    description: "Noise cancelling over-ear headphones", 
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&h=200&fit=crop" 
  },
  { 
    id: 2, 
    name: "Mechanical Keyboard", 
    price: 89.99, 
    description: "RGB backlit mechanical keyboard", 
    image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=300&h=200&fit=crop" 
  },
  { 
    id: 3, 
    name: "USB-C Hub", 
    price: 29.99, 
    description: "7-in-1 multiport adapter", 
    image: "https://images.unsplash.com/photo-1625723044792-44de16ccb4e9?w=300&h=200&fit=crop" 
  },
  { 
    id: 4, 
    name: "Webcam HD", 
    price: 59.99, 
    description: "1080p HD webcam with mic", 
    image: "https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=300&h=200&fit=crop" 
  },
  { 
    id: 5, 
    name: "Mouse Pad XL", 
    price: 19.99, 
    description: "Extra large desk mat", 
    image: "https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=300&h=200&fit=crop" 
  },
  { 
    id: 6, 
    name: "LED Desk Lamp", 
    price: 34.99, 
    description: "Adjustable brightness lamp", 
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=300&h=200&fit=crop" 
  },
]

  return (
    <div className="flex">
      {/* Sidebar */}
      <div className="bg-white min-h-screen mx-5 hidden md:flex flex-col w-80 px-8 py-8 gap-6">
        <a href="">Dashboard</a>
        <a href="">Product</a>
        <a href="">Sales</a>
        <a href="">Email</a>
        <hr />
        <a href="">Settings</a>
        <a href="">User</a>
        <a href="">Logout</a>
        <a href="">Feedback</a>
      </div>

      {/* Main content */}
      <div className="flex-1 mx-5 p-6 overflow-y-auto bg-white">
        <div className="flex justify-between items-center">
          <h2 className="text-4xl">Products</h2>
          <button className="bg-gray-700 hover:bg-gray-500 text-white px-4 py-2 rounded-md">
            Add Products
          </button>
        </div>

        {/* Filter bar */}
        <div className="flex gap-5 m-4 w-full justify-between px-2">
          <div className="bg-gray-200">
            <button className="bg-white px-8 m-1 rounded-xl">All</button>
            <button className="bg-white px-5 m-1 rounded-xl">Available</button>
            <button className="bg-white px-5 m-1 rounded-xl">Unavailable</button>
          </div>
          <div className="flex items-center gap-6">
            <button>Tables</button>
            <button>Columns</button>
            <button>Filter</button>
            <div className="relative flex items-center border rounded-md px-2">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input className="pl-10 outline-none" placeholder="Search" type="text" />
            </div>
          </div>
        </div>

        {/* ✅ Product grid goes HERE */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-4">
          {products.map(product => (
            <ProductCard key={product.id} {...product} />
          ))}
        </div>

      </div>
    </div>
  );
}

export default ProductTop;