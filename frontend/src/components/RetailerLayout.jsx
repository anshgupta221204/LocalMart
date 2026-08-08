import { Link, Outlet, useLocation } from 'react-router-dom'

const RetailerLayout = () => {
  const location = useLocation()

  const navigationItems = [
    {
      name: 'Home',
      path: '/retailer',
      icon: '⌂',
    },
    {
      name: 'My Products',
      path: '/retailer/products',
      icon: '📦',
    },
    {
      name: 'Orders',
      path: '/retailer/orders',
      icon: '🛒',
    },
    {
      name: 'Order History',
      path: '/retailer/order-history',
      icon: '📋',
    },
  ]

  return (
    <div className="min-h-screen bg-gray-50">

      {/* Top Bar */}
      <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6">

        <div>
          <h1 className="text-xl font-bold text-[#7c3aed]">
            Local Mart
          </h1>
        </div>

        <div className="flex items-center gap-4">
          <div className="text-right">
            <p className="text-sm font-semibold text-gray-800">
              ABC General Store
            </p>

            <p className="text-xs text-gray-500">
              Retailer
            </p>
          </div>

          <div className="w-10 h-10 rounded-full bg-[#7c3aed] text-white flex items-center justify-center font-semibold">
            A
          </div>
        </div>

      </header>

      {/* Main Layout */}
      <div className="flex">

        {/* Sidebar */}
        <aside className="w-64 min-h-[calc(100vh-64px)] bg-white border-r border-gray-200 p-4">

          <nav className="space-y-2">

            {navigationItems.map((item) => {
              const isActive =
                item.path === '/retailer'
                  ? location.pathname === '/retailer'
                  : location.pathname.startsWith(item.path)

              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition ${
                    isActive
                      ? 'bg-[#7c3aed] text-white'
                      : 'text-gray-600 hover:bg-[#f3e8ff] hover:text-[#7c3aed]'
                  }`}
                >
                  <span>{item.icon}</span>
                  <span>{item.name}</span>
                </Link>
              )
            })}

          </nav>

          {/* Logout */}
          <div className="mt-8 border-t border-gray-200 pt-4">
            <button
              type="button"
              className="w-full text-left px-4 py-3 rounded-xl text-gray-600 hover:bg-red-50 hover:text-red-500 transition"
            >
              Logout
            </button>
          </div>

        </aside>

        {/* Page Content */}
        <main className="flex-1 p-6">
          <Outlet />
        </main>

      </div>

    </div>
  )
}

export default RetailerLayout