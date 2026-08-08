import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useLocation, useNavigate } from 'react-router-dom'

const ProfileCompletion = () => {
  const { t, i18n } = useTranslation()

  const location = useLocation()
  const navigate = useNavigate()

  const mobileNumber = location.state?.mobileNumber || ''

  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [role, setRole] = useState('')

  const [homeAddress, setHomeAddress] = useState('')
  const [homeLocality, setHomeLocality] = useState('')

  const [shopName, setShopName] = useState('')
  const [shopAddress, setShopAddress] = useState('')
  const [shopLocality, setShopLocality] = useState('')

  const [language, setLanguage] = useState('en')

  const handleLanguageChange = (selectedLanguage) => {
    setLanguage(selectedLanguage)
    i18n.changeLanguage(selectedLanguage)
  }

  const handleRoleChange = (selectedRole) => {
    setRole(selectedRole)

    if (selectedRole === 'customer') {
      setShopName('')
      setShopAddress('')
      setShopLocality('')
    }

    if (selectedRole === 'retailer') {
      setHomeAddress('')
      setHomeLocality('')
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!fullName || !email || !role) {
      return
    }

    if (role === 'customer') {
      if (!homeAddress || !homeLocality) {
        return
      }

      navigate('/customer', {
        state: {
          mobileNumber,
          fullName,
          email,
          role,
          language,
          homeAddress,
          homeLocality,
        },
      })
    }

    if (role === 'retailer') {
      if (!shopName || !shopAddress || !shopLocality) {
        return
      }

      navigate('/retailer', {
        state: {
          mobileNumber,
          fullName,
          email,
          role,
          language,
          shopName,
          shopAddress,
          shopLocality,
        },
      })
    }
  }

  const isCustomerComplete =
    fullName &&
    email &&
    role === 'customer' &&
    homeAddress &&
    homeLocality

  const isRetailerComplete =
    fullName &&
    email &&
    role === 'retailer' &&
    shopName &&
    shopAddress &&
    shopLocality

  const isFormComplete = isCustomerComplete || isRetailerComplete

  return (
    <div className="min-h-screen bg-[#f9f5ff] flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-lg bg-white rounded-2xl shadow-lg p-8">

        <h1 className="text-3xl font-bold text-center text-[#7c3aed]">
          {t('completeProfile')}
        </h1>

        <p className="text-center text-gray-500 mt-2">
          {t('welcome')}
        </p>

        <form onSubmit={handleSubmit} className="mt-8">

          {/* Full Name */}
          <div className="mb-5">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {t('fullName')}
            </label>

            <input
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder={t('fullName')}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl outline-none focus:border-[#7c3aed] focus:ring-2 focus:ring-[#7c3aed]/20"
            />
          </div>

          {/* Phone Number */}
          <div className="mb-5">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {t('phoneNumber')}
            </label>

            <div className="flex items-center border border-gray-300 rounded-xl overflow-hidden bg-gray-50">
              <span className="px-4 text-gray-600 border-r border-gray-300">
                +91
              </span>

              <input
                type="tel"
                value={mobileNumber}
                readOnly
                className="w-full px-4 py-3 outline-none bg-gray-50 text-gray-600"
              />
            </div>
          </div>

          {/* Email */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {t('emailAddress')}
            </label>

            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={t('emailAddress')}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl outline-none focus:border-[#7c3aed] focus:ring-2 focus:ring-[#7c3aed]/20"
            />
          </div>

          {/* Preferred Language */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-3">
              {t('preferredLanguage')}
            </label>

            <div className="grid grid-cols-3 gap-3">

              <button
                type="button"
                onClick={() => handleLanguageChange('en')}
                className={`py-3 rounded-xl border font-semibold transition ${
                  language === 'en'
                    ? 'border-[#7c3aed] bg-[#7c3aed] text-white'
                    : 'border-gray-300 text-gray-700 hover:border-[#7c3aed]'
                }`}
              >
                English
              </button>

              <button
                type="button"
                onClick={() => handleLanguageChange('hi')}
                className={`py-3 rounded-xl border font-semibold transition ${
                  language === 'hi'
                    ? 'border-[#7c3aed] bg-[#7c3aed] text-white'
                    : 'border-gray-300 text-gray-700 hover:border-[#7c3aed]'
                }`}
              >
                हिंदी
              </button>

              <button
                type="button"
                onClick={() => handleLanguageChange('mr')}
                className={`py-3 rounded-xl border font-semibold transition ${
                  language === 'mr'
                    ? 'border-[#7c3aed] bg-[#7c3aed] text-white'
                    : 'border-gray-300 text-gray-700 hover:border-[#7c3aed]'
                }`}
              >
                मराठी
              </button>

            </div>
          </div>

          {/* Account Type */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-3">
              {t('joiningAs')}
            </label>

            <div className="grid grid-cols-2 gap-4">

              <button
                type="button"
                onClick={() => handleRoleChange('customer')}
                className={`py-3 rounded-xl border font-semibold transition ${
                  role === 'customer'
                    ? 'border-[#7c3aed] bg-[#7c3aed] text-white'
                    : 'border-gray-300 text-gray-700 hover:border-[#7c3aed]'
                }`}
              >
                {t('customer')}
              </button>

              <button
                type="button"
                onClick={() => handleRoleChange('retailer')}
                className={`py-3 rounded-xl border font-semibold transition ${
                  role === 'retailer'
                    ? 'border-[#7c3aed] bg-[#7c3aed] text-white'
                    : 'border-gray-300 text-gray-700 hover:border-[#7c3aed]'
                }`}
              >
                {t('retailer')}
              </button>

            </div>
          </div>

          {/* Customer Fields */}
          {role === 'customer' && (
            <div>

              <div className="mb-5">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {t('homeAddress')}
                </label>

                <textarea
                  value={homeAddress}
                  onChange={(e) => setHomeAddress(e.target.value)}
                  placeholder={t('homeAddress')}
                  rows="3"
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl outline-none resize-none focus:border-[#7c3aed] focus:ring-2 focus:ring-[#7c3aed]/20"
                />
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {t('locality')}
                </label>

                <input
                  type="text"
                  value={homeLocality}
                  onChange={(e) => setHomeLocality(e.target.value)}
                  placeholder="Example: Pleasant Park, Mira Road"
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl outline-none focus:border-[#7c3aed] focus:ring-2 focus:ring-[#7c3aed]/20"
                />
              </div>

            </div>
          )}

          {/* Retailer Fields */}
          {role === 'retailer' && (
            <div>

              <div className="mb-5">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {t('shopName')}
                </label>

                <input
                  type="text"
                  value={shopName}
                  onChange={(e) => setShopName(e.target.value)}
                  placeholder={t('shopName')}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl outline-none focus:border-[#7c3aed] focus:ring-2 focus:ring-[#7c3aed]/20"
                />
              </div>

              <div className="mb-5">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {t('shopAddress')}
                </label>

                <textarea
                  value={shopAddress}
                  onChange={(e) => setShopAddress(e.target.value)}
                  placeholder={t('shopAddress')}
                  rows="3"
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl outline-none resize-none focus:border-[#7c3aed] focus:ring-2 focus:ring-[#7c3aed]/20"
                />
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {t('shopLocality')}
                </label>

                <input
                  type="text"
                  value={shopLocality}
                  onChange={(e) => setShopLocality(e.target.value)}
                  placeholder="Example: Pleasant Park, Mira Road"
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl outline-none focus:border-[#7c3aed] focus:ring-2 focus:ring-[#7c3aed]/20"
                />
              </div>

            </div>
          )}

          {/* Complete Profile */}
          <button
            type="submit"
            disabled={!isFormComplete}
            className={`w-full py-3 rounded-xl font-semibold text-white transition ${
              isFormComplete
                ? 'bg-[#7c3aed] hover:bg-[#6d28d9] cursor-pointer'
                : 'bg-gray-300 cursor-not-allowed'
            }`}
          >
            {t('completeProfileButton')}
          </button>

        </form>

      </div>
    </div>
  )
}

export default ProfileCompletion