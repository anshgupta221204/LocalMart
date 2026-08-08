import { useNavigate } from 'react-router-dom'

const CustomerHome = () => {
  const navigate = useNavigate()

  const nearbyStores = [
    {
      id: 1,
      name: 'ABC General Store',
      rating: '4.5',
      distance: '0.8 km',
      products: 120,
    },
    {
      id: 2,
      name: 'Shree Mart',
      rating: '4.3',
      distance: '1.2 km',
      products: 95,
    },
    {
      id: 3,
      name: 'Mira Daily Needs',
      rating: '4.6',
      distance: '1.5 km',
      products: 150,
    },
  ]

  return (
    <div>

      {/* Welcome Section */}
      <div className="mb-8">
        <p className="text-gray-500 text-sm">
          Welcome back 👋
        </p>

        <h1 className="text-3xl font-bold text-gray-900 mt-1">
          Ansh
        </h1>

        {/* Customer Locality */}
        <div className="flex items-center gap-2 mt-3 text-gray-600">
          <span>📍</span>

          <span className="text-sm">
            Pleasant Park, Mira Road
          </span>
        </div>
      </div>

      {/* Search */}
      <div className="mb-8">

        <div className="relative">

          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
            🔍
          </span>

          <input
            type="text"
            placeholder="Search products or stores..."
            onClick={() => navigate('/customer/browse')}
            readOnly
            className="w-full bg-white border border-gray-200 rounded-2xl pl-12 pr-4 py-4 outline-none cursor-pointer hover:border-[#7c3aed] focus:border-[#7c3aed] transition"
          />

        </div>

      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">

        <button
          type="button"
          onClick={() => navigate('/customer/browse')}
          className="bg-white border border-gray-200 rounded-2xl p-5 text-left hover:border-[#7c3aed] hover:shadow-sm transition"
        >
          <div className="text-2xl mb-3">
            🔍
          </div>

          <h2 className="font-bold text-gray-900">
            Browse Products
          </h2>

          <p className="text-sm text-gray-500 mt-1">
            Find products available nearby
          </p>
        </button>

        <button
          type="button"
          onClick={() => navigate('/customer/cart')}
          className="bg-white border border-gray-200 rounded-2xl p-5 text-left hover:border-[#7c3aed] hover:shadow-sm transition"
        >
          <div className="text-2xl mb-3">
            🛒
          </div>

          <h2 className="font-bold text-gray-900">
            My Cart
          </h2>

          <p className="text-sm text-gray-500 mt-1">
            View products you've added
          </p>
        </button>

        <button
          type="button"
          onClick={() => navigate('/customer/orders')}
          className="bg-white border border-gray-200 rounded-2xl p-5 text-left hover:border-[#7c3aed] hover:shadow-sm transition"
        >
          <div className="text-2xl mb-3">
            📦
          </div>

          <h2 className="font-bold text-gray-900">
            My Orders
          </h2>

          <p className="text-sm text-gray-500 mt-1">
            Track your recent orders
          </p>
        </button>

      </div>

      {/* Nearby Stores */}
      <div>

        <div className="flex items-center justify-between mb-5">

          <div>
            <h2 className="text-xl font-bold text-gray-900">
              Nearby Stores
            </h2>

            <p className="text-sm text-gray-500 mt-1">
              Stores available around your locality
            </p>
          </div>

          <button
            type="button"
            onClick={() => navigate('/customer/browse')}
            className="text-sm font-semibold text-[#7c3aed] hover:text-[#6d28d9]"
          >
            View All
          </button>

        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">

          {nearbyStores.map((store) => (

            <div
              key={store.id}
              className="bg-white border border-gray-200 rounded-2xl p-6 hover:shadow-md hover:border-[#d8b4fe] transition"
            >

              {/* Store Icon */}
              <div className="w-12 h-12 rounded-xl bg-[#f3e8ff] flex items-center justify-center text-2xl mb-4">
                🏪
              </div>

              <h3 className="text-lg font-bold text-gray-900">
                {store.name}
              </h3>

              <div className="flex items-center gap-3 mt-2 text-sm">

                <span className="text-yellow-600 font-semibold">
                  ⭐ {store.rating}
                </span>

                <span className="text-gray-400">
                  •
                </span>

                <span className="text-gray-500">
                  {store.distance}
                </span>

              </div>

              <p className="text-sm text-gray-500 mt-3">
                {store.products} products available
              </p>

              <button
                type="button"
                className="w-full mt-5 py-2.5 rounded-xl border border-[#7c3aed] text-[#7c3aed] font-semibold hover:bg-[#7c3aed] hover:text-white transition"
              >
                View Store
              </button>

            </div>

          ))}

        </div>

      </div>

    </div>
  )
}

export default CustomerHome