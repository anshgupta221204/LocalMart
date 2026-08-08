import { useEffect, useRef, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

const OTPVerification = () => {
  const location = useLocation()
  const navigate = useNavigate()

  const mobileNumber = location.state?.mobileNumber || ''

  const inputRefs = useRef([])
  const [timeLeft, setTimeLeft] = useState(30)

  const handleChange = (e, index) => {
    const value = e.target.value

    if (!/^\d*$/.test(value)) {
      e.target.value = ''
      return
    }

    if (value && index < 5) {
      inputRefs.current[index + 1].focus()
    }
  }

  const handleKeyDown = (e, index) => {
    if (e.key === 'Backspace' && !e.target.value && index > 0) {
      inputRefs.current[index - 1].focus()
    }
  }

  useEffect(() => {
    if (timeLeft === 0) return

    const timer = setInterval(() => {
      setTimeLeft((previousTime) => previousTime - 1)
    }, 1000)

    return () => clearInterval(timer)
  }, [timeLeft])

  const handleResend = () => {
    setTimeLeft(30)
  }

  const handleVerify = () => {
    navigate('/profile-completion', {
      state: {
        mobileNumber: mobileNumber,
      },
    })
  }

  return (
    <div className="min-h-screen bg-white flex justify-center px-5">
      <div className="w-full max-w-md pt-8">

        <h1 className="text-2xl font-bold text-gray-900">
          OTP Verification
        </h1>

        <p className="text-sm text-gray-500 mt-1">
          OTP has been sent to +91 {mobileNumber}
        </p>

        <div className="flex gap-2 mt-5">
          {[0, 1, 2, 3, 4, 5].map((index) => (
            <input
              key={index}
              ref={(element) => {
                inputRefs.current[index] = element
              }}
              type="tel"
              maxLength="1"
              onChange={(e) => handleChange(e, index)}
              onKeyDown={(e) => handleKeyDown(e, index)}
              className="w-12 h-12 border border-gray-300 rounded-lg text-center text-lg font-semibold outline-none focus:border-[#7c3aed] focus:ring-2 focus:ring-[#7c3aed]/20"
            />
          ))}
        </div>

        <button
          type="button"
          onClick={handleVerify}
          className="w-full mt-6 bg-[#7c3aed] text-white py-3 rounded-xl font-semibold hover:bg-[#6d28d9] transition"
        >
          Verify OTP
        </button>

        <div className="text-center mt-5">
          {timeLeft > 0 ? (
            <p className="text-sm text-gray-500">
              Resend OTP{' '}
              <span className="font-semibold text-[#7c3aed]">
                in {timeLeft}s
              </span>
            </p>
          ) : (
            <button
              type="button"
              onClick={handleResend}
              className="text-sm font-semibold text-[#7c3aed] hover:text-[#6d28d9]"
            >
              Resend OTP
            </button>
          )}
        </div>

      </div>
    </div>
  )
}

export default OTPVerification