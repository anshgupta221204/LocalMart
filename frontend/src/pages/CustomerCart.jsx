import { useState } from 'react'

const CustomerCart = () => {
  const [cartItems, setCartItems] = useState([
    {
      id: 1,
      name: 'Vim Bar',
      store: 'ABC General Store',
      price: 30,
      quantity: 2,
      unit: 'piece',
    },
    {
      id: 2,
      name: 'Maggi',
      store: 'ABC General Store',
      price: 14,
      quantity: 3,
      unit: 'piece',
    },
    {
      id: 3,
      name: 'Open Atta',
      store: 'Shree Mart',
      price: 45,
      quantity: 2,
      unit: 'kg',
    },
  ])

  const increaseQuantity = (id) => {
    setCartItems((items) =>
      items.map((item) =>
        item.id === id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    )
  }

  const decreaseQuantity = (id) => {
    setCartItems((items) =>
      items
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    )
  }

  const removeItem = (id) => {
    setCartItems((items) =>
      items.filter((item) => item.id !== id)
    )
  }

  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  )

  const deliveryFee = subtotal > 0 ? 20 : 0

  const total = subtotal + deliveryFee

  return (
    <div>

      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">
          My Cart
        </h1>

        <p className="text-gray-500 mt-1">
          Review your products before placing the order
        </p>
      </div>

      {cartItems.length > 0 ? (

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-5">

            {cartItems.map((item) => (

              <div
                key={item.id}
                className="bg-white border border-gray-200 rounded-2xl p-6"
              >

                <div className="flex items-center justify-between">

                  <div className="flex items-center gap-4">

                    <div className="w-14 h-14 rounded-xl bg-[#f3e8ff] flex items-center justify-center text-2xl">
                      📦
                    </div>

                    <div>
                      <h2 className="font-bold text-gray-900">
                        {item.name}
                      </h2>

                      <p className="text-sm text-gray-500 mt-1">
                        {item.store}
                      </p>

                      <p className="text-sm text-gray-500 mt-1">
                        ₹{item.price} / {item.unit}
                      </p>
                    </div>

                  </div>

                  <button
                    type="button"
                    onClick={() => removeItem(item.id)}
                    className="text-sm font-semibold text-red-500 hover:text-red-700"
                  >
                    Remove
                  </button>

                </div>

                {/* Quantity */}
                <div className="flex items-center justify-between mt-5 pt-5 border-t border-gray-100">

                  <div className="flex items-center border border-gray-300 rounded-xl overflow-hidden">

                    <button
                      type="button"
                      onClick={() => decreaseQuantity(item.id)}
                      className="w-10 h-10 text-lg font-semibold hover:bg-gray-100"
                    >
                      −
                    </button>

                    <span className="w-10 text-center font-semibold">
                      {item.quantity}
                    </span>

                    <button
                      type="button"
                      onClick={() => increaseQuantity(item.id)}
                      className="w-10 h-10 text-lg font-semibold hover:bg-gray-100"
                    >
                      +
                    </button>

                  </div>

                  <p className="text-lg font-bold text-gray-900">
                    ₹{item.price * item.quantity}
                  </p>

                </div>

              </div>

            ))}

          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">

            <div className="bg-white border border-gray-200 rounded-2xl p-6 sticky top-6">

              <h2 className="text-lg font-bold text-gray-900">
                Order Summary
              </h2>

              <div className="space-y-4 mt-6">

                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">
                    Subtotal
                  </span>

                  <span className="font-semibold text-gray-900">
                    ₹{subtotal}
                  </span>
                </div>

                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">
                    Delivery Fee
                  </span>

                  <span className="font-semibold text-gray-900">
                    ₹{deliveryFee}
                  </span>
                </div>

                <div className="border-t border-gray-200 pt-4 flex justify-between">

                  <span className="font-bold text-gray-900">
                    Total
                  </span>

                  <span className="text-xl font-bold text-[#7c3aed]">
                    ₹{total}
                  </span>

                </div>

              </div>

              <button
                type="button"
                className="w-full mt-6 bg-[#7c3aed] text-white py-3 rounded-xl font-semibold hover:bg-[#6d28d9] transition"
              >
                Proceed to Checkout
              </button>

            </div>

          </div>

        </div>

      ) : (

        /* Empty Cart */
        <div className="bg-white border border-gray-200 rounded-2xl p-12 text-center">

          <div className="text-5xl mb-5">
            🛒
          </div>

          <h2 className="text-xl font-bold text-gray-900">
            Your cart is empty
          </h2>

          <p className="text-gray-500 mt-2">
            Add some products from nearby stores to get started.
          </p>

        </div>

      )}

    </div>
  )
}

export default CustomerCart