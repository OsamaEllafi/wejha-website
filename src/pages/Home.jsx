import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight, Award, BarChart2, BookOpen, Compass, Image, Cpu, Play, Sparkles } from 'lucide-react';
import Counter from '../components/Counter';
import '../styles/Home.css';

export default function Home() {
  const { t, i18n } = useTranslation();
  const isRtl = i18n.language === 'ar';
  
  // State to track cursor position for parallax effect in Hero
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [activeBubble, setActiveBubble] = useState(null);

  const handleMouseMove = (e) => {
    const { clientX, clientY } = e;
    // Calculate offset from center, scaled down
    const x = (clientX - window.innerWidth / 2) / 30;
    const y = (clientY - window.innerHeight / 2) / 30;
    setMousePos({ x, y });
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: { 
      y: 0, 
      opacity: 1, 
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  // Static stats
  const statItems = [
    { value: 1928, suffix: "", label: t('stats.total_students'), desc: "طالب وطالبة مستهدفين في بنغازي" },
    { value: 27, suffix: "", label: t('stats.schools'), desc: "مدرسة ثانوية مغطاة (عامة وخاصة)" },
    { value: 72, suffix: "%", label: t('stats.female'), desc: "تمثيل الإناث المشاركات في الاستبيان" },
    { value: 6, suffix: "", label: t('stats.volunteers'), desc: "متطوعون أشرفوا على أرشفة البيانات" }
  ];

  // Wejha objectives
  const objectives = [
    { icon: <Compass size={32} className="obj-icon" />, title: t('about.obj_academic_title'), desc: t('about.obj_academic_desc') },
    { icon: <Award size={32} className="obj-icon" />, title: t('about.obj_capacity_title'), desc: t('about.obj_capacity_desc') },
    { icon: <BarChart2 size={32} className="obj-icon" />, title: t('about.obj_data_title'), desc: t('about.obj_data_desc') },
    { icon: <Cpu size={32} className="obj-icon" />, title: t('about.obj_digital_title'), desc: t('about.obj_digital_desc') }
  ];

  // Hero interactive bubbles data (incorporating survey results)
  const floatingBubbles = [
    { id: 1, nameAr: 'هندسة ⚙️', nameEn: 'Engineering ⚙️', descAr: 'كلية الهندسة: رغبة 600 طالب', descEn: 'Engineering: Desired by 600 students', size: 130, x: -140, y: -100, speed: 0.8, color: 'rgba(0, 56, 158, 0.15)' },
    { id: 2, nameAr: 'طب بشري 🩺', nameEn: 'Medicine 🩺', descAr: 'الطب البشري: رغبة 334 طالب', descEn: 'Medicine: Desired by 334 students', size: 140, x: 120, y: -150, speed: 1.2, color: 'rgba(255, 73, 0, 0.15)' },
    { id: 3, nameAr: 'تقنية معلومات 💻', nameEn: 'IT 💻', descAr: 'تقنية المعلومات: رغبة 195 طالب', descEn: 'IT: Desired by 195 students', size: 120, x: -150, y: 110, speed: 1.0, color: 'rgba(255, 51, 36, 0.15)' },
    { id: 4, nameAr: 'قانون ⚖️', nameEn: 'Law ⚖️', descAr: 'كلية القانون: رغبة 314 طالب', descEn: 'Law: Desired by 314 students', size: 125, x: 130, y: 90, speed: 0.7, color: 'rgba(0, 31, 143, 0.15)' },
    { id: 5, nameAr: 'اللغة الإنجليزية 🇬🇧', nameEn: 'English 🇬🇧', descAr: 'اللغات: رغبة 626 طالب بالتعلم', descEn: 'English: Requested by 626 students', size: 110, x: -30, y: -210, speed: 1.4, color: 'rgba(0, 56, 158, 0.1)' },
    { id: 6, nameAr: 'الرسم 🎨', nameEn: 'Drawing 🎨', descAr: 'الرسم والتلوين: الهواية الأولى (215)', descEn: 'Drawing: Top favorite hobby (215)', size: 105, x: -10, y: 220, speed: 0.9, color: 'rgba(255, 73, 0, 0.1)' }
  ];

  return (
    <motion.div 
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="home-page"
      onMouseMove={handleMouseMove}
    >
      {/* 1. Enhanced Interactive Hero Section */}
      <section className="hero-section">
        <div className="hero-grid">
          <motion.div variants={itemVariants} className="hero-text-content">
            <span className="hero-sponsor-badge">
              <Sparkles size={16} style={{ color: 'var(--color-orange)' }} />
              {t('hero.sponsor')}
            </span>
            <h1 className="hero-main-title">{t('hero.title')}</h1>
            <p className="hero-tagline">{t('hero.slogan')}</p>
            <p className="hero-campaign-slogan">{t('hero.campaign')}</p>
            <div className="hero-actions">
              <Link to="/quiz" className="btn-accent interactive-hero-btn">
                <Compass size={20} className="animate-spin-slow" />
                {isRtl ? "ابدأ اختبار التخصصات" : "Take Majors Quiz"}
              </Link>
              <Link to="/about" className="btn-primary">
                {t('hero.cta')}
                {isRtl ? <ArrowLeft size={18} /> : <ArrowRight size={18} />}
              </Link>
            </div>
            <span className="hero-hashtag-display">{t('hero.hashtag')}</span>
          </motion.div>

          {/* Interactive Floating Bubbles Arena */}
          <motion.div 
            variants={itemVariants} 
            className="hero-interactive-arena"
          >
            <div className="glass-panel arena-core-plate">
              {/* Central Floating Logo */}
              <motion.img 
                src="/assets/images/logo png/wejha_logo_vertical_multi_gradient_transparent.png" 
                alt="Wejha Logo" 
                className="arena-core-logo"
                animate={{
                  y: [0, -12, 0],
                  rotate: [0, 2, -2, 0]
                }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />
              <div className="core-logo-glow"></div>

              {/* Parallax Floating Majors Bubbles */}
              {floatingBubbles.map((bubble) => (
                <motion.div
                  key={bubble.id}
                  className="interactive-floating-bubble glass-panel"
                  style={{
                    width: bubble.size,
                    height: bubble.size,
                    backgroundColor: bubble.color,
                    borderColor: 'var(--glass-border)',
                  }}
                  animate={{
                    x: bubble.x + mousePos.x * bubble.speed,
                    y: bubble.y + mousePos.y * bubble.speed,
                  }}
                  transition={{ type: "spring", stiffness: 150, damping: 25 }}
                  whileHover={{ scale: 1.15, zIndex: 10, borderColor: 'var(--color-orange)' }}
                  onHoverStart={() => setActiveBubble(bubble.id)}
                  onHoverEnd={() => setActiveBubble(null)}
                >
                  <div className="bubble-content-wrapper">
                    <span className="bubble-label">{isRtl ? bubble.nameAr : bubble.nameEn}</span>
                    <AnimatePresence>
                      {activeBubble === bubble.id && (
                        <motion.span 
                          initial={{ opacity: 0, y: 5 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0 }}
                          className="bubble-detail-tooltip"
                        >
                          {isRtl ? bubble.descAr : bubble.descEn}
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. About Section */}
      <section className="home-section about-section">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={containerVariants}
          className="section-container"
        >
          <div className="section-header">
            <h2 className="section-title">{t('about.title')}</h2>
            <p className="section-subtitle">{t('about.subtitle')}</p>
          </div>
          <p className="about-intro-text glass-panel">{t('about.description')}</p>
          
          <div className="objectives-grid">
            {objectives.map((obj, index) => (
              <motion.div 
                key={index}
                variants={itemVariants}
                className="glass-panel objective-card"
                whileHover={{ y: -8 }}
              >
                <div className="icon-wrapper">{obj.icon}</div>
                <h3>{obj.title}</h3>
                <p>{obj.desc}</p>
              </motion.div>
            ))}
          </div>

          <div className="section-action-btn">
            <Link to="/about" className="btn-primary">
              {isRtl ? "اقرأ المزيد عن أهدافنا" : "Read more about our goals"}
              {isRtl ? <ArrowLeft size={18} /> : <ArrowRight size={18} />}
            </Link>
          </div>
        </motion.div>
      </section>

      {/* 3. Statistics Section */}
      <section className="home-section stats-section">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={containerVariants}
          className="section-container"
        >
          <div className="section-header">
            <h2 className="section-title">{t('stats.title')}</h2>
            <p className="section-subtitle">{t('stats.subtitle')}</p>
          </div>
          
          <p className="stats-intro-text">{t('stats.intro')}</p>

          <div className="stats-counter-grid">
            {statItems.map((stat, idx) => (
              <motion.div 
                key={idx}
                variants={itemVariants}
                className="glass-panel stat-counter-card"
                whileHover={{ scale: 1.05 }}
              >
                <div className="stat-number">
                  <Counter end={stat.value} suffix={stat.suffix} />
                </div>
                <h4 className="stat-label">{stat.label}</h4>
                <p className="stat-desc">{stat.desc}</p>
              </motion.div>
            ))}
          </div>

          <div className="section-action-btn">
            <Link to="/statistics" className="btn-accent">
              <BarChart2 size={18} />
              {isRtl ? "عرض التحليلات التفصيلية للطلاب" : "View Detailed Student Analytics"}
            </Link>
          </div>
        </motion.div>
      </section>

      {/* 4. Media Section */}
      <section className="home-section media-section">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={containerVariants}
          className="section-container"
        >
          <div className="section-header">
            <h2 className="section-title">{t('media.title')}</h2>
            <p className="section-subtitle">{t('media.subtitle')}</p>
          </div>

          <div className="media-teaser-grid">
            {/* Interviews teaser */}
            <motion.div variants={itemVariants} className="glass-panel media-teaser-card">
              <div className="teaser-image-container">
                <img src="/assets/images/Wejha Items/wejha_exhibition_backdrop_mockup.png" alt="Exhibition Backdrop" className="teaser-bg" />
                <div className="teaser-overlay">
                  <Play size={48} className="teaser-play-icon" />
                </div>
              </div>
              <div className="teaser-body">
                <h3>{t('media.videos_title')}</h3>
                <p>{t('media.videos_desc')}</p>
                <Link to="/media" className="teaser-link">
                  {isRtl ? "شاهد المقابلات" : "Watch Interviews"}
                  {isRtl ? <ArrowLeft size={16} /> : <ArrowRight size={16} />}
                </Link>
              </div>
            </motion.div>

            {/* Seasons Teaser */}
            <motion.div variants={itemVariants} className="glass-panel media-teaser-card">
              <div className="teaser-image-container">
                <img src="/assets/images/Wejha Items/wejha_booth_mockup.png" alt="Booth Mockup" className="teaser-bg" />
                <div className="teaser-overlay">
                  <Image size={48} className="teaser-play-icon" />
                </div>
              </div>
              <div className="teaser-body">
                <h3>{t('media.seasons_title')}</h3>
                <p>{t('media.seasons_desc')}</p>
                <Link to="/media" className="teaser-link">
                  {isRtl ? "تصفح ألبوم الصور" : "Browse Image Album"}
                  {isRtl ? <ArrowLeft size={16} /> : <ArrowRight size={16} />}
                </Link>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* 5. Brand Identity Section with 3D Merchandise Card Deck */}
      <section className="home-section brand-section">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={containerVariants}
          className="section-container"
        >
          <div className="section-header">
            <h2 className="section-title">{t('brand.title')}</h2>
            <p className="section-subtitle">{t('brand.subtitle')}</p>
          </div>

          <div className="brand-teaser-content glass-panel">
            <div className="brand-teaser-grid">
              <div className="brand-teaser-text">
                <p>{t('brand.description')}</p>
                <div className="brand-taglines">
                  <blockquote className="home-blockquote">"{t('hero.slogan')}"</blockquote>
                  <blockquote className="home-blockquote">"{t('hero.campaign')}"</blockquote>
                </div>
                <Link to="/brand" className="btn-primary" style={{ marginTop: '20px' }}>
                  <BookOpen size={18} />
                  {isRtl ? "استكشف الهوية والمنتجات" : "Explore Identity & Merchandise"}
                </Link>
              </div>

              {/* 3D Spreading Merchandise Deck */}
              <div className="brand-interactive-deck-wrapper">
                <motion.div 
                  className="merch-cards-deck"
                  whileHover="spread"
                  initial="rest"
                  animate="rest"
                >
                  {/* Card 1 - Notebooks */}
                  <motion.div 
                    className="deck-card card-notebooks glass-panel"
                    variants={{
                      rest: { x: -10, y: 10, rotate: -8, scale: 0.95 },
                      spread: { x: -110, y: 0, rotate: -15, scale: 1 }
                    }}
                    transition={{ type: "spring", stiffness: 200, damping: 20 }}
                  >
                    <img src="/assets/images/Wejha Items/wejha_notebooks_mockup.png" alt="Wejha Notebooks" />
                    <span className="deck-card-label">{isRtl ? "قرطاسية" : "Notebooks"}</span>
                  </motion.div>

                  {/* Card 3 - Tote Bag (Render first/background or middle) */}
                  <motion.div 
                    className="deck-card card-tote glass-panel"
                    variants={{
                      rest: { x: 10, y: -10, rotate: 8, scale: 0.95 },
                      spread: { x: 110, y: 0, rotate: 15, scale: 1 }
                    }}
                    transition={{ type: "spring", stiffness: 200, damping: 20 }}
                  >
                    <img src="/assets/images/Wejha Items/wejha_tote_bag_mockup_1.png" alt="Wejha Tote Bag" />
                    <span className="deck-card-label">{isRtl ? "حقائب" : "Tote Bags"}</span>
                  </motion.div>

                  {/* Card 2 - Cap (Central, floats on top) */}
                  <motion.div 
                    className="deck-card card-cap glass-panel"
                    variants={{
                      rest: { x: 0, y: 0, rotate: 0, scale: 1 },
                      spread: { x: 0, y: -25, rotate: 0, scale: 1.05, boxShadow: "0 15px 30px rgba(0, 31, 143, 0.2)" }
                    }}
                    transition={{ type: "spring", stiffness: 200, damping: 20 }}
                  >
                    <img src="/assets/images/Wejha Items/wejha_cap_mockup.png" alt="Wejha Cap" />
                    <span className="deck-card-label">{isRtl ? "ملابس" : "Apparel"}</span>
                  </motion.div>
                </motion.div>
              </div>
            </div>
          </div>
        </motion.div>
      </section>
    </motion.div>
  );
}
