import { useState } from 'react'

const RetailerProducts = () => {
  const [showAddProduct, setShowAddProduct] = useState(false)
  const [addProductType, setAddProductType] = useState('')

  const products = [
    {
      id: 1,
      name: 'Vim Bar',
      category: 'Cleaning',
      mrp: 35,
      sellingPrice: 30,
      stock: 50,
      unit: 'piece',
    },
    {
      id: 2,
      name: 'Maggi',
      category: 'Food',
      mrp: 15,
      sellingPrice: 14,
      stock: 20,
      unit: 'piece',
    },
    {
      id: 3,
      name: 'Basmati Rice',
      category: 'Rice',
      mrp: 80,
      sellingPrice: 70,
      stock: 0,
      unit: 'kg',
    },
  ]

  return (
    <div>

      {/* Page Header */}
      <div className="flex items-center justify-between mb-8">

        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            My Products
          </h1>

          <p className="text-gray-500 mt-1">
            Manage the products available in your shop
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowAddProduct(true)}
          className="bg-[#7c3aed] text-white px-5 py-3 rounded-xl font-semibold hover:bg-[#6d28d9] transition"
        >
          + Add Product
        </button>

      </div>

      {/* Add Product Section */}
      {showAddProduct && (
        <div className="bg-white border border-gray-200 rounded-2xl p-6 mb-8">

          <div className="flex items-center justify-between mb-6">

            <div>
              <h2 className="text-xl font-bold text-gray-900">
                Add Product
              </h2>

              <p className="text-sm text-gray-500 mt-1">
                Choose how you want to add a product
              </p>
            </div>

            <button
              type="button"
              onClick={() => {
                setShowAddProduct(false)
                setAddProductType('')
              }}
              className="text-gray-500 hover:text-gray-900 text-xl"
            >
              ✕
            </button>

          </div>

          {/* Product Type Selection */}
          {!addProductType && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

              <button
                type="button"
                onClick={() => setAddProductType('catalogue')}
                className="border border-gray-200 rounded-2xl p-6 text-left hover:border-[#7c3aed] hover:bg-[#faf7ff] transition"
              >
                <div className="text-3xl mb-4">
                  📦
                </div>

                <h3 className="text-lg font-bold text-gray-900">
                  LocalMart Catalogue
                </h3>

                <p className="text-sm text-gray-500 mt-2">
                  Search and add a product from the LocalMart master catalogue.
                </p>
              </button>

              <button
                type="button"
                onClick={() => setAddProductType('custom')}
                className="border border-gray-200 rounded-2xl p-6 text-left hover:border-[#7c3aed] hover:bg-[#faf7ff] transition"
              >
                <div className="text-3xl mb-4">
                  ✏️
                </div>

                <h3 className="text-lg font-bold text-gray-900">
                  Add Custom Product
                </h3>

                <p className="text-sm text-gray-500 mt-2">
                  Add a product that is not available in the LocalMart catalogue.
                </p>
              </button>

            </div>
          )}

          {/* Catalogue Product */}
          {addProductType === 'catalogue' && (
            <div>

              <button
                type="button"
                onClick={() => setAddProductType('')}
                className="text-sm text-[#7c3aed] font-semibold mb-5"
              >
                ← Back
              </button>

              <label className="block text-sm font-medium text-gray-700 mb-2">
                Search LocalMart Catalogue
              </label>

              <input
                type="text"
                placeholder="Search product e.g. Vim, Maggi..."
                className="w-full px-4 py-3 border border-gray-300 rounded-xl outline-none focus:border-[#7c3aed] focus:ring-2 focus:ring-[#7c3aed]/20"
              />

              <div className="mt-5 border border-gray-200 rounded-xl p-5">

                <div className="flex items-center justify-between">

                  <div>
                    <h3 className="font-bold text-gray-900">
                      Vim Bar
                    </h3>

                    <p className="text-sm text-gray-500 mt-1">
                      Cleaning • MRP ₹35
                    </p>
                  </div>

                  <button
                    type="button"
                    className="bg-[#7c3aed] text-white px-4 py-2 rounded-lg font-semibold hover:bg-[#6d28d9] transition"
                  >
                    Select
                  </button>

                </div>

              </div>

            </div>
          )}

          {/* Custom Product */}
          {addProductType === 'custom' && (
            <div>

              <button
                type="button"
                onClick={() => setAddProductType('')}
                className="text-sm text-[#7c3aed] font-semibold mb-5"
              >
                ← Back
              </button>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                {/* Product Name */}
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Product Name
                  </label>

                  <input
                    type="text"
                    placeholder="Example: Open Basmati Rice"
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl outline-none focus:border-[#7c3aed] focus:ring-2 focus:ring-[#7c3aed]/20"
                  />
                </div>

                {/* Category */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Category
                  </label>

                  <input
                    type="text"
                    placeholder="Example: Rice"
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl outline-none focus:border-[#7c3aed] focus:ring-2 focus:ring-[#7c3aed]/20"
                  />
                </div>

                {/* Unit */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Unit
                  </label>

                  <select
                    defaultValue="piece"
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl outline-none focus:border-[#7c3aed]"
                  >
                    <option value="piece">Piece</option>
                    <option value="kg">Kilogram (kg)</option>
                    <option value="g">Gram (g)</option>
                    <option value="litre">Litre</option>
                    <option value="ml">Millilitre (ml)</option>
                    <option value="packet">Packet</option>
                    <option value="dozen">Dozen</option>
                  </select>
                </div>

                {/* MRP */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    MRP
                  </label>

                  <input
                    type="number"
                    placeholder="Enter MRP"
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl outline-none focus:border-[#7c3aed]"
                  />
                </div>

                {/* Selling Price */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Selling Price
                  </label>

                  <input
                    type="number"
                    placeholder="Enter selling price"
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl outline-none focus:border-[#7c3aed]"
                  />
                </div>

                {/* Stock */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Available Stock
                  </label>

                  <input
                    type="number"
                    placeholder="Enter stock quantity"
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl outline-none focus:border-[#7c3aed]"
                  />
                </div>

              </div>

              <button
                type="button"
                className="w-full mt-6 bg-[#7c3aed] text-white py-3 rounded-xl font-semibold hover:bg-[#6d28d9] transition"
              >
                Add Product
              </button>

            </div>
          )}

        </div>
      )}

      {/* Products Table */}
      <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden">

        <div className="p-6 border-b border-gray-200">
          <h2 className="text-lg font-bold text-gray-900">
            Products in Your Shop
          </h2>

          <p className="text-sm text-gray-500 mt-1">
            Manage price, stock and availability
          </p>
        </div>

        <div className="overflow-x-auto">

          <table className="w-full">

            <thead className="bg-gray-50">

              <tr>
                <th className="text-left px-6 py-4 text-sm font-semibold text-gray-600">
                  Product
                </th>

                <th className="text-left px-6 py-4 text-sm font-semibold text-gray-600">
                  MRP
                </th>

                <th className="text-left px-6 py-4 text-sm font-semibold text-gray-600">
                  Selling Price
                </th>

                <th className="text-left px-6 py-4 text-sm font-semibold text-gray-600">
                  Stock
                </th>

                <th className="text-left px-6 py-4 text-sm font-semibold text-gray-600">
                  Status
                </th>

                <th className="text-right px-6 py-4 text-sm font-semibold text-gray-600">
                  Actions
                </th>
              </tr>

            </thead>

            <tbody className="divide-y divide-gray-200">

              {products.map((product) => (

                <tr key={product.id}>

                  <td className="px-6 py-5">

                    <p className="font-semibold text-gray-900">
                      {product.name}
                    </p>

                    <p className="text-sm text-gray-500 mt-1">
                      {product.category}
                    </p>

                  </td>

                  <td className="px-6 py-5 text-gray-700">
                    ₹{product.mrp}
                  </td>

                  <td className="px-6 py-5 font-semibold text-gray-900">
                    ₹{product.sellingPrice}
                  </td>

                  <td className="px-6 py-5 text-gray-700">
                    {product.stock} {product.unit}
                  </td>

                  <td className="px-6 py-5">

                    {product.stock > 0 ? (
                      <span className="inline-block px-3 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-700">
                        In Stock
                      </span>
                    ) : (
                      <span className="inline-block px-3 py-1 text-xs font-semibold rounded-full bg-red-100 text-red-700">
                        Out of Stock
                      </span>
                    )}

                  </td>

                  <td className="px-6 py-5">

                    <div className="flex justify-end gap-2">

                      <button
                        type="button"
                        className="px-3 py-2 text-sm font-semibold text-[#7c3aed] border border-[#7c3aed] rounded-lg hover:bg-[#f3e8ff] transition"
                      >
                        Edit
                      </button>

                      <button
                        type="button"
                        className="px-3 py-2 text-sm font-semibold text-red-500 border border-red-200 rounded-lg hover:bg-red-50 transition"
                      >
                        Delete
                      </button>

                    </div>

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      </div>

    </div>
  )
}

export default RetailerProducts