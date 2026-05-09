import { useState } from "react";

const ats = [
  {
    id: 1,
    name: "Zoho Recruit",
    nameAr: "زوهو ريكروت",
    icon: "Z",
    iconColor: "#e11d48",
    statusColor: "#10b981",
    pricing: "مجاني للأبد",
    pricingBadge: "#10b981",
    highlight: "الأشمل في الخطة المجانية",
    bestFor: "فرق HR الداخلية والوكالات — تكامل كامل مع Zoho Suite",
    freeFeatures: [
      "مسؤول توظيف واحد (1 user)",
      "وظيفة نشطة واحدة (1 active job)",
      "مزامنة البريد الإلكتروني",
      "تكامل مع لوحات التوظيف",
      "AI لمطابقة السيرة الذاتية مع الوظيفة",
      "صفحة وظائف مخصصة للشركة",
      "تقارير أساسية",
    ],
    limitations: ["مستخدم واحد فقط", "وظيفة نشطة واحدة فقط"],
    platforms: ["Web", "iOS", "Android"],
    howItWorks: [
      "التسجيل مجاناً على zohorecruit.com — لا بطاقة مطلوبة",
      "إنشاء ملف الشركة وصفحة الوظائف الخاصة بالمؤسسة",
      "نشر الوظيفة تلقائياً على لوحات التوظيف المجانية",
      "استقبال الطلبات وعرض السير الذاتية في Pipeline مرئي",
      "استخدام AI لمطابقة أفضل المرشحين تلقائياً",
      "التواصل مع المرشحين عبر البريد الإلكتروني من داخل النظام",
      "تتبع مراحل التوظيف: تقديم ← مراجعة ← مقابلة ← عرض ← تعيين",
    ],
    linkedinIntegration: "جزئي (يحتاج خطة مدفوعة للاستيراد المباشر)",
    aiFeatures: "AI لمطابقة السيرة الذاتية ✓",
    teamMgmt: "مستخدم واحد فقط في الخطة المجانية",
    reports: "تقارير أساسية",
  },
  {
    id: 2,
    name: "Breezy HR",
    nameAr: "بريزي HR",
    icon: "B",
    iconColor: "#0ea5e9",
    statusColor: "#10b981",
    pricing: "Bootstrap Plan — مجاني للأبد",
    pricingBadge: "#10b981",
    highlight: "الأفضل للفرق الكبيرة — مستخدمون غير محدودون",
    bestFor: "فرق التوظيف المتعددة — مستخدمون غير محدودون بدون رسوم",
    freeFeatures: [
      "مستخدمون غير محدودون ✨",
      "وظيفة نشطة واحدة",
      "مرشحون غير محدودون",
      "Pipeline مرئي Drag & Drop",
      "Video Interviews مدمجة",
      "نشر على لوحات التوظيف",
      "Chrome Extension لاستيراد المرشحين",
      "تكامل مع LinkedIn وSlack",
      "دعم متعدد اللغات",
      "GDPR Compliance مجاني",
    ],
    limitations: ["وظيفة نشطة واحدة فقط", "Resume Parsing غير متاح في الخطة المجانية"],
    platforms: ["Web", "iOS", "Android"],
    howItWorks: [
      "التسجيل على breezy.hr مجاناً — الإعداد في 30 دقيقة",
      "إضافة أعضاء الفريق بدون حد (مجاني)",
      "إنشاء Pipeline بمراحل مخصصة: Applied → Reviewed → Interview → Offer",
      "نشر الوظيفة على LinkedIn وIndeed وغيرها بضغطة واحدة",
      "إجراء Video Interviews مدمجة للمقابلات الأولية",
      "تفعيل ميزة Bias Reduction لتجنب التحيز في الاختيار",
      "متابعة كل مرشح عبر Dashboard موحد مع كامل الفريق",
    ],
    linkedinIntegration: "تكامل مع LinkedIn ✓ (الخطة المجانية)",
    aiFeatures: "AI Candidate Matching (إضافة اختيارية)",
    teamMgmt: "غير محدود ✓",
    reports: "تقارير أساسية",
  },
  {
    id: 3,
    name: "Loxo",
    nameAr: "لوكسو",
    icon: "L",
    iconColor: "#8b5cf6",
    statusColor: "#10b981",
    pricing: "Free Forever — مجاني للأبد",
    pricingBadge: "#10b981",
    highlight: "الأفضل للشركات الصغيرة — وظائف غير محدودة",
    bestFor: "الشركات الناشئة وفرق التوظيف الصغيرة (حتى 5 مستخدمين)",
    freeFeatures: [
      "حتى 5 مستخدمين مجاناً",
      "وظائف ومشاريع غير محدودة ✨",
      "ATS + CRM مدمجان معاً",
      "Smart Grid Pipeline View",
      "Client Portal للعملاء",
      "Chrome Extension لاستيراد المرشحين",
      "Task Management",
      "Resume Forwarding للمديرين",
      "تزامن تلقائي للتواصل والنشاط",
    ],
    limitations: ["لا يوجد AI Sourcing في الخطة المجانية", "لا يوجد Multi-channel outreach تلقائي"],
    platforms: ["Web", "Mobile"],
    howItWorks: [
      "التسجيل على loxo.co مجاناً — إضافة حتى 5 مستخدمين",
      "بناء قاعدة بيانات المرشحين باستيراد CSV أو عبر Chrome Extension",
      "إنشاء وظائف غير محدودة وتوزيعها على مراحل Pipeline",
      "استخدام CRM المدمج لمتابعة علاقات المرشحين والعملاء",
      "إرسال السير الذاتية للمديرين عبر ميزة Resume Forwarding",
      "متابعة كل التواصل والنشاط تلقائياً في ملف كل مرشح",
      "استخدام Client Portal لإطلاع أصحاب العمل على التقدم",
    ],
    linkedinIntegration: "Chrome Extension (استيراد يدوي)",
    aiFeatures: "AI Sourcing في الخطة المدفوعة فقط",
    teamMgmt: "حتى 5 مستخدمين مجاناً",
    reports: "تقارير وتحليلات أساسية",
  },
  {
    id: 4,
    name: "SmartRecruiters",
    nameAr: "سمارت ريكروترز",
    icon: "SR",
    iconColor: "#f59e0b",
    statusColor: "#10b981",
    pricing: "SmartStart — مجاني للأبد",
    pricingBadge: "#10b981",
    highlight: "الأفضل للشركات المتوسطة — 10 وظائف نشطة",
    bestFor: "الشركات متوسطة الحجم التي تحتاج نشراً واسعاً وتعاون الفريق",
    freeFeatures: [
      "10 وظائف نشطة في آن واحد ✨",
      "صفحة وظائف مخصصة بلوجو وألوان الشركة",
      "نشر على لوحات توظيف متعددة",
      "تعاون الفريق في مراجعة المرشحين",
      "Candidate Pipeline مرئي",
      "نشر على LinkedIn وIndeed مجاناً",
      "تقارير أساسية",
    ],
    limitations: ["ميزات AI متقدمة في الخطة المدفوعة فقط", "تكامل محدود مع أنظمة HR"],
    platforms: ["Web", "iOS", "Android"],
    howItWorks: [
      "التسجيل على smartrecruiters.com واختيار خطة SmartStart المجانية",
      "إنشاء صفحة وظائف احترافية بلوجو وألوان الشركة",
      "نشر حتى 10 وظائف على LinkedIn وIndeed وغيرها دفعة واحدة",
      "إضافة أعضاء الفريق لمراجعة المرشحين والتعليق عليهم",
      "تحريك المرشحين عبر مراحل Pipeline بالسحب والإفلات",
      "إرسال عروض العمل مباشرة من النظام",
      "مراجعة تقارير الأداء لكل وظيفة",
    ],
    linkedinIntegration: "نشر مباشر على LinkedIn ✓",
    aiFeatures: "AI Matching في الخطة المدفوعة",
    teamMgmt: "فريق كامل بدون حد",
    reports: "تقارير أساسية + تحليل مصادر التوظيف",
  },
  {
    id: 5,
    name: "Freshteam",
    nameAr: "فريش تيم",
    icon: "FT",
    iconColor: "#22c55e",
    statusColor: "#3b82f6",
    pricing: "مجاني للشركات حتى 50 موظف",
    pricingBadge: "#3b82f6",
    highlight: "ATS + HR في منظومة واحدة",
    bestFor: "الشركات الصغيرة (حتى 50 موظف) التي تريد HR وتوظيف في نظام واحد",
    freeFeatures: [
      "حتى 3 وظائف نشطة",
      "Resume Parsing تلقائي",
      "Pipeline بأسلوب Kanban",
      "Team Inbox للتواصل مع المرشحين",
      "تكامل مع لوحات التوظيف المجانية",
      "Social Sourcing من LinkedIn وGlassdoor",
      "تطبيق موبايل",
      "إدارة إجازات الموظفين (HR)",
    ],
    limitations: ["مجاني فقط للشركات حتى 50 موظف", "3 وظائف نشطة فقط", "لا يوجد Onboarding في الخطة المجانية"],
    platforms: ["Web", "iOS", "Android"],
    howItWorks: [
      "التسجيل على freshteam.com — مجاني للشركات حتى 50 موظف",
      "إنشاء صفحة وظائف وربطها بموقع الشركة",
      "نشر الوظائف على LinkedIn وGlassdoor وغيرها",
      "استقبال الطلبات في Team Inbox موحد",
      "تحليل السير الذاتية تلقائياً وتنظيمها في لوحة Kanban",
      "إضافة الفريق لمشاركة ملاحظات المقابلات وتقييم المرشحين",
      "إدارة إجازات وبيانات الموظفين من نفس النظام",
    ],
    linkedinIntegration: "Social Sourcing من LinkedIn ✓",
    aiFeatures: "Resume Parsing بـ AI ✓",
    teamMgmt: "فريق كامل",
    reports: "تقارير Kanban وتحليلات بسيطة",
  },
  {
    id: 6,
    name: "OpenCATS",
    nameAr: "أوبن كاتس",
    icon: "OC",
    iconColor: "#64748b",
    statusColor: "#f59e0b",
    pricing: "مجاني 100% — Open Source",
    pricingBadge: "#8b5cf6",
    highlight: "مجاني 100% بلا حدود — يحتاج إعداداً تقنياً",
    bestFor: "الشركات التي لديها فريق تقني ولا تريد دفع أي رسوم أبداً",
    freeFeatures: [
      "مجاني بالكامل بلا أي رسوم ✨",
      "مستخدمون غير محدودون",
      "وظائف غير محدودة",
      "مرشحون غير محدودون",
      "تخصيص كامل للنظام",
      "استضافة على سيرفر الشركة الخاص",
      "خصوصية كاملة — لا بيانات ترسل لطرف ثالث",
      "تكامل مع لوحات التوظيف",
    ],
    limitations: ["يحتاج إعداداً تقنياً (Technical Setup)", "لا يوجد دعم فني رسمي", "واجهة أقل حداثة"],
    platforms: ["Web (Self-hosted)"],
    howItWorks: [
      "تحميل OpenCATS من opencats.org مجاناً",
      "الفريق التقني يثبّته على سيرفر الشركة",
      "تخصيص مراحل Pipeline حسب احتياجات الشركة",
      "إضافة مستخدمين غير محدودين بأدوار مختلفة",
      "نشر الوظائف وإدارة المرشحين بشكل كامل",
      "كل البيانات تبقى على سيرفر الشركة — خصوصية 100%",
    ],
    linkedinIntegration: "يحتاج إعداداً يدوياً",
    aiFeatures: "لا يوجد AI",
    teamMgmt: "غير محدود ✓",
    reports: "تقارير أساسية قابلة للتخصيص",
  },
];

const comparisonData = [
  { feature: "مجاني للأبد",       zoho: "✓",         breezy: "✓",            loxo: "✓",         smart: "✓",         fresh: "✓*",        opencats: "✓" },
  { feature: "الوظائف النشطة",    zoho: "1",         breezy: "1",            loxo: "غير محدود", smart: "10",        fresh: "3",         opencats: "غير محدود" },
  { feature: "عدد المستخدمين",    zoho: "1",         breezy: "غير محدود ✨", loxo: "5",         smart: "غير محدود",fresh: "غير محدود", opencats: "غير محدود" },
  { feature: "تكامل LinkedIn",    zoho: "جزئي",      breezy: "✓",            loxo: "Chrome",    smart: "✓",         fresh: "✓",         opencats: "يدوي" },
  { feature: "ميزات AI",          zoho: "✓",         breezy: "اختياري",      loxo: "مدفوع",     smart: "مدفوع",     fresh: "✓",         opencats: "✗" },
  { feature: "Video Interviews",  zoho: "✗",         breezy: "✓ مجاني",      loxo: "✗",         smart: "✗",         fresh: "✗",         opencats: "✗" },
  { feature: "تطبيق موبايل",      zoho: "✓",         breezy: "✓",            loxo: "✓",         smart: "✓",         fresh: "✓",         opencats: "✗" },
  { feature: "إدارة HR",          zoho: "✗",         breezy: "✗",            loxo: "✗",         smart: "✗",         fresh: "✓",         opencats: "✗" },
  { feature: "Open Source",       zoho: "✗",         breezy: "✗",            loxo: "✗",         smart: "✗",         fresh: "✗",         opencats: "✓ ✨" },
];

export default function App() {
  const [activeTab, setActiveTab] = useState("systems");
  const [selectedId, setSelectedId] = useState(null);

  const selected = ats.find(s => s.id === selectedId) ?? null;

  function toggleSelect(id) {
    setSelectedId(prev => (prev === id ? null : id));
  }

  return (
    <div dir="rtl" style={{ fontFamily: "'Cairo','Tajawal',sans-serif", background: "#0a0a14", minHeight: "100vh", color: "#e2e8f0" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;900&display=swap');
        .card { background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.08); border-radius: 14px; padding: 18px; cursor: pointer; transition: all 0.25s ease; }
        .card:hover { background: rgba(255,255,255,0.07); transform: translateY(-2px); box-shadow: 0 8px 30px rgba(0,0,0,0.4); }
        .card.active { border-color: #6366f1; background: rgba(99,102,241,0.08); }
        .tab { padding: 9px 18px; border-radius: 9px; border: 1px solid rgba(255,255,255,0.12); background: transparent; color: #94a3b8; cursor: pointer; font-family: 'Cairo',sans-serif; font-size: 13px; font-weight: 700; transition: all 0.2s; }
        .tab.on { background: #6366f1; color: #fff; border-color: #6366f1; }
        .step-row { display: flex; gap: 10px; padding: 9px 0; border-bottom: 1px solid rgba(255,255,255,0.05); }
        .step-row:last-child { border-bottom: none; }
        .feat-row { display: grid; grid-template-columns: 1.4fr repeat(6,1fr); gap: 4px; padding: 9px 12px; font-size: 11px; border-top: 1px solid rgba(255,255,255,0.05); align-items: center; }
        .feat-row:nth-child(even) { background: rgba(255,255,255,0.02); }
        .cv { color: #34d399; font-weight: 800; }
        .cx { color: #f87171; font-weight: 800; }
        .cm { color: #fbbf24; font-weight: 700; }
        .panel { background: rgba(255,255,255,0.04); border: 1px solid rgba(99,102,241,0.4); border-radius: 16px; padding: 22px; margin-top: 4px; }
      `}</style>

      {/* Header */}
      <div style={{ background: "linear-gradient(135deg,#1e1b4b,#312e81)", padding: "28px 20px 24px", borderBottom: "1px solid rgba(255,255,255,0.1)" }}>
        <div style={{ maxWidth: 860, margin: "0 auto" }}>
          <div style={{ fontSize: 12, color: "#a5b4fc", marginBottom: 6, fontWeight: 700, letterSpacing: 2 }}>دليل مُراجَع ومُحدَّث — مايو 2026</div>
          <div style={{ fontWeight: 900, fontSize: 24, marginBottom: 8, lineHeight: 1.3 }}>
            مقارنة أنظمة ATS المجانية<br />
            <span style={{ color: "#818cf8" }}>بدون حد زمني</span>
          </div>
          <div style={{ fontSize: 13, color: "#c7d2fe", lineHeight: 1.7, maxWidth: 520 }}>
            أفضل أنظمة إدارة المرشحين المجانية للأبد — مراجعة شاملة لـ 6 أنظمة مع طريقة عمل كل منها
          </div>
          <div style={{ display: "flex", gap: 8, marginTop: 18, flexWrap: "wrap" }}>
            {[{ k: "systems", l: "الأنظمة" }, { k: "compare", l: "مقارنة" }, { k: "guide", l: "كيف تختار" }].map(t => (
              <button key={t.k} className={`tab ${activeTab === t.k ? "on" : ""}`} onClick={() => setActiveTab(t.k)}>{t.l}</button>
            ))}
          </div>
        </div>
      </div>

      <div style={{ maxWidth: 860, margin: "0 auto", padding: "20px 14px" }}>

        {/* ── SYSTEMS ── */}
        {activeTab === "systems" && (
          <div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(255px,1fr))", gap: 14, marginBottom: 18 }}>
              {ats.map(s => (
                <div key={s.id} className={`card ${selectedId === s.id ? "active" : ""}`} onClick={() => toggleSelect(s.id)}>
                  <div style={{ display: "flex", alignItems: "center", gap: 11, marginBottom: 13 }}>
                    <div style={{ width: 42, height: 42, borderRadius: 11, background: `linear-gradient(135deg,${s.iconColor}40,${s.iconColor}20)`, border: `1.5px solid ${s.iconColor}60`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 900, color: s.iconColor, flexShrink: 0 }}>{s.icon}</div>
                    <div>
                      <div style={{ fontWeight: 800, fontSize: 15 }}>{s.name}</div>
                      <div style={{ fontSize: 11, color: "#94a3b8" }}>{s.nameAr}</div>
                    </div>
                  </div>

                  <div style={{ background: `${s.pricingBadge}18`, border: `1px solid ${s.pricingBadge}40`, borderRadius: 8, padding: "7px 11px", marginBottom: 11 }}>
                    <div style={{ fontSize: 10, color: "#94a3b8", marginBottom: 2, fontWeight: 700 }}>التسعير</div>
                    <div style={{ fontSize: 12, fontWeight: 800, color: s.pricingBadge }}>{s.pricing}</div>
                  </div>

                  <div style={{ fontSize: 12, color: "#cbd5e1", marginBottom: 11, lineHeight: 1.5 }}>{s.bestFor}</div>

                  <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 10 }}>
                    {s.platforms.map(p => (
                      <span key={p} style={{ fontSize: 10, padding: "2px 8px", borderRadius: 6, background: "rgba(255,255,255,0.08)", color: "#cbd5e1", fontWeight: 600 }}>{p}</span>
                    ))}
                  </div>

                  <div style={{ fontSize: 11, color: s.statusColor, fontWeight: 700, display: "flex", alignItems: "center", gap: 5 }}>
                    <span style={{ width: 6, height: 6, borderRadius: "50%", background: s.statusColor, display: "inline-block" }} />
                    {s.highlight}
                  </div>

                  <div style={{ fontSize: 11, color: "#6366f1", marginTop: 10, textAlign: "center" }}>
                    {selectedId === s.id ? "▲ إخفاء التفاصيل" : "▼ عرض كيفية العمل والميزات"}
                  </div>
                </div>
              ))}
            </div>

            {/* Detail Panel */}
            {selected && (
              <div className="panel">
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
                  <div style={{ width: 48, height: 48, borderRadius: 13, background: `linear-gradient(135deg,${selected.iconColor}40,${selected.iconColor}20)`, border: `2px solid ${selected.iconColor}70`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, fontWeight: 900, color: selected.iconColor }}>{selected.icon}</div>
                  <div>
                    <div style={{ fontWeight: 900, fontSize: 18 }}>{selected.name}</div>
                    <div style={{ fontSize: 12, color: "#94a3b8" }}>دليل الاستخدام الكامل</div>
                  </div>
                </div>

                {/* Quick Stats */}
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 18 }}>
                  {[
                    { label: "تكامل LinkedIn", val: selected.linkedinIntegration },
                    { label: "ميزات AI",        val: selected.aiFeatures },
                    { label: "إدارة الفريق",    val: selected.teamMgmt },
                    { label: "التقارير",         val: selected.reports },
                  ].map(item => (
                    <div key={item.label} style={{ background: "rgba(255,255,255,0.04)", borderRadius: 10, padding: "12px 14px" }}>
                      <div style={{ fontSize: 10, color: "#64748b", marginBottom: 4, fontWeight: 700 }}>{item.label}</div>
                      <div style={{ fontSize: 12, fontWeight: 700, color: "#e2e8f0" }}>{item.val}</div>
                    </div>
                  ))}
                </div>

                {/* Features + Limitations */}
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 18 }}>
                  <div>
                    <div style={{ fontSize: 12, fontWeight: 800, color: "#86efac", marginBottom: 10 }}>✅ الميزات المجانية:</div>
                    {selected.freeFeatures.map((f, i) => (
                      <div key={i} style={{ fontSize: 12, color: "#e2e8f0", padding: "4px 0", borderBottom: "1px solid rgba(255,255,255,0.05)", display: "flex", gap: 7 }}>
                        <span style={{ color: "#34d399" }}>◈</span>{f}
                      </div>
                    ))}
                  </div>
                  <div>
                    <div style={{ fontSize: 12, fontWeight: 800, color: "#fca5a5", marginBottom: 10 }}>⚠️ القيود:</div>
                    {selected.limitations.map((l, i) => (
                      <div key={i} style={{ fontSize: 12, color: "#e2e8f0", padding: "4px 0", borderBottom: "1px solid rgba(255,255,255,0.05)", display: "flex", gap: 7 }}>
                        <span style={{ color: "#f87171" }}>—</span>{l}
                      </div>
                    ))}
                  </div>
                </div>

                {/* How It Works */}
                <div>
                  <div style={{ fontSize: 13, fontWeight: 800, color: "#a5b4fc", marginBottom: 12 }}>🔧 كيفية العمل خطوة بخطوة:</div>
                  {selected.howItWorks.map((step, i) => (
                    <div key={i} className="step-row">
                      <div style={{ width: 24, height: 24, borderRadius: "50%", background: `linear-gradient(135deg,${selected.iconColor}50,${selected.iconColor}25)`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 900, color: selected.iconColor, flexShrink: 0 }}>{i + 1}</div>
                      <div style={{ fontSize: 13, color: "#e2e8f0", lineHeight: 1.6 }}>{step}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* ── COMPARE ── */}
        {activeTab === "compare" && (
          <div>
            <div style={{ fontWeight: 900, fontSize: 17, marginBottom: 4 }}>مقارنة الميزات الأساسية</div>
            <div style={{ fontSize: 12, color: "#94a3b8", marginBottom: 16 }}>جميع الأنظمة مجانية للأبد — المقارنة على الخطط المجانية فقط</div>

            <div style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 14, overflow: "hidden" }}>
              <div style={{ display: "grid", gridTemplateColumns: "1.4fr repeat(6,1fr)", gap: 4, padding: "12px", background: "rgba(99,102,241,0.2)", fontSize: 11, fontWeight: 900 }}>
                <div>الميزة</div>
                {ats.map(s => <div key={s.id} style={{ color: s.iconColor, textAlign: "center" }}>{s.name.split(" ")[0]}</div>)}
              </div>
              {comparisonData.map((row, i) => (
                <div key={i} className="feat-row">
                  <div style={{ fontWeight: 700, fontSize: 12 }}>{row.feature}</div>
                  {[row.zoho, row.breezy, row.loxo, row.smart, row.fresh, row.opencats].map((val, j) => (
                    <div key={j} style={{ textAlign: "center" }} className={val.includes("✓") ? "cv" : val.includes("✗") ? "cx" : "cm"}>{val}</div>
                  ))}
                </div>
              ))}
            </div>
            <div style={{ marginTop: 10, fontSize: 11, color: "#64748b" }}>* Freshteam مجاني فقط للشركات حتى 50 موظف</div>
          </div>
        )}

        {/* ── GUIDE ── */}
        {activeTab === "guide" && (
          <div>
            <div style={{ fontWeight: 900, fontSize: 17, marginBottom: 16 }}>🎯 كيف تختار النظام المناسب؟</div>

            {[
              { q: "فريق صغير (1-5 أشخاص) وتوظيف محدود؟",          a: "Zoho Recruit أو Loxo",         why: "Zoho للمستخدم الواحد مع AI مجاني. Loxo لـ 5 مستخدمين بوظائف غير محدودة.",                     color: "#e11d48" },
              { q: "فريق كبير يريد تعاوناً بدون تكلفة؟",            a: "Breezy HR",                    why: "الوحيد الذي يوفر مستخدمين غير محدودين مجاناً مع Video Interviews مدمجة.",                     color: "#0ea5e9" },
              { q: "الحاجة لـ 10 وظائف نشطة في آن واحد؟",          a: "SmartRecruiters (SmartStart)", why: "الأفضل في الخطط المجانية من حيث عدد الوظائف النشطة.",                                          color: "#f59e0b" },
              { q: "شركة أقل من 50 موظف وتريد HR + توظيف معاً؟",   a: "Freshteam",                    why: "النظام الوحيد الذي يجمع التوظيف وإدارة الموظفين (إجازات، بيانات) في مكان واحد.",              color: "#22c55e" },
              { q: "الحاجة لخصوصية كاملة وبدون أي رسوم أبداً؟",   a: "OpenCATS",                     why: "مجاني 100% — كل البيانات على سيرفر الشركة — لكن يحتاج فريقاً تقنياً للإعداد.",                color: "#64748b" },
              { q: "البدء الفوري بأقل تعقيد ممكن؟",                 a: "Breezy HR أو SmartRecruiters", why: "الأسرع في الإعداد والأسهل في الاستخدام من اليوم الأول.",                                       color: "#8b5cf6" },
            ].map((item, i) => (
              <div key={i} style={{ background: "rgba(255,255,255,0.04)", border: `1px solid ${item.color}30`, borderRight: `3px solid ${item.color}`, borderRadius: 12, padding: "16px 18px", marginBottom: 12 }}>
                <div style={{ fontSize: 13, color: "#94a3b8", marginBottom: 6 }}>❓ {item.q}</div>
                <div style={{ fontWeight: 900, fontSize: 15, color: item.color, marginBottom: 5 }}>← {item.a}</div>
                <div style={{ fontSize: 12, color: "#cbd5e1" }}>{item.why}</div>
              </div>
            ))}

            <div style={{ background: "linear-gradient(135deg,rgba(16,185,129,0.12),rgba(6,95,70,0.12))", border: "1px solid rgba(16,185,129,0.3)", borderRadius: 12, padding: "16px 18px", marginTop: 8 }}>
              <div style={{ fontWeight: 800, fontSize: 14, color: "#34d399", marginBottom: 8 }}>💡 التوصية العامة للبدء</div>
              <div style={{ fontSize: 13, color: "#a7f3d0", lineHeight: 1.9 }}>
                البدء بـ <strong>Breezy HR</strong> (مجاني، مستخدمون غير محدودون، Video Interviews) ←
                عند الحاجة لوظائف أكثر يمكن الانتقال إلى <strong>SmartRecruiters</strong> (10 وظائف) ←
                للشركات التي تمتلك فريقاً تقنياً وتريد خصوصية كاملة: <strong>OpenCATS</strong>
              </div>
            </div>
          </div>
        )}

      </div>

      <div style={{ borderTop: "1px solid rgba(255,255,255,0.07)", padding: "14px 20px", textAlign: "center", fontSize: 11, color: "#334155", marginTop: 16 }}>
        مايو 2026 — جميع الأنظمة مجانية للأبد بدون حد زمني
      </div>
    </div>
  );
}
