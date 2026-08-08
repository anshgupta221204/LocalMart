import { useNavigate } from 'react-router-dom'

const RetailerHome = () => {
  const navigate = useNavigate()

  return (
    <div>

      {/* Welcome Section */}
      <div className="flex items-center justify-between mb-8">

        <div>
          <p className="text-gray-500 text-sm">
            Welcome back 👋
          </p>

          <h1 className="text-3xl font-bold text-gray-900 mt-1">
            Ansh
          </h1>

          <p className="text-gray-500 mt-1">
            ABC General Store
          </p>
        </div>

        <button
          type="button"
          onClick={() => navigate('/retailer/products')}
          className="bg-[#7c3aed] text-white px-5 py-3 rounded-xl font-semibold hover:bg-[#6d28d9] transition"
        >
          + Add Products
        </button>

      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">

        {/* Total Products */}
        <div className="bg-white rounded-2xl border border-gray-200 p-6">
          <p className="text-sm text-gray-500">
            Total Products
          </p>

          <h2 className="text-3xl font-bold text-gray-900 mt-2">
            24
          </h2>

          <p className="text-sm text-gray-500 mt-1">
            Products listed in your shop
          </p>
        </div>

        {/* New Orders */}
        <div className="bg-white rounded-2xl border border-gray-200 p-6">
          <p className="text-sm text-gray-500">
            New Orders
          </p>

          <h2 className="text-3xl font-bold text-gray-900 mt-2">
            3
          </h2>

          <p className="text-sm text-gray-500 mt-1">
            Orders waiting for your response
          </p>
        </div>

        {/* Today's Sales */}
        <div className="bg-white rounded-2xl border border-gray-200 p-6">
          <p className="text-sm text-gray-500">
            Today's Sales
          </p>

          <h2 className="text-3xl font-bold text-gray-900 mt-2">
            ₹1,240
          </h2>

          <p className="text-sm text-gray-500 mt-1">
            Total sales today
          </p>
        </div>

      </div>

      {/* Recent Orders */}
      <div className="bg-white rounded-2xl border border-gray-200">

        <div className="flex items-center justify-between p-6 border-b border-gray-200">

          <h2 className="text-lg font-bold text-gray-900">
            Recent Orders
          </h2>

          <button
            type="button"
            onClick={() => navigate('/retailer/orders')}
            className="text-sm font-semibold text-[#7c3aed] hover:text-[#6d28d9]"
          >
            View All
          </button>

        </div>

        <div className="divide-y divide-gray-200">

          {/* Order 1 */}
          <div className="flex items-center justify-between p-5">

            <div>
              <p className="font-semibold text-gray-900">
                Order #LM1001
              </p>

              <p className="text-sm text-gray-500 mt-1">
                Rahul Sharma
              </p>
            </div>

            <div className="text-right">
              <p className="font-semibold text-gray-900">
                ₹340
              </p>

              <span className="inline-block mt-1 text-xs font-semibold px-3 py-1 rounded-full bg-yellow-100 text-yellow-700">
                Pending
              </span>
            </div>

          </div>

          {/* Order 2 */}
          <div className="flex items-center justify-between p-5">

            <div>
              <p className="font-semibold text-gray-900">
                Order #LM1002
              </p>

              <p className="text-sm text-gray-500 mt-1">
                Priya Sharma
              </p>
            </div>

            <div className="text-right">
              <p className="font-semibold text-gray-900">
                ₹520
              </p>

              <span className="inline-block mt-1 text-xs font-semibold px-3 py-1 rounded-full bg-green-100 text-green-700">
                Accepted
              </span>
            </div>

          </div>

          {/* Order 3 */}
          <div className="flex items-center justify-between p-5">

            <div>
              <p className="font-semibold text-gray-900">
                Order #LM1003
              </p>

              <p className="text-sm text-gray-500 mt-1">
                Amit Kumar
              </p>
            </div>

            <div className="text-right">
              <p className="font-semibold text-gray-900">
                ₹275
              </p>

              <span className="inline-block mt-1 text-xs font-semibold px-3 py-1 rounded-full bg-blue-100 text-blue-700">
                Preparing
              </span>
            </div>

          </div>

        </div>

      </div>

    </div>
  )
}

export default RetailerHome