import { useState } from 'react'

const CustomerOrders = () => {
  const [selectedOrder, setSelectedOrder] = useState(null)

  const orders = [
    {
      id: 'LM1001',
      store: 'ABC General Store',
      location: 'Pleasant Park, Mira Road',
      date: '9 Aug 2026',
      items: [
        {
          name: 'Vim Bar',
          quantity: 2,
          price: 30,
        },
        {
          name: 'Maggi',
          quantity: 3,
          price: 14,
        },
      ],
      total: 102,
      status: 'On the way',
      deliveryTime: '15 minutes',
    },
    {
      id: 'LM1002',
      store: 'Shree Mart',
      location: 'Pleasant Park, Mira Road',
      date: '8 Aug 2026',
      items: [
        {
          name: 'Open Atta',
          quantity: 2,
          price: 45,
        },
        {
          name: 'Bread',
          quantity: 1,
          price: 40,
        },
      ],
      total: 130,
      status: 'Delivered',
      deliveryTime: 'Delivered',
    },
    {
      id: 'LM0998',
      store: 'Mira Daily Needs',
      location: 'Pleasant Park, Mira Road',
      date: '6 Aug 2026',
      items: [
        {
          name: 'Basmati Rice',
          quantity: 2,
          price: 70,
        },
      ],
      total: 140,
      status: 'Delivered',
      deliveryTime: 'Delivered',
    },
  ]

  const getStatusStyle = (status) => {
    if (status === 'On the way') {
      return 'bg-blue-100 text-blue-700'
    }

    if (status === 'Delivered') {
      return 'bg-green-100 text-green-700'
    }

    if (status === 'Preparing') {
      return 'bg-yellow-100 text-yellow-700'
    }

    return 'bg-gray-100 text-gray-700'
  }

  return (
    <div>

      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">
          My Orders
        </h1>

        <p className="text-gray-500 mt-1">
          Track your current and previous orders
        </p>
      </div>

      {/* Orders */}
      <div className="space-y-5">

        {orders.map((order) => (

          <div
            key={order.id}
            className="bg-white border border-gray-200 rounded-2xl p-6"
          >

            {/* Order Header */}
            <div className="flex items-center justify-between mb-5">

              <div>
                <h2 className="text-lg font-bold text-gray-900">
                  Order #{order.id}
                </h2>

                <p className="text-sm text-gray-500 mt-1">
                  {order.store}
                </p>

                <p className="text-sm text-gray-400 mt-1">
                  {order.date}
                </p>
              </div>

              <span
                className={`px-3 py-1 text-xs font-semibold rounded-full ${getStatusStyle(
                  order.status
                )}`}
              >
                {order.status}
              </span>

            </div>

            {/* Delivery Information */}
            <div className="bg-gray-50 rounded-xl p-4 mb-5">

              <div className="flex items-start gap-3">

                <span className="text-lg">
                  📍
                </span>

                <div>
                  <p className="text-sm font-semibold text-gray-700">
                    Delivery Location
                  </p>

                  <p className="text-sm text-gray-500 mt-1">
                    {order.location}
                  </p>
                </div>

              </div>

              <div className="flex items-start gap-3 mt-4">

                <span className="text-lg">
                  🚚
                </span>

                <div>
                  <p className="text-sm font-semibold text-gray-700">
                    Estimated Delivery
                  </p>

                  <p className="text-sm text-gray-500 mt-1">
                    {order.deliveryTime}
                  </p>
                </div>

              </div>

            </div>

            {/* Products */}
            <div className="border border-gray-200 rounded-xl overflow-hidden">

              <div className="bg-gray-50 px-4 py-3">
                <p className="text-sm font-semibold text-gray-700">
                  Ordered Products
                </p>
              </div>

              <div className="divide-y divide-gray-200">

                {order.items.map((item, index) => (

                  <div
                    key={index}
                    className="flex items-center justify-between px-4 py-4"
                  >

                    <div>
                      <p className="font-medium text-gray-900">
                        {item.name}
                      </p>

                      <p className="text-sm text-gray-500 mt-1">
                        ₹{item.price} × {item.quantity}
                      </p>
                    </div>

                    <p className="font-semibold text-gray-900">
                      ₹{item.price * item.quantity}
                    </p>

                  </div>

                ))}

              </div>

            </div>

            {/* Bottom Section */}
            <div className="flex items-center justify-between mt-5">

              <div>
                <p className="text-sm text-gray-500">
                  Total Amount
                </p>

                <p className="text-2xl font-bold text-gray-900">
                  ₹{order.total}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setSelectedOrder(order)}
                className="px-4 py-2.5 border border-[#7c3aed] text-[#7c3aed] rounded-xl font-semibold hover:bg-[#7c3aed] hover:text-white transition"
              >
                View Details
              </button>

            </div>

          </div>

        ))}

      </div>

      {/* Order Details Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center px-4 z-50">

          <div className="bg-white w-full max-w-md rounded-2xl p-6">

            <div className="flex items-center justify-between">

              <div>
                <h2 className="text-xl font-bold text-gray-900">
                  Order #{selectedOrder.id}
                </h2>

                <p className="text-sm text-gray-500 mt-1">
                  {selectedOrder.store}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setSelectedOrder(null)}
                className="text-gray-500 hover:text-gray-900 text-xl"
              >
                ✕
              </button>

            </div>

            {/* Status */}
            <div className="mt-6">

              <p className="text-sm font-semibold text-gray-700">
                Order Status
              </p>

              <span
                className={`inline-block mt-2 px-3 py-1 text-xs font-semibold rounded-full ${getStatusStyle(
                  selectedOrder.status
                )}`}
              >
                {selectedOrder.status}
              </span>

            </div>

            {/* Delivery */}
            <div className="mt-5 bg-gray-50 rounded-xl p-4">

              <p className="text-sm font-semibold text-gray-700">
                Delivery Information
              </p>

              <p className="text-sm text-gray-500 mt-2">
                📍 {selectedOrder.location}
              </p>

              <p className="text-sm text-gray-500 mt-2">
                🚚 {selectedOrder.deliveryTime}
              </p>

            </div>

            {/* Total */}
            <div className="border-t border-gray-200 mt-6 pt-5 flex justify-between">

              <span className="font-semibold text-gray-900">
                Total Amount
              </span>

              <span className="text-xl font-bold text-[#7c3aed]">
                ₹{selectedOrder.total}
              </span>

            </div>

            <button
              type="button"
              onClick={() => setSelectedOrder(null)}
              className="w-full mt-6 bg-[#7c3aed] text-white py-3 rounded-xl font-semibold hover:bg-[#6d28d9] transition"
            >
              Close
            </button>

          </div>

        </div>
      )}

    </div>
  )
}

export default CustomerOrders