import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const Login = () => {
  const [mobileNumber, setMobileNumber] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const navigate = useNavigate()

  const handleMobileChange = (e) => {
    const value = e.target.value

    if (/^\d*$/.test(value) && value.length <= 10) {
      setMobileNumber(value)
    }
  }

  const handleContinue = async () => {
    if (mobileNumber.length !== 10) {
      return
    }

    try {
      setLoading(true)
      setError('')

      const response = await fetch(
        'http://localhost:5000/auth/send-otp',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            mobileNumber,
          }),
        }
      )

      const data = await response.json()

      if (!response.ok) {
        setError(data.message || 'Failed to send OTP')
        return
      }

      navigate('/otp-verification', {
        state: {
          mobileNumber,
        },
      })
    } catch (error) {
      setError('Unable to connect to the server')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="bg-white w-full max-w-md rounded-2xl shadow-sm p-8">

        <h1 className="text-3xl font-bold text-center text-gray-900">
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

        {error && (
          <p className="text-red-500 text-sm mt-3">
            {error}
          </p>
        )}

        <button
          type="button"
          onClick={handleContinue}
          disabled={mobileNumber.length !== 10 || loading}
          className={`w-full mt-6 py-3 rounded-xl font-semibold text-white transition ${
            mobileNumber.length === 10 && !loading
              ? 'bg-[#7c3aed] hover:bg-[#6d28d9] cursor-pointer'
              : 'bg-gray-300 cursor-not-allowed'
          }`}
        >
          {loading ? 'Sending OTP...' : 'Continue'}
        </button>

      </div>
    </div>
  )
}

export default Login
