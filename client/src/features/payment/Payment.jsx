import { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { useSelector } from 'react-redux'
import '../../cssPages/payment.css'

const Payment = () => {
  const navigate = useNavigate()
  const location = useLocation()
  const { isUserLoggedIn, fullname } = useSelector((state) => state.auth)
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    cardNumber: '',
    cardName: '',
    expiryDate: '',
    cvv: '',
    email: '',
    phone: '',
    address: '',
    city: '',
  })

  const totalAmount = location.state?.totalAmount || 0
  const basketItems = location.state?.items || []

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)

    try {
      // Simulate payment processing
      await new Promise((resolve) => setTimeout(resolve, 2000))

      alert('תשלום בוצע בהצלחה! תודה על הקנייה שלך.')
      navigate('/products')
    } catch (error) {
      alert('שגיאה בעיבוד התשלום. אנא נסה שנית.')
    } finally {
      setLoading(false)
    }
  }

  if (!isUserLoggedIn) {
    return (
      <div className="payment-page">
        <div className="payment-container">
          <h1>נדרשת כניסה</h1>
          <p>עליך להיות מחובר כדי להשלים את התשלום.</p>
          <button
            onClick={() => navigate('/login')}
            className="btn-return"
          >
            כנס לחשבון
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="payment-page" dir="rtl">
      <div className="payment-container">
        <div className="payment-header">
          <h1>אישור תשלום</h1>
          <p>השלם את פרטי התשלום שלך</p>
        </div>

        <div className="payment-content">
          {/* Order Summary */}
          <div className="order-summary">
            <h2>סיכום הזמנה</h2>
            <div className="summary-items">
              {basketItems && basketItems.length > 0 ? (
                basketItems.map((item) => (
                  <div key={item._id} className="summary-item">
                    <span className="item-name">{item.title}</span>
                    <span className="item-total">₪{(item.price * (item.quantity || 1)).toFixed(2)}</span>
                  </div>
                ))
              ) : (
                <p className="empty-items">אין פריטים בסל</p>
              )}
            </div>
            <div className="summary-total">
              <strong>סה"כ:</strong>
              <strong className="total-amount">₪{totalAmount.toFixed(2)}</strong>
            </div>
          </div>

          {/* Payment Form */}
          <form className="payment-form" onSubmit={handleSubmit}>
            {/* Personal Details */}
            <fieldset className="form-section">
              <legend>פרטים אישיים</legend>

              <div className="form-group">
                <label htmlFor="fullname">שם מלא</label>
                <input
                  type="text"
                  id="fullname"
                  value={fullname || ''}
                  disabled
                  className="form-input disabled-input"
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">דוא"ל</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  className="form-input"
                  placeholder='דוא"ל שלך'
                />
              </div>

              <div className="form-group">
                <label htmlFor="phone">טלפון</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  required
                  className="form-input"
                  placeholder="050-1234567"
                />
              </div>
            </fieldset>

            {/* Shipping Address */}
            <fieldset className="form-section">
              <legend>כתובת משלוח</legend>

              <div className="form-group">
                <label htmlFor="address">רחוב ומספר בית</label>
                <input
                  type="text"
                  id="address"
                  name="address"
                  value={formData.address}
                  onChange={handleInputChange}
                  required
                  className="form-input"
                  placeholder="ירושלים 123"
                />
              </div>

              <div className="form-group">
                <label htmlFor="city">עיר</label>
                <input
                  type="text"
                  id="city"
                  name="city"
                  value={formData.city}
                  onChange={handleInputChange}
                  required
                  className="form-input"
                  placeholder="ירושלים"
                />
              </div>
            </fieldset>

            {/* Card Details */}
            <fieldset className="form-section">
              <legend>פרטי כרטיס אשראי</legend>

              <div className="form-group">
                <label htmlFor="cardNumber">מספר כרטיס</label>
                <input
                  type="text"
                  id="cardNumber"
                  name="cardNumber"
                  value={formData.cardNumber}
                  onChange={handleInputChange}
                  required
                  maxLength="16"
                  placeholder="1234 5678 9012 3456"
                  className="form-input"
                />
              </div>

              <div className="form-group">
                <label htmlFor="cardName">שם בעל הכרטיס</label>
                <input
                  type="text"
                  id="cardName"
                  name="cardName"
                  value={formData.cardName}
                  onChange={handleInputChange}
                  required
                  className="form-input"
                  placeholder="שם מלא"
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="expiryDate">תאריך תפוגה</label>
                  <input
                    type="text"
                    id="expiryDate"
                    name="expiryDate"
                    value={formData.expiryDate}
                    onChange={handleInputChange}
                    required
                    maxLength="5"
                    placeholder="MM/YY"
                    className="form-input"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="cvv">CVV</label>
                  <input
                    type="text"
                    id="cvv"
                    name="cvv"
                    value={formData.cvv}
                    onChange={handleInputChange}
                    required
                    maxLength="4"
                    placeholder="123"
                    className="form-input"
                  />
                </div>
              </div>
            </fieldset>

            {/* Action Buttons */}
            <div className="form-actions">
              <button
                type="submit"
                className="btn-submit"
                disabled={loading}
              >
                {loading ? 'מעבד תשלום...' : 'אישור תשלום'}
              </button>
              <button
                type="button"
                className="btn-cancel"
                onClick={() => navigate('/basket')}
                disabled={loading}
              >
                חזור לסל
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

export default Payment
