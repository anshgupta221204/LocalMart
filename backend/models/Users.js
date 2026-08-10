const mongoose = require('mongoose')

const userSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: true,
      trim: true
    },

    phoneNumber: {
      type: String,
      required: true,
      unique: true
    },

    email: {
      type: String,
      trim: true,
      lowercase: true
    },

    role: {
      type: String,
      enum: ['customer', 'retailer', 'superAdmin'],
      required: true
    },

    preferredLanguage: {
      type: String,
      enum: ['en', 'hi', 'mr'],
      default: 'en'
    },

    address: {
      type: String,
      trim: true
    },

    locality: {
      type: String,
      trim: true
    }
  },
  {
    timestamps: true
  }
)

module.exports = mongoose.model('User', userSchema)