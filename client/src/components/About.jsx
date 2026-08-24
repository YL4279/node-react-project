import { Link } from 'react-router-dom'
import '../cssPages/about.css'

// נתיבים ישירים לחמשת כרטיסי המותג מתוך תיקיית public
const brandCards = [
  { img: '/1.png', alt: 'איכות מעולה' },
  { img: '/2.png', alt: 'משלוח מהיר' },
  { img: '/3.png', alt: 'שירות מנצח' },
  { img: '/4.png', alt: 'ניסיון ייצור' },
  { img: '/5.png', alt: 'משלוח עד הבית' }
];

const About = () => {
  return (
    <div className="about-page" dir="rtl">
      
      {/* ── כותרת ראשית ── */}
      <section className="about-header-section">
        <div className="about-container-wide">
          <p className="about-subtitle-top">✦ SINCE 2014 ✦</p>
          <h1 className="about-main-title">הסיפור שלנו</h1>
          <div className="about-title-divider" />
        </div>
      </section>

      {/* ── בלוק עליון רחב: סיפור בצד ימין, תמונה בצד שמאל ── */}
      <section className="about-intro-section">
        <div className="about-container-wide">
          <div className="about-intro-grid">
            
            {/* צד ימין: בלוק הטקסט והסיפור */}
            <div className="about-intro-text-block">
              <h2 className="about-intro-heading">13 אבניו – זה סיפור של אהבה.</h2>
              <p className="about-intro-paragraph">
                אהבה לטקסטיל ואהבה לשירות, אהבה לאיכות משובחת ואהבה לבית. החזון שמלווה אותנו מאז היווסדה של הרשת לפני למעלה משני עשורים, הוא לייצר איכות משובחת הרבה יותר, להעניק שירות אישי ואיכותי יותר ולהעניק לבית שלכם את החוויה המרגשת.
              </p>
              <p className="about-intro-paragraph">
                הצוות שלנו בסניפי 13 אבניו אוהבים להתאים עבור כל אחד ואחת את המצעים המתאימים, כלי המיטה או האבזור לבית ועם המחשבה קדימה 13 אבניו מגדירים מחדש סטנדרטים שהפכו מודל לחיקוי.
              </p>
              <p className="about-intro-paragraph highlight">
                כאן תמצאו חדשנות ואיכות בלעדיים וכמיטב המסורת נעשה בשבילכם הכל כדי שתהיו מרוצים.
              </p>
            </div>

            {/* צד שמאל: תמונת ה-About רחבה יותר */}
            <div className="about-intro-image-wrapper">
              <img 
                src="/about.png" 
                alt="סטודיו 13 אבניו" 
                className="about-intro-image" 
              />
            </div>

          </div>
        </div>
      </section>

      {/* ── שורת כרטיסי המותג הגרפיים (1-5) ── */}
      <section className="about-badges-section">
        <div className="about-container-wide">
          <div className="brand-cards-grid">
            {brandCards.map((card, idx) => (
              <div className="brand-card-item" key={idx}>
                <img 
                  src={card.img} 
                  alt={card.alt} 
                  className="brand-card-image" 
                />
              </div>
            ))}
          </div>
        </div>
      </section>

     

      {/* ── כפתור הנעה לפעולה בסיום ── */}
      <section className="about-footer-cta">
        <div className="about-container-wide text-center">
          <Link to="/products" className="about-btn-shop">גלו את הקולקציה שלנו</Link>
        </div>
      </section>

    </div>
  )
}

export default About