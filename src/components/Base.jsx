import { ShoppingCart, Search, Menu } from "lucide-react";

function Base() {
  return (
    <>
      <div className="py-5 m-5 px-8 flex shadow-md items-center justify-between bg-white">
        <div>
          <h1 className="">Producter</h1>
        </div>
        <div className="relative w-64">
          <Search
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            size={24}
          />
          <input
            className="border pl-12"
            placeholder="Search"
            type="text"
            name=""
            id=""
          />
        </div>
        <div className="items-center hidden md:flex gap-6 ">
          <a href="">Home</a>
          <a href="">Products</a>
          <a href="">Blogs</a>
          <a href="">About</a>
          <ShoppingCart size={24} />
        </div>
        <Menu className="md:hidden" size={24} />
      </div>

      

      
    </>
  );
}

export default Base;
