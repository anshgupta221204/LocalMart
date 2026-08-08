import { useState } from 'react'

const CustomerBrowse = () => {
  const [searchTerm, setSearchTerm] = useState('')

  const products = [
    {
      id: 1,
      name: 'Vim Bar',
      category: 'Cleaning',
      store: 'ABC General Store',
      rating: '4.5',
      distance: '0.8 km',
      price: 30,
      mrp: 35,
      stock: 50,
      unit: 'piece',
    },
    {
      id: 2,
      name: 'Vim Bar',
      category: 'Cleaning',
      store: 'Shree Mart',
      rating: '4.3',
      distance: '1.2 km',
      price: 32,
      mrp: 35,
      stock: 20,
      unit: 'piece',
    },
    {
      id: 3,
      name: 'Maggi',
      category: 'Food',
      store: 'ABC General Store',
      rating: '4.5',
      distance: '0.8 km',
      price: 14,
      mrp: 15,
      stock: 10,
      unit: 'piece',
    },
    {
      id: 4,
      name: 'Basmati Rice',
      category: 'Rice',
      store: 'Mira Daily Needs',
      rating: '4.6',
      distance: '1.5 km',
      price: 70,
      mrp: 80,
      stock: 0,
      unit: 'kg',
    },
    {
      id: 5,
      name: 'Open Atta',
      category: 'Flour',
      store: 'Shree Mart',
      rating: '4.3',
      distance: '1.2 km',
      price: 45,
      mrp: 50,
      stock: 25,
      unit: 'kg',
    },
  ]

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div>

      {/* Page Header */}
      <div className="mb-8">

        <h1 className="text-3xl font-bold text-gray-900">
          Browse Products
        </h1>

        <p className="text-gray-500 mt-1">
          Find products available at nearby stores
        </p>

      </div>

      {/* Search */}
      <div className="relative mb-8">

        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
          🔍
        </span>

        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search products like Vim, Maggi, Rice..."
          className="w-full bg-white border border-gray-200 rounded-2xl pl-12 pr-4 py-4 outline-none focus:border-[#7c3aed] focus:ring-2 focus:ring-[#7c3aed]/20"
        />

      </div>

      {/* Location */}
      <div className="flex items-center gap-2 mb-6 text-sm text-gray-600">
        <span>📍</span>
        <span>
          Showing stores near Pleasant Park, Mira Road
        </span>
      </div>

      {/* Search Results */}
      {searchTerm && (
        <p className="text-sm text-gray-500 mb-5">
          {filteredProducts.length} product
          {filteredProducts.length !== 1 ? 's' : ''} found
        </p>
      )}

      {/* Products */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">

        {filteredProducts.map((product) => (

          <div
            key={product.id}
            className="bg-white border border-gray-200 rounded-2xl p-6 hover:shadow-md transition"
          >

            {/* Product Icon */}
            <div className="w-12 h-12 rounded-xl bg-[#f3e8ff] flex items-center justify-center text-2xl mb-4">
              📦
            </div>

            {/* Product Name */}
            <h2 className="text-lg font-bold text-gray-900">
              {product.name}
            </h2>

            <p className="text-sm text-gray-500 mt-1">
              {product.category}
            </p>

            {/* Store */}
            <div className="mt-4">

              <p className="text-sm font-semibold text-gray-800">
                {product.store}
              </p>

              <div className="flex items-center gap-2 mt-1 text-sm">

                <span className="text-yellow-600">
                  ⭐ {product.rating}
                </span>

                <span className="text-gray-400">
                  •
                </span>

                <span className="text-gray-500">
                  {product.distance}
                </span>

              </div>

            </div>

            {/* Price */}
            <div className="flex items-center gap-3 mt-5">

              <span className="text-2xl font-bold text-gray-900">
                ₹{product.price}
              </span>

              <span className="text-sm text-gray-400 line-through">
                ₹{product.mrp}
              </span>

              <span className="text-xs font-semibold text-green-600">
                Save ₹{product.mrp - product.price}
              </span>

            </div>

            <p className="text-xs text-gray-500 mt-1">
              per {product.unit}
            </p>

            {/* Stock */}
            <div className="mt-4">

              {product.stock > 0 ? (
                <span className="inline-block px-3 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-700">
                  In Stock
                </span>
              ) : (
                <span className="inline-block px-3 py-1 text-xs font-semibold rounded-full bg-red-100 text-red-700">
                  Out of Stock
                </span>
              )}

            </div>

            {/* Add to Cart */}
            <button
              type="button"
              disabled={product.stock === 0}
              className={`w-full mt-5 py-3 rounded-xl font-semibold transition ${
                product.stock > 0
                  ? 'bg-[#7c3aed] text-white hover:bg-[#6d28d9]'
                  : 'bg-gray-200 text-gray-400 cursor-not-allowed'
              }`}
            >
              {product.stock > 0 ? 'Add to Cart' : 'Out of Stock'}
            </button>

          </div>

        ))}

      </div>

      {/* No Results */}
      {filteredProducts.length === 0 && (
        <div className="bg-white border border-gray-200 rounded-2xl p-10 text-center">

          <div className="text-4xl mb-4">
            🔍
          </div>

          <h2 className="text-lg font-bold text-gray-900">
            No products found
          </h2>

          <p className="text-sm text-gray-500 mt-2">
            Try searching for another product.
          </p>

        </div>
      )}

    </div>
  )
}

export default CustomerBrowse