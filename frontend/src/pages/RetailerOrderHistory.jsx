const RetailerOrderHistory = () => {
    const orders = [
      {
        id: 'LM0987',
        customer: 'Rahul Sharma',
        date: '8 Aug 2026',
        items: [
          { name: 'Vim Bar', quantity: 2, price: 30 },
          { name: 'Maggi', quantity: 3, price: 14 },
        ],
        total: 102,
        status: 'Delivered',
      },
      {
        id: 'LM0986',
        customer: 'Priya Sharma',
        date: '8 Aug 2026',
        items: [
          { name: 'Surf Excel', quantity: 1, price: 115 },
          { name: 'Bread', quantity: 2, price: 40 },
        ],
        total: 195,
        status: 'Delivered',
      },
      {
        id: 'LM0985',
        customer: 'Amit Kumar',
        date: '7 Aug 2026',
        items: [
          { name: 'Basmati Rice', quantity: 2, price: 70 },
          { name: 'Vim Bar', quantity: 1, price: 30 },
        ],
        total: 170,
        status: 'Delivered',
      },
    ]
  
    return (
      <div>
  
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Order History
          </h1>
  
          <p className="text-gray-500 mt-1">
            View your previously completed orders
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
  
                  <p className="text-sm text-gray-400 mt-1">
                    {order.date}
                  </p>
                </div>
  
                <span className="px-3 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-700">
                  {order.status}
                </span>
  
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
  
              {/* Total */}
              <div className="flex items-center justify-between mt-5">
  
                <div>
                  <p className="text-sm text-gray-500">
                    Total Amount
                  </p>
  
                  <p className="text-2xl font-bold text-gray-900">
                    ₹{order.total}
                  </p>
                </div>
  
                <span className="text-sm font-medium text-gray-500">
                  Order Completed
                </span>
  
              </div>
  
            </div>
  
          ))}
  
        </div>
  
      </div>
    )
  }
  
  export default RetailerOrderHistory