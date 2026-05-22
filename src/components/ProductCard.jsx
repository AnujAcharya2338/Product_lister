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
        <span className="font-bold text-gray-700">${price}</span>
        <button className="bg-gray-900 hover:bg-gray-500 text-white px-3 py-1 rounded-md text-sm transition">
          Add to Cart
        </button>
      </div>
    </div>
  )
}

export default ProductCard