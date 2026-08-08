import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const Login = () => {
  const [mobileNumber, setMobileNumber] = useState('')
  const navigate = useNavigate()

  const handleMobileChange = (e) => {
    const value = e.target.value

    if (/^\d*$/.test(value) && value.length <= 10) {
      setMobileNumber(value)
    }
  }

  const handleContinue = () => {
    if (mobileNumber.length !== 10) {
      return
    }

    navigate('/otp-verification', {
      state: {
        mobileNumber: mobileNumber,
      },
    })
  }

  return (
    <div className="min-h-screen bg-[#f9f5ff] flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8">
        <h1 className="text-3xl font-bold text-center text-[#7c3aed]">
          Local Mart
        </h1>

        <p className="text-center text-gray-500 mt-2">
          Your local shops, just a click away
        </p>

        <div className="mt-8">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Mobile Number
          </label>

          <div className="flex items-center border border-gray-300 rounded-xl overflow-hidden focus-within:border-[#7c3aed] focus-within:ring-2 focus-within:ring-[#7c3aed]/20">
            <span className="px-4 text-gray-600 border-r border-gray-300">
              +91
            </span>

            <input
              type="tel"
              value={mobileNumber}
              onChange={handleMobileChange}
              placeholder="Enter your mobile number"
              className="w-full px-4 py-3 outline-none"
            />
          </div>
        </div>

        <button
          type="button"
          onClick={handleContinue}
          disabled={mobileNumber.length !== 10}
          className={`w-full mt-6 py-3 rounded-xl font-semibold text-white transition ${
            mobileNumber.length === 10
              ? 'bg-[#7c3aed] hover:bg-[#6d28d9] cursor-pointer'
              : 'bg-gray-300 cursor-not-allowed'
          }`}
        >
          Continue
        </button>
      </div>
    </div>
  )
}

export default Login