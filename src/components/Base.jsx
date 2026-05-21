import { ShoppingCart,Search, Menu } from "lucide-react"

function Base() {
  return (
    <>

      <div className="py-5 m-5 px-8 flex shadow-md items-center justify-between bg-white">
        <div>
          <h1 className="">Producter</h1>
        </div>
        <div className="relative w-64">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={24} />
          <input
            className="border pl-12"
            placeholder="Search"
            type="text"
            name=""
            id=""
          />
        </div>
        <div className="flex justify-around  hidden md:flex gap-6 ">
            <a href="">Home</a>
            <a href="">Products</a>
            <a href="">Blogs</a>
            <a href="">About</a>
          <ShoppingCart size={24} />

        </div>
         <Menu className="md:hidden" size={24} />
      </div>

      <div className="flex">
        <div className="bg-white min-h-screen mx-5  flex flex-col w-80 px-8 py-8 gap-6">
          <a href="">Dashbord</a>
          <a href="">Product</a>
          <a href="">Sales</a>
          <a href="">Email</a>
          <hr />
          <a href="">Settings</a>
          <a href="">User </a>
          <a href="">Logout</a>
          <a href="">Storage Feedback</a>
          <a href="">Feedback</a>
        </div>

       <div className="flex-1 mx-5 p-6 overflow-y-auto bg-white  ">
          <div className="flex justify-between items-center ">
            <h2>Products</h2>
            <button className="bg-gray-700 text-white px-4 py-2 rounded-md">
              Add Products
            </button>
          </div>
          
        </div>


      </div>
    
    </>
  );
}

export default Base;
