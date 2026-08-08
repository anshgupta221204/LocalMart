import { useState } from 'react'

const CustomerProfile = () => {
  const [fullName, setFullName] = useState('Ansh Gupta')
  const [phoneNumber] = useState('9876543210')
  const [email, setEmail] = useState('ansh@example.com')
  const [address, setAddress] = useState(
    'Pleasant Park, Mira Road'
  )
  const [locality, setLocality] = useState(
    'Pleasant Park, Mira Road'
  )
  const [language, setLanguage] = useState('English')

  const handleSave = (e) => {
    e.preventDefault()

    alert('Profile updated successfully!')
  }

  return (
    <div className="max-w-3xl">

      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">
          My Profile
        </h1>

        <p className="text-gray-500 mt-1">
          Manage your personal information and preferences
        </p>
      </div>

      {/* Profile Card */}
      <div className="bg-white border border-gray-200 rounded-2xl p-6">

        {/* Profile Header */}
        <div className="flex items-center gap-4 pb-6 border-b border-gray-200">

          <div className="w-16 h-16 rounded-full bg-[#7c3aed] text-white flex items-center justify-center text-xl font-bold">
            A
          </div>

          <div>
            <h2 className="text-xl font-bold text-gray-900">
              {fullName}
            </h2>

            <p className="text-sm text-gray-500 mt-1">
              Customer
            </p>
          </div>

        </div>

        {/* Form */}
        <form onSubmit={handleSave} className="mt-6">

          {/* Full Name */}
          <div className="mb-5">

            <label className="block text-sm font-medium text-gray-700 mb-2">
              Full Name
            </label>

            <input
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl outline-none focus:border-[#7c3aed] focus:ring-2 focus:ring-[#7c3aed]/20"
            />

          </div>

          {/* Phone */}
          <div className="mb-5">

            <label className="block text-sm font-medium text-gray-700 mb-2">
              Phone Number
            </label>

            <div className="flex items-center border border-gray-200 rounded-xl overflow-hidden bg-gray-50">

              <span className="px-4 text-gray-600 border-r border-gray-200">
                +91
              </span>

              <input
                type="tel"
                value={phoneNumber}
                readOnly
                className="w-full px-4 py-3 outline-none bg-gray-50 text-gray-500"
              />

            </div>

            <p className="text-xs text-gray-400 mt-1">
              Phone number cannot be changed.
            </p>

          </div>

          {/* Email */}
          <div className="mb-5">

            <label className="block text-sm font-medium text-gray-700 mb-2">
              Email Address
            </label>

            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl outline-none focus:border-[#7c3aed] focus:ring-2 focus:ring-[#7c3aed]/20"
            />

          </div>

          {/* Address */}
          <div className="mb-5">

            <label className="block text-sm font-medium text-gray-700 mb-2">
              Home Address
            </label>

            <textarea
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              rows="3"
              className="w-full px-4 py-3 border border-gray-300 rounded-xl outline-none resize-none focus:border-[#7c3aed] focus:ring-2 focus:ring-[#7c3aed]/20"
            />

          </div>

          {/* Locality */}
          <div className="mb-5">

            <label className="block text-sm font-medium text-gray-700 mb-2">
              Locality / Area
            </label>

            <input
              type="text"
              value={locality}
              onChange={(e) => setLocality(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl outline-none focus:border-[#7c3aed] focus:ring-2 focus:ring-[#7c3aed]/20"
            />

          </div>

          {/* Language */}
          <div className="mb-6">

            <label className="block text-sm font-medium text-gray-700 mb-2">
              Preferred Language
            </label>

            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl outline-none focus:border-[#7c3aed] focus:ring-2 focus:ring-[#7c3aed]/20"
            >
              <option value="English">
                English
              </option>

              <option value="Hindi">
                हिंदी
              </option>

              <option value="Marathi">
                मराठी
              </option>
            </select>

          </div>

          {/* Save */}
          <button
            type="submit"
            className="w-full bg-[#7c3aed] text-white py-3 rounded-xl font-semibold hover:bg-[#6d28d9] transition"
          >
            Save Changes
          </button>

        </form>

      </div>

    </div>
  )
}

export default CustomerProfile