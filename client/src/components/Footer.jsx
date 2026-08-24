import { Link } from 'react-router-dom'
import '../cssPages/footer.css'

const Footer = () => {
  return (
    <footer className="site-footer" dir="rtl">

      {/* ── עיטור עליון ── */}
      <div className="footer-topline">
        <span className="footer-topline-ornament">✦</span>
        <span className="footer-topline-ornament">✦</span>
        <span className="footer-topline-ornament">✦</span>
      </div>

      {/* ── ניוזלטר ── */}
      <div className="footer-newsletter">
        <p className="newsletter-title">הישארו מעודכנים – הצטרפו לרשימת הדיוור שלנו</p>
        <form className="newsletter-form" onSubmit={e => e.preventDefault()}>
          <input type="email" placeholder="כתובת המייל שלכם" className="newsletter-input" />
          <button type="submit" className="newsletter-btn">הרשמה</button>
        </form>
      </div>

      {/* ── גריד העמודות המרכזי ── */}
      <div className="footer-grid">

        {/* עמודה 1: מיתוג ואודות (מופיעה בימין) */}
        <div className="footer-col footer-brand">
          <div className="footer-logo">
            <span className="footer-logo-num">13</span>
            <span className="footer-logo-text">Avenue</span>
          </div>
          <p className="footer-tagline">שדרת הטקסטיל והנדוניה</p>
          <p className="footer-about">
            אנו מציעים מגוון רחב של מוצרי טקסטיל ביתי איכותי – מצעים, כריות, שמיכות
            ומוצרי אמבטיה. כל מוצר נבחר בקפידה כדי להעניק לכם את הנוחות הטובה ביותר.
          </p>
          <div className="footer-socials">
            <a href="https://www.facebook.com" target="_blank" rel="noreferrer" className="social-icon" aria-label="Facebook">
              <i className="pi pi-facebook" />
            </a>
            <a href="https://www.instagram.com" target="_blank" rel="noreferrer" className="social-icon" aria-label="Instagram">
              <i className="pi pi-instagram" />
            </a>
          </div>
        </div>

        {/* עמודה 2: ניווט מהיר (מופיעה במרכז) */}
        <div className="footer-col">
          <h4 className="footer-heading">ניווט מהיר</h4>
          <ul className="footer-list">
            <li><Link to="/">דף הבית</Link></li>
            <li><Link to="/products">כל המוצרים</Link></li>
            <li><Link to="/register">הרשמה</Link></li>
            <li><Link to="/login">כניסה לחשבון</Link></li>
            <li><Link to="/basket">סל קניות</Link></li>
          </ul>
        </div>

        {/* עמודה 3: צור קשר (מופיעה בשמאל) */}
        <div className="footer-col">
          <h4 className="footer-heading">צור קשר</h4>
          <ul className="footer-contact-list">
            <li>
              <i className="pi pi-map-marker" />
              <span>רחוב הטקסטיל 13, תל אביב</span>
            </li>
            <li>
              <i className="pi pi-phone" />
              <a href="tel:0501234567">050-123-4567</a>
            </li>
            <li>
              <i className="pi pi-envelope" />
              <a href="mailto:info@13avenue.co.il">info@13avenue.co.il</a>
            </li>
            <li>
              <i className="pi pi-clock" />
              <span>א'-ה' 09:00–19:00 | ו' 09:00–14:00</span>
            </li>
          </ul>

          <a href="https://wa.me/972501234567" target="_blank" rel="noreferrer" className="whatsapp-btn">
            <i className="pi pi-whatsapp" />
            <span>שלחו לנו וואטסאפ</span>
          </a>
        </div>

      </div>

      {/* ── שורה תחתית: זכויות יוצרים ── */}
      <div className="footer-bottom">
        <div className="footer-bottom-container">
          <div className="footer-bottom-links">
            <span>תנאי שימוש</span>
            <span>|</span>
            <span>מדיניות פרטיות</span>
            <span>|</span>
            <span>מדיניות החזרות</span>
          </div>
          <p>© {new Date().getFullYear()} 13 Avenue – כל הזכויות שמורות</p>
        </div>
      </div>

    </footer>
  )
}

export default Footer