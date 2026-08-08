import { useState } from 'react'

const RetailerOrders = () => {
  const [selectedOrder, setSelectedOrder] = useState(null)
  const [deliveryTime, setDeliveryTime] = useState('')

  const orders = [
    {
      id: 'LM1001',
      customer: 'Rahul Sharma',
      location: 'Pleasant Park, Mira Road',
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
        {
          name: 'Bread',
          quantity: 1,
          price: 40,
        },
      ],
      total: 142,
      status: 'Pending',
    },
    {
      id: 'LM1002',
      customer: 'Priya Sharma',
      location: 'Shanti Nagar, Mira Road',
      items: [
        {
          name: 'Surf Excel',
          quantity: 1,
          price: 115,
        },
        {
          name: 'Maggi',
          quantity: 2,
          price: 14,
        },
      ],
      total: 143,
      status: 'Pending',
    },
    {
      id: 'LM1003',
      customer: 'Amit Kumar',
      location: 'Beverly Park, Mira Road',
      items: [
        {
          name: 'Vim Bar',
          quantity: 1,
          price: 30,
        },
        {
          name: 'Basmati Rice',
          quantity: 2,
          price: 70,
        },
      ],
      total: 170,
      status: 'Pending',
    },
  ]

  const handleAcceptOrder = () => {
    if (!deliveryTime) {
      return
    }

    alert(
      `Order ${selectedOrder.id} accepted. Estimated delivery: ${deliveryTime} minutes.`
    )

    setSelectedOrder(null)
    setDeliveryTime('')
  }

  return (
    <div>

      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">
          Orders
        </h1>

        <p className="text-gray-500 mt-1">
          Manage customer orders and delivery times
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
                  {order.customer}
                </p>
              </div>

              <span className="px-3 py-1 text-xs font-semibold rounded-full bg-yellow-100 text-yellow-700">
                {order.status}
              </span>

            </div>

            {/* Customer Location */}
            <div className="bg-gray-50 rounded-xl p-4 mb-5">

              <p className="text-sm font-semibold text-gray-700">
                Delivery Location
              </p>

              <p className="text-sm text-gray-600 mt-1">
                {order.location}
              </p>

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

            {/* Total + Action */}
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
                className="bg-[#7c3aed] text-white px-5 py-3 rounded-xl font-semibold hover:bg-[#6d28d9] transition"
              >
                Accept Order
              </button>

            </div>

          </div>

        ))}

      </div>

      {/* Accept Order Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center px-4 z-50">

          <div className="bg-white w-full max-w-md rounded-2xl p-6">

            <h2 className="text-xl font-bold text-gray-900">
              Accept Order #{selectedOrder.id}
            </h2>

            <p className="text-sm text-gray-500 mt-2">
              Choose the estimated delivery time for the customer.
            </p>

            {/* Delivery Time */}
            <div className="mt-6">

              <label className="block text-sm font-medium text-gray-700 mb-2">
                Estimated Delivery Time
              </label>

              <select
                value={deliveryTime}
                onChange={(e) => setDeliveryTime(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl outline-none focus:border-[#7c3aed]"
              >
                <option value="">
                  Select delivery time
                </option>

                <option value="10">
                  10 minutes
                </option>

                <option value="15">
                  15 minutes
                </option>

                <option value="20">
                  20 minutes
                </option>

                <option value="30">
                  30 minutes
                </option>

                <option value="45">
                  45 minutes
                </option>
              </select>

            </div>

            {/* Buttons */}
            <div className="flex gap-3 mt-6">

              <button
                type="button"
                onClick={() => {
                  setSelectedOrder(null)
                  setDeliveryTime('')
                }}
                className="flex-1 py-3 rounded-xl border border-gray-300 font-semibold text-gray-700 hover:bg-gray-50 transition"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={handleAcceptOrder}
                disabled={!deliveryTime}
                className={`flex-1 py-3 rounded-xl font-semibold text-white transition ${
                  deliveryTime
                    ? 'bg-[#7c3aed] hover:bg-[#6d28d9]'
                    : 'bg-gray-300 cursor-not-allowed'
                }`}
              >
                Confirm
              </button>

            </div>

          </div>

        </div>
      )}

    </div>
  )
}

export default RetailerOrders