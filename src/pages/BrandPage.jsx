import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import { Palette, Type, ShoppingBag, Check, Copy } from 'lucide-react';
import '../styles/BrandPage.css';

export default function BrandPage() {
  const { t, i18n } = useTranslation();
  const isRtl = i18n.language === 'ar';
  const [copiedColor, setCopiedColor] = useState(null);
  const [activeCategory, setActiveCategory] = useState('all');

  const copyToClipboard = (hex) => {
    navigator.clipboard.writeText(hex);
    setCopiedColor(hex);
    setTimeout(() => setCopiedColor(null), 2000);
  };

  // Brand Colors Data
  const brandColors = [
    { nameAr: 'الكحلي الداكن', nameEn: 'Deep Navy Blue', roleAr: 'الأساسي / التأسيس والموثوقية', roleEn: 'Primary Brand Color / Trust', hex: '#001f8f', rgb: '0, 31, 143', cmyk: '100, 94, 9, 4', darkText: false },
    { nameAr: 'الأزرق الملكي', nameEn: 'Royal Blue', roleAr: 'الثانوي / القوة والتوجيه', roleEn: 'Secondary / Authority & Youth', hex: '#00389e', rgb: '0, 56, 158', cmyk: '100, 87, 2, 0', darkText: false },
    { nameAr: 'البرتقالي الساطع', nameEn: 'Bright Orange', roleAr: 'لهجة تفاعلية / طاقة ومستقبل', roleEn: 'Primary Accent / Energy & Future', hex: '#ff4900', rgb: '255, 73, 0', cmyk: '0, 91, 100, 0', darkText: false },
    { nameAr: 'الأحمر المرجاني', nameEn: 'Coral Red-Orange', roleAr: 'لهجة ثانوية / شغف وحيوية', roleEn: 'Secondary Accent / Urgency & Passion', hex: '#ff3324', rgb: '255, 51, 36', cmyk: '0, 99, 97, 0', darkText: false },
    { nameAr: 'الرمادي الفاتح / الأوف وايت', nameEn: 'Off-White / Light Gray', roleAr: 'الخلفيات / هدوء ووضوح ونقاء', roleEn: 'Neutral Background / Clarity & Clean', hex: '#f1f2f2', rgb: '241, 242, 242', cmyk: '4, 2, 3, 0', darkText: true }
  ];

  // Merchandise Mockups Data
  const merchandise = [
    { titleAr: 'دفاتر الهوية البصرية', titleEn: 'Brand Notebooks', img: '/assets/images/Wejha Items/wejha_notebooks_mockup.png', category: 'stationery' },
    { titleAr: 'شعار الهوية على الكاب', titleEn: 'Brand Cap', img: '/assets/images/Wejha Items/wejha_cap_mockup.png', category: 'apparel' },
    { titleAr: 'الأكواب الترويجية', titleEn: 'Brand Mugs', img: '/assets/images/Wejha Items/wejha_mugs_mockup.png', category: 'accessories' },
    { titleAr: 'حقائب التسوق القماشية', titleEn: 'Tote Bag (Design 1)', img: '/assets/images/Wejha Items/wejha_tote_bag_mockup_1.png', category: 'accessories' },
    { titleAr: 'حقائب الكتف القماشية', titleEn: 'Tote Bag (Design 2)', img: '/assets/images/Wejha Items/wejha_tote_bag_mockup_2.png', category: 'accessories' },
    { titleAr: 'حقيبة برباط ترويجية', titleEn: 'Drawstring Bag', img: '/assets/images/Wejha Items/wejha_drawstring_bag_mockup.png', category: 'accessories' },
    { titleAr: 'تيشيرتات الفريق المتطوع', titleEn: 'Volunteers T-Shirts', img: '/assets/images/Wejha Items/wejha_tshirts_mockup.png', category: 'apparel' },
    { titleAr: 'بطاقات الهوية والتعريف', titleEn: 'Identity & ID Badges', img: '/assets/images/Wejha Items/wejha_id_card_mockup.png', category: 'stationery' },
    { titleAr: 'أزرار الهوية الدائرية', titleEn: 'Circular Brand Badges', img: '/assets/images/Wejha Items/wejha_badges_mockup.png', category: 'accessories' },
    { titleAr: 'مخطط لوحة المعرض الخلفية', titleEn: 'Exhibition Backdrop', img: '/assets/images/Wejha Items/wejha_exhibition_backdrop_mockup.png', category: 'print' },
    { titleAr: 'تصميم جناح المعرض', titleEn: 'Exhibition Booth Design', img: '/assets/images/Wejha Items/wejha_booth_mockup.png', category: 'print' },
    { titleAr: 'لوحات الإعلانات الخارجية', titleEn: 'Outdoor Billboard Layout', img: '/assets/images/Wejha Items/wejha_billboard_mockup.png', category: 'print' }
  ];

  const merchCategories = [
    { id: 'all', label: isRtl ? 'الكل' : 'All' },
    { id: 'stationery', label: isRtl ? 'قرطاسية' : 'Stationery' },
    { id: 'apparel', label: isRtl ? 'ملابس' : 'Apparel' },
    { id: 'accessories', label: isRtl ? 'إكسسوارات' : 'Accessories' },
    { id: 'print', label: isRtl ? 'مطبوعات خارجية' : 'Outdoors & Print' }
  ];

  const filteredMerchandise = activeCategory === 'all' 
    ? merchandise 
    : merchandise.filter(item => item.category === activeCategory);

  return (
    <div className="brand-page">
      {/* Page Header */}
      <header className="page-header">
        <h1 className="page-title">{t('brand.title')}</h1>
        <p className="page-subtitle">{t('brand.subtitle')}</p>
      </header>

      {/* Brand Overview & Slogans */}
      <section className="brand-philosophy-section glass-panel">
        <h2>{isRtl ? "رؤية وفلسفة الهوية البصرية" : "Brand Philosophy & Overview"}</h2>
        <p className="philosophy-text">{t('brand.description')}</p>
        
        <div className="philosophy-goals-grid">
          <div className="goal-item">
            <strong>{isRtl ? "المرونة والتوسع" : "Flexibility & Scalability"}</strong>
            <span>{isRtl ? "نظام هوية متكامل وقابل للتطور." : "A design system that grows with the project."}</span>
          </div>
          <div className="goal-item">
            <strong>{isRtl ? "الوضوح البصري" : "Visual Clarity"}</strong>
            <span>{isRtl ? "إيصال الرسالة التوعوية بوضوح تام دون تعقيد." : "Keeping the core message clear and prominent."}</span>
          </div>
          <div className="goal-item">
            <strong>{isRtl ? "الحيوية والشباب" : "Youthful Modernity"}</strong>
            <span>{isRtl ? "طابع عصري متقدم يخاطب فئة الشباب مباشرة." : "A contemporary aesthetic that resonates with youth."}</span>
          </div>
        </div>
      </section>

      {/* Color Palette Grid */}
      <section className="colors-section">
        <div className="section-header-row">
          <Palette className="brand-sec-icon" size={28} />
          <h2>{t('brand.colors_title')}</h2>
        </div>

        <div className="colors-detailed-grid">
          {brandColors.map((color, idx) => (
            <motion.div 
              key={idx}
              className="glass-panel color-card-detailed"
              whileHover={{ y: -5 }}
            >
              <div 
                className="color-block-preview" 
                style={{ backgroundColor: color.hex }}
              >
                <button 
                  className="copy-hex-btn"
                  style={{ color: color.darkText ? '#000' : '#fff' }}
                  onClick={() => copyToClipboard(color.hex)}
                  title="Copy HEX"
                >
                  {copiedColor === color.hex ? <Check size={18} /> : <Copy size={18} />}
                </button>
              </div>
              <div className="color-card-body">
                <h3>{isRtl ? color.nameAr : color.nameEn}</h3>
                <span className="color-role">{isRtl ? color.roleAr : color.roleEn}</span>
                <div className="color-codes-list">
                  <div className="code-row"><strong>HEX:</strong> <code>{color.hex}</code></div>
                  <div className="code-row"><strong>RGB:</strong> <code>{color.rgb}</code></div>
                  <div className="code-row"><strong>CMYK:</strong> <code>{color.cmyk}</code></div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Typography Hierarchy */}
      <section className="typography-section glass-panel">
        <div className="section-header-row">
          <Type className="brand-sec-icon" size={28} />
          <h2>{t('brand.typography_title')}</h2>
        </div>

        <div className="typography-showcase-grid">
          <div className="font-family-spec">
            <h3 className="font-main-spec-title">DIN Next LT Arabic</h3>
            <p className="font-spec-desc">
              {isRtl 
                ? "الخط الأساسي للمشروع، يتميز بهندسته الحديثة وحوافه الأنيقة مما يعطي انطباعاً معاصراً وموثوقاً في نفس الوقت."
                : "The primary project typeface, offering sleek geometry and highly legible glyphs in both Arabic and English scripts."
              }
            </p>
            <div className="font-weights-list">
              <span className="weight-item w-heavy">DIN Next Heavy (العناوين الكبرى)</span>
              <span className="weight-item w-bold">DIN Next Bold (العناوين الفرعية)</span>
              <span className="weight-item w-regular">DIN Next Regular (النصوص المتوسطة)</span>
              <span className="weight-item w-light">DIN Next Light (الفقرات والتفاصيل)</span>
            </div>
          </div>

          <div className="font-hierarchy-preview">
            <div className="preview-row">
              <span className="hierarchy-label">Main Title (60pt)</span>
              <h1 style={{ fontSize: '2.5rem', fontWeight: 900, color: 'var(--color-navy)' }}>وجهة 2026</h1>
            </div>
            <div className="preview-row">
              <span className="hierarchy-label">Subtitle (50pt)</span>
              <h2 style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--color-royal)' }}>حسن اختيارك هو بداية مشوارك</h2>
            </div>
            <div className="preview-row">
              <span className="hierarchy-label">Section Header (40pt)</span>
              <h3 style={{ fontSize: '1.6rem', fontWeight: 400, color: 'var(--color-orange)' }}>خلي ديما عندك وجهة</h3>
            </div>
            <div className="preview-row">
              <span className="hierarchy-label">Body Text (20pt)</span>
              <p style={{ fontSize: '1rem', color: 'var(--text-secondary)' }}>
                مشروع إرشادي وتنموي للشباب يعمل تحت مظلة الهلال الأحمر بنغازي.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Merchandise Mockups Grid */}
      <section className="merchandise-section">
        <div className="section-header-row">
          <ShoppingBag className="brand-sec-icon" size={28} />
          <h2>{t('brand.merch_title')}</h2>
        </div>

        {/* Category Menu filter */}
        <div className="merch-filter-menu">
          {merchCategories.map(cat => (
            <button
              key={cat.id}
              className={`merch-filter-btn glass-panel ${activeCategory === cat.id ? 'active' : ''}`}
              onClick={() => setActiveCategory(cat.id)}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        <motion.div 
          layout 
          className="merchandise-gallery-grid"
        >
          <AnimatePresence mode="popLayout">
            {filteredMerchandise.map((item, idx) => (
              <motion.div 
                layout
                key={item.titleEn}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="glass-panel merch-card"
                whileHover={{ y: -6 }}
              >
                <div className="merch-img-container">
                  <img src={item.img} alt={item.titleEn} className="merch-img" loading="lazy" />
                </div>
                <div className="merch-card-footer">
                  <h3>{isRtl ? item.titleAr : item.titleEn}</h3>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>
    </div>
  );
}
