const User = require('../models/Users')

const otpStore = new Map()

const sendOTP = (req, res) => {
  const { mobileNumber } = req.body

  if (!mobileNumber || !/^\d{10}$/.test(mobileNumber)) {
    return res.status(400).json({
      message: 'Please provide a valid 10-digit mobile number'
    })
  }

  const otp = Math.floor(100000 + Math.random() * 900000).toString()

  otpStore.set(mobileNumber, {
    otp,
    expiresAt: Date.now() + 5 * 60 * 1000
  })

  console.log(`OTP for ${mobileNumber}: ${otp}`)

  res.status(200).json({
    message: 'OTP generated successfully'
  })
}

const verifyOTP = async (req, res) => {
  try {
    const { mobileNumber, otp } = req.body

    const storedOTP = otpStore.get(mobileNumber)

    if (!storedOTP) {
      return res.status(400).json({
        message: 'OTP not found or expired'
      })
    }

    if (Date.now() > storedOTP.expiresAt) {
      otpStore.delete(mobileNumber)

      return res.status(400).json({
        message: 'OTP expired'
      })
    }

    if (storedOTP.otp !== otp) {
      return res.status(400).json({
        message: 'Invalid OTP'
      })
    }

    otpStore.delete(mobileNumber)

    const user = await User.findOne({ phoneNumber: mobileNumber })

    if (user) {
      return res.status(200).json({
        message: 'Login successful',
        user
      })
    }

    res.status(200).json({
      message: 'OTP verified',
      newUser: true,
      mobileNumber
    })
  } catch (error) {
    res.status(500).json({
      message: 'OTP verification failed'
    })
  }
}

module.exports = {
  sendOTP,
  verifyOTP,
  otpStore
}