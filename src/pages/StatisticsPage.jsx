import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import { BarChart3, Users2, Brain, ShieldAlert, Award } from 'lucide-react';
import '../styles/StatisticsPage.css';

export default function StatisticsPage() {
  const { t, i18n } = useTranslation();
  const isRtl = i18n.language === 'ar';
  const [activeTab, setActiveTab] = useState('general');

  // Tab definitions
  const tabs = [
    { id: 'general', label: isRtl ? "المؤشرات العامة والسنوات" : "General & Academic Years", icon: <Users2 size={18} /> },
    { id: 'colleges', label: isRtl ? "تفضيلات الكليات" : "College Preferences", icon: <BarChart3 size={18} /> },
    { id: 'skills', label: isRtl ? "المهارات والهوايات" : "Skills & Hobbies", icon: <Brain size={18} /> },
    { id: 'influences', label: isRtl ? "المؤثرات والمدارس" : "Influences & Schools", icon: <Award size={18} /> }
  ];

  // Helper variants for animation
  const containerVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.5, ease: "easeOut", staggerChildren: 0.08 }
    },
    exit: { opacity: 0, y: -15, transition: { duration: 0.3 } }
  };

  const itemVariants = {
    hidden: { scale: 0.95, opacity: 0 },
    visible: { scale: 1, opacity: 1, transition: { duration: 0.4 } }
  };

  // 1. General Metrics
  const generalMetrics = [
    { label: isRtl ? "إجمالي الطلبة المستهدفين" : "Total Reached Students", value: "1,928", desc: isRtl ? "طلبة ثانوية مشاركين في الاستبيان" : "High school respondents in Benghazi" },
    { label: isRtl ? "عدد المدارس المغطاة" : "Covered Schools", value: "27", desc: isRtl ? "مدارس ثانوية عامة وخاصة" : "Public & private secondary schools" },
    { label: isRtl ? "نسبة الإناث المشاركات" : "Female Representation", value: "72%", desc: isRtl ? "1,388 طالبة مشاركة" : "1,388 Female students" },
    { label: isRtl ? "نسبة الذكور المشاركين" : "Male Representation", value: "28%", desc: isRtl ? "540 طالباً مشاركاً" : "540 Male students" }
  ];

  // 2. Academic Year Distribution
  const academicYears = [
    { label: isRtl ? "السنة الثالثة ثانوي علمي" : "3rd Year Scientific", count: 1041, pct: 54 },
    { label: isRtl ? "السنة الأولى ثانوي" : "1st Year Secondary", count: 275, pct: 14.2 },
    { label: isRtl ? "السنة الثالثة ثانوي أدبي" : "3rd Year Literary", count: 259, pct: 13.4 },
    { label: isRtl ? "السنة الثانية ثانوي علمي" : "2nd Year Scientific", count: 253, pct: 13.1 },
    { label: isRtl ? "السنة الثانية ثانوي أدبي" : "2nd Year Literary", count: 100, pct: 5.3 }
  ];

  // 3. Top Desired Colleges
  const overallColleges = [
    { name: isRtl ? "كلية الهندسة" : "College of Engineering", count: 600, pct: 31 },
    { name: isRtl ? "كلية الطب البشري" : "College of Human Medicine", count: 334, pct: 17.3 },
    { name: isRtl ? "كلية القانون" : "College of Law", count: 314, pct: 16.3 },
    { name: isRtl ? "كلية الاقتصاد" : "College of Economics", count: 278, pct: 14.4 },
    { name: isRtl ? "كلية تقنية المعلومات" : "College of IT", count: 195, pct: 10.1 },
    { name: isRtl ? "كلية طب الأسنان" : "College of Dentistry", count: 192, pct: 9.9 },
    { name: isRtl ? "كلية اللغات" : "College of Languages", count: 166, pct: 8.6 },
    { name: isRtl ? "كلية الصيدلة" : "College of Pharmacy", count: 122, pct: 6.3 }
  ];

  const scientificColleges = [
    { name: isRtl ? "كلية الهندسة" : "College of Engineering", count: 520 },
    { name: isRtl ? "كلية الطب البشري" : "College of Human Medicine", count: 279 },
    { name: isRtl ? "كلية تقنية المعلومات" : "College of IT", count: 172 },
    { name: isRtl ? "كلية طب الأسنان" : "College of Dentistry", count: 164 },
    { name: isRtl ? "كلية الاقتصاد" : "College of Economics", count: 160 }
  ];

  const literaryColleges = [
    { name: isRtl ? "كلية القانون" : "College of Law", count: 199 },
    { name: isRtl ? "كلية اللغات" : "College of Languages", count: 80 },
    { name: isRtl ? "كلية الاقتصاد" : "College of Economics", count: 76 },
    { name: isRtl ? "كلية الآداب" : "College of Arts", count: 42 },
    { name: isRtl ? "كلية الإعلام" : "College of Media", count: 30 }
  ];

  // 4. Skills & Hobbies
  const demandedSkills = [
    { name: isRtl ? "اللغات الأجنبية (الإنجليزية)" : "Foreign Languages (English)", count: 626, color: "var(--color-navy)" },
    { name: isRtl ? "الإلقاء والتواصل والخطابة" : "Public Speaking & Communication", count: 251, color: "var(--color-royal)" },
    { name: isRtl ? "البرمجة والتطوير البرمجي" : "Programming & Development", count: 92, color: "var(--color-orange)" },
    { name: isRtl ? "تنظيم الوقت وإدارة المهام" : "Time Management", count: 84, color: "var(--color-red)" },
    { name: isRtl ? "مهارات الحاسوب الأساسية" : "Basic Computer Skills", count: 70, color: "#0ea5e9" },
    { name: isRtl ? "الذكاء الاصطناعي وعلوم البيانات" : "AI & Data Science", count: 52, color: "#10b981" },
    { name: isRtl ? "الإسعافات الأولية" : "First Aid", count: 48, color: "#f59e0b" }
  ];

  const favoriteHobbies = [
    { name: isRtl ? "الرسم والتلوين" : "Drawing & Painting", count: 215 },
    { name: isRtl ? "الأنشطة الرياضية والألعاب البدنية" : "Sports & Athletics", count: 89 },
    { name: isRtl ? "ركوب الخيل" : "Horseback Riding", count: 55 },
    { name: isRtl ? "التصوير الفوتوغرافي" : "Photography", count: 42 },
    { name: isRtl ? "الطبخ وصنع المأكولات" : "Cooking & Culinary Arts", count: 31 },
    { name: isRtl ? "الموسيقى والعزف" : "Music & Playing Instruments", count: 31 },
    { name: isRtl ? "الكتابة والتأليف" : "Creative Writing", count: 26 }
  ];

  // 5. Influences & Role Models
  const mainInfluences = [
    { source: isRtl ? "لا يوجد تأثير خارجي (قرار ذاتي)" : "No External Influence (Self-Driven)", count: 1077, pct: 66 },
    { source: isRtl ? "أفراد من العائلة" : "Family Members", count: 495, pct: 30 },
    { source: isRtl ? "الأصدقاء" : "Friends", count: 28, pct: 1.7 },
    { source: isRtl ? "شخصية عامة أو مشهورة" : "Public Figures", count: 18, pct: 1.1 },
    { source: isRtl ? "المعلمون" : "Teachers", count: 15, pct: 0.9 }
  ];

  const roleModels = [
    { group: isRtl ? "لا توجد قدوة محددة" : "No Specific Role Model", count: 1009, pct: 52.3 },
    { group: isRtl ? "أفراد من العائلة" : "Family Members", count: 637, pct: 33 },
    { group: isRtl ? "شخصية عامة أو مشهورة" : "Public/Famous Figures", count: 162, pct: 8.4 },
    { group: isRtl ? "المعلمون" : "Teachers", count: 43, pct: 2.2 },
    { group: isRtl ? "الأصدقاء" : "Friends", count: 38, pct: 2 }
  ];

  const activeSchools = [
    { name: isRtl ? "ثانوية السد العالي (بنات)" : "Al-Sad Al-Aali Girls School", count: 153 },
    { name: isRtl ? "ثانوية السيدة حفصة (بنات)" : "Al-Sayyida Hafsa Girls School", count: 150 },
    { name: isRtl ? "ثانوية السيدة سُمية (بنات)" : "Al-Sayyida Sumayya Girls School", count: 133 },
    { name: isRtl ? "ثانوية شهداء بوزغيبة (بنات)" : "Shuhada Bouzghayba Girls School", count: 128 },
    { name: isRtl ? "ثانوية ألوية الحرية (بنات)" : "Aloeyat Al-Horreya Girls School", count: 108 },
    { name: isRtl ? "ثانوية المستقبل (بنات)" : "Al-Mustaqbal Girls School", count: 106 },
    { name: isRtl ? "ثانوية مداد المعارف (بنين)" : "Medad Al-Ma'aref Boys School", count: 104 },
    { name: isRtl ? "مركز المتفوقين (مختلط)" : "Center for Gifted Students", count: 103 }
  ];

  return (
    <div className="statistics-page">
      {/* Page Header */}
      <header className="page-header">
        <h1 className="page-title">{t('stats.title')}</h1>
        <p className="page-subtitle">{t('stats.subtitle')}</p>
      </header>

      {/* Tabs Menu */}
      <div className="stats-tabs-container glass-panel">
        {tabs.map((tab) => (
          <button 
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`stats-tab-btn ${activeTab === tab.id ? 'active' : ''}`}
          >
            {tab.icon}
            <span>{tab.label}</span>
            {activeTab === tab.id && (
              <motion.div layoutId="statsTabIndicator" className="stats-tab-indicator" />
            )}
          </button>
        ))}
      </div>

      {/* Tabs Panel */}
      <div className="stats-content-panel">
        <AnimatePresence mode="wait">
          {activeTab === 'general' && (
            <motion.div 
              key="general"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="tab-panel-content"
            >
              {/* Metrics Grid */}
              <div className="metrics-summary-grid">
                {generalMetrics.map((met, idx) => (
                  <motion.div key={idx} variants={itemVariants} className="glass-panel metric-card">
                    <span className="metric-card-label">{met.label}</span>
                    <span className="metric-card-value">{met.value}</span>
                    <span className="metric-card-desc">{met.desc}</span>
                  </motion.div>
                ))}
              </div>

              {/* Academic Year Chart */}
              <motion.div variants={itemVariants} className="glass-panel academic-years-card">
                <h2>{isRtl ? "التوزيع حسب السنوات الدراسية" : "Distribution by Academic Year"}</h2>
                <div className="bar-chart-vertical">
                  {academicYears.map((year, idx) => (
                    <div key={idx} className="chart-row-bar">
                      <div className="row-bar-label">
                        <strong>{year.label}</strong>
                        <span>{year.count} {isRtl ? "طالب" : "students"}</span>
                      </div>
                      <div className="row-bar-track">
                        <motion.div 
                          className="row-bar-fill fill-royal"
                          initial={{ width: 0 }}
                          animate={{ width: `${year.pct}%` }}
                          transition={{ duration: 1, delay: 0.1 }}
                        />
                      </div>
                      <span className="row-bar-pct">{year.pct}%</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          )}

          {activeTab === 'colleges' && (
            <motion.div 
              key="colleges"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="tab-panel-content"
            >
              {/* Overall desired colleges */}
              <motion.div variants={itemVariants} className="glass-panel colleges-overall-card">
                <h2>{isRtl ? "أعلى 8 كليات تفضيلاً (عام)" : "Overall Top 8 Desired Colleges"}</h2>
                <div className="bar-chart-vertical">
                  {overallColleges.map((col, idx) => (
                    <div key={idx} className="chart-row-bar">
                      <div className="row-bar-label">
                        <strong>{col.name}</strong>
                        <span>{col.count} {isRtl ? "طالب" : "students"}</span>
                      </div>
                      <div className="row-bar-track">
                        <motion.div 
                          className="row-bar-fill fill-orange"
                          initial={{ width: 0 }}
                          animate={{ width: `${col.pct * 2}%` }} /* Scaling for visual display */
                          transition={{ duration: 1 }}
                        />
                      </div>
                      <span className="row-bar-pct">{col.pct}%</span>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Side by side tracks */}
              <div className="tracks-grid">
                <motion.div variants={itemVariants} className="glass-panel track-card">
                  <h3 className="track-title scientific">{isRtl ? "تفضيلات المسار العلمي" : "Scientific Track Preferences"}</h3>
                  <div className="mini-bars-list">
                    {scientificColleges.map((col, idx) => (
                      <div key={idx} className="mini-bar-item">
                        <div className="mini-bar-header">
                          <span>{col.name}</span>
                          <strong>{col.count}</strong>
                        </div>
                        <div className="mini-bar-track">
                          <motion.div 
                            className="mini-bar-fill fill-royal"
                            initial={{ width: 0 }}
                            animate={{ width: `${(col.count / 520) * 100}%` }}
                            transition={{ duration: 0.8 }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>

                <motion.div variants={itemVariants} className="glass-panel track-card">
                  <h3 className="track-title literary">{isRtl ? "تفضيلات المسار الأدبي" : "Literary Track Preferences"}</h3>
                  <div className="mini-bars-list">
                    {literaryColleges.map((col, idx) => (
                      <div key={idx} className="mini-bar-item">
                        <div className="mini-bar-header">
                          <span>{col.name}</span>
                          <strong>{col.count}</strong>
                        </div>
                        <div className="mini-bar-track">
                          <motion.div 
                            className="mini-bar-fill fill-red"
                            initial={{ width: 0 }}
                            animate={{ width: `${(col.count / 199) * 100}%` }}
                            transition={{ duration: 0.8 }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </div>
            </motion.div>
          )}

          {activeTab === 'skills' && (
            <motion.div 
              key="skills"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="tab-panel-content"
            >
              {/* Demanded Skills list */}
              <motion.div variants={itemVariants} className="glass-panel skills-full-card">
                <h2>{t('stats.demanded_skills')}</h2>
                <div className="skills-grid-visual">
                  {demandedSkills.map((skill, idx) => (
                    <div key={idx} className="skill-visual-item">
                      <div className="skill-visual-header">
                        <strong>{skill.name}</strong>
                        <span>{skill.count} {isRtl ? "طلب" : "requests"}</span>
                      </div>
                      <div className="skill-visual-track">
                        <motion.div 
                          className="skill-visual-fill"
                          style={{ backgroundColor: skill.color }}
                          initial={{ width: 0 }}
                          animate={{ width: `${(skill.count / 626) * 100}%` }}
                          transition={{ duration: 1 }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Hobbies list */}
              <motion.div variants={itemVariants} className="glass-panel hobbies-card">
                <h2>{t('stats.hobbies')}</h2>
                <div className="hobbies-tags-cloud">
                  {favoriteHobbies.map((hobby, idx) => {
                    // Size depends on count
                    const scaleFactor = 0.8 + (hobby.count / 215) * 0.8;
                    return (
                      <motion.span 
                        key={idx}
                        className="hobby-bubble-tag glass-panel"
                        style={{ fontSize: `${scaleFactor}rem`, padding: '10px 18px', display: 'inline-flex' }}
                        whileHover={{ scale: 1.1, backgroundColor: 'var(--color-orange)', color: 'white' }}
                      >
                        {hobby.name} ({hobby.count})
                      </motion.span>
                    );
                  })}
                </div>
              </motion.div>
            </motion.div>
          )}

          {activeTab === 'influences' && (
            <motion.div 
              key="influences"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="tab-panel-content"
            >
              {/* Influences and Role models */}
              <div className="tracks-grid">
                <motion.div variants={itemVariants} className="glass-panel track-card">
                  <h3 className="track-title">{isRtl ? "الجهة الأكثر تأثيراً في اختيار التخصص" : "Main Influences on Career Choices"}</h3>
                  <div className="mini-bars-list">
                    {mainInfluences.map((inf, idx) => (
                      <div key={idx} className="mini-bar-item">
                        <div className="mini-bar-header">
                          <span>{inf.source}</span>
                          <strong>{inf.pct}%</strong>
                        </div>
                        <div className="mini-bar-track">
                          <motion.div 
                            className="mini-bar-fill fill-royal"
                            initial={{ width: 0 }}
                            animate={{ width: `${inf.pct}%` }}
                            transition={{ duration: 0.8 }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>

                <motion.div variants={itemVariants} className="glass-panel track-card">
                  <h3 className="track-title">{isRtl ? "القدوات التي حفزت الطلبة" : "Key Role Models"}</h3>
                  <div className="mini-bars-list">
                    {roleModels.map((rm, idx) => (
                      <div key={idx} className="mini-bar-item">
                        <div className="mini-bar-header">
                          <span>{rm.group}</span>
                          <strong>{rm.pct}%</strong>
                        </div>
                        <div className="mini-bar-track">
                          <motion.div 
                            className="mini-bar-fill fill-orange"
                            initial={{ width: 0 }}
                            animate={{ width: `${rm.pct}%` }}
                            transition={{ duration: 0.8 }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </div>

              {/* Active Schools */}
              <motion.div variants={itemVariants} className="glass-panel schools-active-card">
                <h2>{t('stats.active_schools')}</h2>
                <div className="schools-leaderboard-grid">
                  {activeSchools.map((school, idx) => (
                    <div key={idx} className="school-leaderboard-item glass-panel">
                      <span className="school-rank">{idx + 1}</span>
                      <span className="school-name">{school.name}</span>
                      <strong className="school-participation">
                        {school.count} {isRtl ? "مشارك" : "participants"}
                      </strong>
                    </div>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
