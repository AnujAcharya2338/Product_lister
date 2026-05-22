function ProductCard({ name, price, description, image }) {
  return (
    <div className="border rounded-xl p-4 flex flex-col gap-3 shadow-sm hover:shadow-md transition">
      <img
        src={image}
        alt={name}
        className="rounded-lg w-full object-cover h-48 bg-gray-100"
      />
      <h3 className="font-semibold text-lg">{name}</h3>
      <p className="text-gray-500 text-sm">{description}</p>
      <div className="flex justify-between items-center mt-auto">
        <span className="font-bold text-blue-600">${price}</span>
        <button className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded-md text-sm transition">
          Add to Cart
        </button>
      </div>
    </div>
  )
}

export default ProductCard