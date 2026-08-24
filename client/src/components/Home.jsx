import '../cssPages/home.css'
import { Link } from 'react-router-dom'

const features = [
  { 
    icon: 'pi pi-check-circle', 
    title: 'בדים איכותיים', 
    desc: 'במבוק, כותנה מצרית וסאטן ברמת הגימור הגבוהה ביותר.' 
  },
  { 
    icon: 'pi pi-heart', 
    title: 'רכות ונוחות גבוהה', 
    desc: 'תחושת יוקרה מפנקת ומגע מלטף בכל פעם מחדש.' 
  },
  { 
    icon: 'pi pi-shield', 
    title: 'עמידות לאורך זמן', 
    desc: 'מוצרים חזקים ועמידים השומרים על איכותם גם לאחר כביסות רבות.' 
  },
  { 
    icon: 'pi pi-user', 
    title: 'שירות מקצועי', 
    desc: 'שירות אישי, זמין וקשוב לכל אורך תהליך הרכישה שלכם.' 
  },
];

const categories = [
  {
    title: 'מערכות מצעים',
    desc: 'קולקציית סאטן וכותנה יוקרתית לחוויית שינה מושלמת',
    // תמונת קלוז-אפ מוארת ולבנה לחלוטין של מצעי בוטיק
    img: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=800&q=80'
  },
  {
    title: 'עולם האמבטיה',
    desc: 'מגבות בוטיק עבות ורכות, חלוקי רחצה מפנקים ושטיחונים',
    // תמונת מגבות לבנות צחורות באור יום נקי
    img: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=800&q=80'
  },
  {
    title: 'חבילות נדוניה ושמיכות',
    desc: 'סטים חגיגיים, כיסויי מיטה מעוצבים ושמיכות פוך מובחרות',
    // תמונת שמיכת פוך וכיסוי מיטה לבן-שמנת חגיגי ומואר מאוד
    img: 'https://images.unsplash.com/photo-1540518614846-7eded433c457?w=800&q=80'
  }
];

const Home = () => {
  return (
    <div className="home-page" dir="rtl">

      {/* ── Hero Section ── */}
      <section
        className="hero-section"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=1920&q=80')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="hero-overlay" />
        <div className="hero-body">
          <p className="hero-eyebrow">✦ PREMIUM HOME TEXTILES ✦</p>
          <h1 className="hero-title">
            <span className="hero-num">13</span>Avenue
          </h1>
          <p className="hero-sub">שדרת הטקסטיל והנדוניה – אסתטיקה נצחית ואיכות ללא פשרות</p>
          <div className="hero-cta">
            <Link to="/products" className="btn-primary">לצפייה בקולקציה החדשה</Link>
          </div>
        </div>
        <div className="hero-scroll-hint">↓</div>
      </section>

      {/* ── חוויית הרכישה המקצועית ── */}
      <section className="features-section">
        <h2 className="section-title">טקסטיל לבית - חוויית הרכישה</h2>
        <div className="features-grid">
          {features.map((f) => (
            <div className="feature-card" key={f.title}>
              <div className="feature-icon-container">
                <i className={`${f.icon} feature-icon-img`} />
              </div>
              <h4 className="feature-title">{f.title}</h4>
              <p className="feature-desc">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── המחלקות המובילות (בהירות ונקייות כמו באתר המקורי) ── */}
      <section className="categories-section">
        <h2 className="section-title">המחלקות המובילות</h2>
        <div className="categories-grid">
          {categories.map((cat) => (
            <div className="category-card" key={cat.title}>
              <div 
                className="category-img" 
                style={{ backgroundImage: `url(${cat.img})` }}
              />
              <div className="category-overlay">
                <h3>{cat.title}</h3>
                <p>{cat.desc}</p>
                <Link to="/products" className="category-btn">גלו את הקולקציה ←</Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── הסיפור שלנו ── */}
      <section className="about-strip">
        <div className="about-content">
          <p className="about-ornament">✦ ✦ ✦</p>
          <h2>הסיפור מאחורי <span>13 Avenue</span></h2>
          <p className="about-text">
            מתוך תשוקה לאריגים מובחרים ועיצוב פנים קפדני, הקמנו שדרה של טקסטיל עילי לבית. 
            אנו מתמחים בליווי זוגות צעירים ובניית חבילות נדוניה יוקרתיות בהתאמה אישית, 
            תוך שימוש בחומרי הגלם הטובים ביותר בעולם המבטיחים עמידות יוצאת דופן ומגע מלטף לאורך שנים.
          </p>
          <Link to="/products" className="btn-primary">לבחירת הפריטים שלך</Link>
        </div>
      </section>

    </div>
  );
};

export default Home;