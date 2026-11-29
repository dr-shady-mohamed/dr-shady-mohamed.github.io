/* ==========================================================================
   Dr. Shady Mohamed Abd El-Aziz Ibrahim - Official Academic & Executive Portal
   Robust Multilingual System & Core Application Engine
   ========================================================================== */

const App = {
  currentLang: 'ar',
  activeSection: 'home',
  eventsFilter: 'all',
  eventsSearchQuery: '',
  selectedCareerTrack: 'track-marketing',
  _toastTimer: null,

  // UI Dictionary
  translations: {
    ar: {
      siteTitle: "د. شادي محمد عبد العزيز إبراهيم | بوابة أكاديمية وتنفيذية",
      monogram: "SM",
      brandName: "د. شادي محمد عبد العزيز",
      brandSub: "أكاديمي وباحث في إدارة الأعمال | قيادي ومستشار رقمي",
      
      nav: {
        home: "الرئيسية",
        about: "نبذة عني",
        cv: "السيرة الذاتية",
        leadership: "القيادة والتنفيذ",
        academic: "الخبرات الأكاديمية",
        research: "الأبحاث والمؤلفات",
        consulting: "الاستشارات والتدريب",
        huawei: "أكاديمية هواوي",
        projects: "المشروعات والابتكار",
        events: "الفعاليات والمؤتمرات",
        community: "المشاركة المجتمعية",
        media: "الصحافة والإعلام",
        gallery: "معرض الصور",
        achievements: "أبرز الإنجازات",
        timeline: "المحطات المهنية",
        minute: "دقيقة إدارة",
        learning: "مركز التعلم والتطوير",
        contact: "تواصل معي"
      },

      hero: {
        badge: "أكاديمي وباحث | مستشار تطوير الأعمال | قيادي أكاديمي وتكنولوجي",
        greeting: "أهلاً بكم في الموقع الرسمي للأستاذ",
        learnMoreBtn: "نبذة عن مسيرتي",
        downloadCvBtn: "تحميل السيرة الذاتية PDF",
        consultBtn: "طلب استشارة أو تدريب",
        contactBtn: "تواصل معي",
        currentBadgeTitle: "دكتوراه الفلسفة في إدارة الأعمال",
        currentBadgeSub: "مدرس إدارة الأعمال واستشاري التطوير الرقمي"
      },

      sections: {
        appointmentsTitle: "المناصب الحالية والمسؤوليات الأكاديمية والمهنية",
        appointmentsSubtitle: "مواقع العمل الأكاديمي والتنفيذي والاستشاري المعتمدة وفق أحدث سيرة ذاتية رسمية",
        expertiseTitle: "المجالات المهنية ومحاور الخبرة",
        expertiseSubtitle: "كفاءات متكاملة تجمع بين التأصيل الأكاديمي والتطبيق الاستشاري في عالم الأعمال والتحول الرقمي",
        aboutTitle: "السيرة والمسيرة الأكاديمية",
        aboutSubtitle: "قصة مهنية تجمع بين التعليم الجامعي، التميز البحثي، وبناء القدرات الوطنية الشابة",
        cvSectionTitle: "السيرة الذاتية الأكاديمية والتنفيذية",
        cvSectionSubtitle: "استعراض تفاعلي كامل لأقسام السيرة الذاتية مع إمكانية تحميل النسخ المعتمدة للنشر العام",
        downloadArPdf: "السيرة الذاتية باللغة العربية (PDF)",
        downloadArSub: "النسخة المعتمدة والمحدثة لعام 2026",
        downloadArBtn: "تحميل النسخة العربية (PDF)",
        downloadExecPdf: "السيرة الذاتية الدولية التنفيذية (PDF)",
        downloadExecSub: "نسخة دولية باللغة الإنجليزية مع الصورة الرسمية",
        downloadExecBtn: "تحميل السيرة التنفيذية (PDF)",
        downloadAtsPdf: "السيرة الذاتية المتوافقة مع ATS (PDF)",
        downloadAtsSub: "معايير التوظيف الدولي الخالية من التنسيقات المعقدة",
        downloadAtsBtn: "تحميل سيرة ATS (PDF)",
        academicTitle: "الخبرات الأكاديمية وضمان الجودة والاعتماد",
        academicSubtitle: "مسيرة تدريسية بالتعليم العالي منذ 2010، ودورات الجودة المعتمدة من الهيئة القومية (NAQAAE)",
        naqaaeTitle: "الدورات المعتمدة من الهيئة القومية لضمان جودة التعليم والاعتماد (NAQAAE)",
        researchTitle: "الأبحاث العلمية والمؤلفات الأكاديمية",
        researchSubtitle: "إنتاج علمي محكم وفق معايير APA 7 ومؤلفات جامعية في الإدارة والتسويق واللوجستيات",
        inPressHeading: "الأبحاث المقبولة للنشر (قيد النشر)",
        journalHeading: "الأبحاث المنشورة في المجلات العلمية المحكمة",
        confHeading: "أبحاث المؤتمرات العلمية الدولية",
        textbooksHeading: "المؤلفات الأكاديمية والمواد التعليمية الجامعية",
        featuredBookBadge: "كتاب مميز للتطوير الذاتي والمهني",
        featuredBookTag: "إصدار تفاعلي متاح للقراءة أونلاين مجاناً",
        featuredBookTitle: "إدارة اللوجستيات وسلاسل الإمداد",
        featuredBookAuthor: "تأليف: د. شادي محمد عبد العزيز إبراهيم",
        featuredBookDesc: "مرجع أكاديمي وتطبيقي شامل يهدف إلى تمكين الطلاب والباحثين ورواد الأعمال والمهنيين الراغبين في التطوير الذاتي وبناء مهارات عملية رصينة في تخطيط سلاسل الإمداد، إدارة التوريد والمشتريات، تشغيل المستودعات الذكية، ونظم النقل واللوجستيات الحديثة.",
        fbFeat1: "إدارة سلاسل التوريد والتدفقات اللوجستية",
        fbFeat2: "المشتريات وتخطيط المخزون ونماذج WMS/ERP",
        fbFeat3: "اللوجستيات الرقمية والذكاء الاصطناعي",
        fbFeat4: "دراسات حالة وتطبيقات للتطوير الذاتي",
        readFlipbookBtn: "تصفح وقراءة الكتاب التفاعلي أونلاين",
        previewToggleBtn: "معاينة مباشرة داخل الصفحة",
        b3dTitle: "إدارة اللوجستيات وسلاسل الإمداد",
        b3dSub: "إدارة اللوجستيات وسلاسل الإمداد",
        b3dAuthor: "د. شادي محمد عبد العزيز",
        b3dCta: "انقر للتصفح التفاعلي 📖",
        heroBtnCv: "استعراض السيرة الذاتية المعتمدة",
        heroBtnContact: "تواصل واستشارات الأعمال",
        heroBtnBook: "📖 تصفح كتاب اللوجستيات",
        heroWaBtn: "محادثة واتساب فورية",
        heroPhoneBtn: "اتصال هاتفي مباشر",
        dropdownNaqaae: "معايير الجودة (NAQAAE)",
        dropdownPlatforms: "المنصات التعليمية الموثوقة",
        silverMedalBadge: "إنجاز تكنولوجي على مستوى الجمهورية",
        silverMedalTitle: "المركز الثاني والميدالية الفضية بمسابقة هواوي ودعم سفيرة هواوي الطلابية",
        silverMedalDesc: "تحت قيادة وإشراف د. شادي محمد عبد العزيز لأكاديمية هواوي بمعهد راية، حقق طلاب المعهد المركز الثاني على مستوى جمهورية مصر العربية والميدالية الفضية في مسار الشبكات بمسابقة هواوي العالمية لتكنولوجيا المعلومات والاتصالات (2025–2026). وقامت إدارة الأكاديمية برعاية وتأهيل الطالبة الفائزة لتتولى دور سفيرة هواوي الطلابية الرسمية (Huawei Student Ambassador 2026/2027)، مما يعكس تميز البيئة التدريبية والأكاديمية بالمعهد.",
        huaweiSectionTitle: "أكاديمية هواوي لتكنولوجيا المعلومات والاتصالات",
        huaweiSectionSubtitle: "قيادة تنفيذية وشراكات بين قطاع التعليم العالي والصناعة التكنولوجية العالمية بمعهد راية",
        projectsTitle: "المشروعات والمبادرات الرقمية",
        projectsSubtitle: "حلول تطبيقية لتعزيز التحول الرقمي ورقمنة الخدمات الجامعية للطلاب",
        consultingTitle: "الاستشارات والتطوير المؤسسي والتدريب",
        consultingSubtitle: "برامج استشارية وتدريبية متخصصة موجهة للشركات والمؤسسات والجهات الحكومية",
        eventsTitle: "الفعاليات والمؤتمرات والمشاركات العلمية",
        eventsSubtitle: "توثيق شامل ومصنف للمحاضرات العامة والندوات والمؤتمرات الوطنية المرتبطة بمصادرها الأصلية",
        communityTitle: "المشاركة المجتمعية والمبادرات الوطنية",
        communitySubtitle: "بناء الوعي الوطني وتمكين الشباب في عصر الذكاء الاصطناعي بالتعاون مع الجهات الرسمية",
        mediaTitle: "التغطيات الصحفية والمشاركات الإعلامية",
        mediaSubtitle: "مساهمات الرأي المتخصص في الصحف المصرية وتغطيات الفعاليات الوطنية",
        galleryTitle: "معرض الصور الأكاديمي والتوثيقي",
        gallerySubtitle: "أرشيف بصري يوثق المحاضرات والندوات والتكريمات والجولات الرسمية بدون تكرار",
        achievementsTitle: "أبرز الإنجازات والمحطات القيادية الموثقة",
        achievementsSubtitle: "حقائق رقمية ومؤشرات موثقة تجسد العطاء الأكاديمي والتميز التكنولوجي والمؤسسي",
        timelineTitle: "الخط الزمني للمحطات المهنية والأكاديمية (2004 – 2026)",
        minuteTitle: "سلسلة «دقيقة إدارة» المعرفية",
        minuteSubtitle: "إضاءات إدارية ومهنية مكثفة لتبسيط مفاهيم الإدارة والقيادة وبيئات العمل الحديثة",
        learningTitle: "تعلم وطور مهاراتك | مركز التعلم والتطوير المهني",
        learningSubtitle: "منصات موثوقة ومسارات إرشادية لمساعدة الطلاب والشباب في بناء مستقبلهم المهني",
        chooseTrackHeading: "اختر مسارك المهني والتطويري",
        chooseTrackSubtitle: "انقر على أي مسار لاستعراض المهارات المطلوبة، خطة التعلم، والمنصات الموصى بها:",
        learningPlatformsHeading: "منصات التعلم والتطوير العالمية المعتمدة",
        learningPlatformsSubtitle: "روابط رسمية ومباشرة لأبرز المنصات التكنولوجية والأكاديمية والتسويقية:",
        contactTitle: "تواصل معي والتعاون الأكاديمي والمؤسسي",
        contactSubtitle: "يسعدني التواصل لمناقشة فرص التعاون الأكاديمي، الاستشارات، البرامج التدريبية، والفعاليات",
        latestActivitiesTitle: "المؤتمرات والفعاليات والأنشطة المؤرخة",
        latestActivitiesSubtitle: "توثيق شامل للمحاضرات والمؤتمرات والجولات واللقاءات الرسمية المعتمدة",
        flipbookReaderTitle: "📖 قارئ الكتاب التفاعلي المباشر:",
        closePreviewBtn: "إغلاق المعاينة ✕"
      },

      filterLabels: {
        all: "جميع الفعاليات",
        allGallery: "جميع الصور",
        "01": "المؤتمرات العلمية",
        "02": "المحاضرات العامة",
        "03": "التدريب والاستشارات",
        "04": "أكاديمية هواوي",
        "05": "الأنشطة الأكاديمية",
        "06": "المبادرات الوطنية",
        "07": "الإعلام والصحافة",
        "08": "الجوائز والتكريمات",
        "10": "ريادة الأعمال",
        "12": "الأنشطة الطلابية"
      },

      contact: {
        infoHeading: "معلومات الاتصال المباشرة",
        phoneLabel: "الهاتف المباشر",
        emailLabel: "البريد الإلكتروني المعتمد",
        locationLabel: "المقر الرئيسي والعمل",
        locationVal: "معهد راية العالي للإدارة والتجارة الخارجية - دمياط الجديدة، مصر",
        profilesHeading: "الحسابات والمنصات الأكاديمية الرسمية",
        formHeading: "نموذج التواصل السريع",
        nameLabel: "الاسم الكامل *",
        orgLabel: "الجهة / المؤسسة / الجامعة",
        emailFormLabel: "البريد الإلكتروني *",
        reasonLabel: "سبب التواصل / الغرض *",
        messageLabel: "نص الرسالة أو تفاصيل الطلب *",
        consentLabel: "أوافق على استخدام هذه البيانات لغرض الرد والتواصل المهني وفق معايير الخصوصية.",
        submitBtn: "تأكيد وإرسال الرسالة الآن"
      },

      footer: {
        name: "د. شادي محمد عبد العزيز إبراهيم",
        desc: "الموقع الشخصي والأكاديمي الرسمي للدكتور شادي محمد عبد العزيز إبراهيم. مدرس إدارة الأعمال، استشاري تطوير الأعمال الرقمية، والمدير التنفيذي لأكاديمية هواوي بمعهد راية.",
        motto: "المعرفة والقيادة والابتكار",
        quickLinks: "روابط سريعة",
        academicLinks: "الأكاديميا والبحث",
        contactHeading: "التواصل السريع",
        phonePrefix: "الهاتف المباشر:",
        emailPrefix: "البريد الإلكتروني:",
        locationText: "المقر: دمياط الجديدة، مصر",
        whatsappBtn: "واتساب",
        facebookBtn: "فيسبوك",
        copyright: "جميع الحقوق محفوظة © د. شادي محمد عبد العزيز إبراهيم.",
        privacyNote: "مخصص للنشر الأكاديمي والمهني العام."
      }
    },

    en: {
      siteTitle: "Dr. Shady Mohamed Abd El-Aziz | Academic & Executive Portal",
      monogram: "SM",
      brandName: "Dr. Shady Mohamed Abd El-Aziz",
      brandSub: "Business Administration Lecturer | Digital Business Consultant | Tech Leader",
      
      nav: {
        home: "Home",
        about: "About Me",
        cv: "Curriculum Vitae",
        leadership: "Leadership & Governance",
        academic: "Academic Experience",
        research: "Research & Books",
        consulting: "Consulting & Training",
        huawei: "Huawei ICT Academy",
        projects: "Projects & Innovation",
        events: "Events & Keynotes",
        community: "Community Engagement",
        media: "Media & Press",
        gallery: "Photo Gallery",
        achievements: "Key Achievements",
        timeline: "Career Milestones",
        minute: "Management Minute",
        learning: "Learning & Career Hub",
        contact: "Contact & Inquiries"
      },

      hero: {
        badge: "Academic Researcher | Tech Leader | Digital Business Consultant",
        greeting: "Welcome to the Official Academic & Executive Portal of",
        learnMoreBtn: "Professional Profile",
        downloadCvBtn: "Download Certified CV (PDF)",
        consultBtn: "Request Consulting / Training",
        contactBtn: "Get in Touch",
        currentBadgeTitle: "PhD in Business Administration",
        currentBadgeSub: "Lecturer in Business Administration & Digital Consultant"
      },

      sections: {
        appointmentsTitle: "Current Appointments & Governance",
        appointmentsSubtitle: "Certified academic, executive, and advisory roles based on the latest verified curriculum vitae",
        expertiseTitle: "Areas of Expertise & Competencies",
        expertiseSubtitle: "Holistic integration of academic rigor, executive governance, and digital transformation consulting",
        aboutTitle: "Biography & Academic Journey",
        aboutSubtitle: "An impactful journey blending university education, research excellence, and youth capability building",
        cvSectionTitle: "Academic & Executive Curriculum Vitae",
        cvSectionSubtitle: "Comprehensive interactive review with direct downloads of verified public editions",
        downloadArPdf: "Arabic Curriculum Vitae (PDF)",
        downloadArSub: "Certified Official 2026 Edition",
        downloadArBtn: "Download Arabic CV (PDF)",
        downloadExecPdf: "International Executive CV (PDF)",
        downloadExecSub: "International English Format with Portrait",
        downloadExecBtn: "Download Executive CV (PDF)",
        downloadAtsPdf: "ATS-Optimized English CV (PDF)",
        downloadAtsSub: "International ATS-Compliant Format",
        downloadAtsBtn: "Download ATS-Friendly CV (PDF)",
        academicTitle: "Academic Teaching, Quality Assurance & Accreditations",
        academicSubtitle: "Higher education teaching tenure since 2010, backed by National Quality Authority (NAQAAE) certified programs",
        naqaaeTitle: "NAQAAE Certified Quality Assurance & Accreditation Programs",
        researchTitle: "Scientific Publications & Authored Textbooks",
        researchSubtitle: "Peer-reviewed scholarship following APA 7 guidelines alongside authored university textbooks",
        inPressHeading: "Accepted Peer-Reviewed Papers (In-Press)",
        journalHeading: "Peer-Reviewed Journal Articles",
        confHeading: "International Conference Research",
        textbooksHeading: "Authored Academic Textbooks & Curricula",
        featuredBookBadge: "Featured Interactive Flipbook for Professional Development",
        featuredBookTag: "Free Interactive Online Reading Edition",
        featuredBookTitle: "Logistics and Supply Chain Management",
        featuredBookAuthor: "Authored by: Dr. Shady Mohamed Abd El-Aziz",
        featuredBookDesc: "A comprehensive academic and applied reference designed to empower students, researchers, entrepreneurs, and professionals seeking self-development in modern supply chain planning, strategic procurement, smart warehousing, and global logistics systems.",
        fbFeat1: "Supply Chain & Logistics Network Design",
        fbFeat2: "Procurement, Inventory & WMS/ERP Systems",
        fbFeat3: "Digital Logistics & AI Integration",
        fbFeat4: "Practical Cases for Self-Development",
        readFlipbookBtn: "Read Interactive Flipbook Online (Heyzine)",
        previewToggleBtn: "Preview Embedded Flipbook on Page",
        b3dTitle: "Logistics & Supply Chain Management",
        b3dSub: "Interactive Academic Flipbook",
        b3dAuthor: "Dr. Shady Mohamed Abd El-Aziz",
        b3dCta: "Click to Open Flipbook 📖",
        heroBtnCv: "Download Certified Official CV",
        heroBtnContact: "Executive Consulting & Contact",
        heroBtnBook: "📖 Read Logistics Flipbook",
        heroWaBtn: "Direct WhatsApp Message",
        heroPhoneBtn: "Direct Phone Call",
        dropdownNaqaae: "NAQAAE Quality Standards",
        dropdownPlatforms: "Trusted Learning Platforms",
        silverMedalBadge: "National Technology Achievement",
        silverMedalTitle: "National 2nd Place & Silver Medal at Huawei Competition & Student Ambassador Mentorship",
        silverMedalDesc: "Under Dr. Shady Mohamed Abd El-Aziz's directorship of the Huawei ICT Academy at Raya Institute, students clinched National Second Place and the Silver Medal in the Network Track at the Huawei Global ICT Competition (2025–2026). The Academy mentored and supported the medalist student to serve as official Huawei Student Ambassador (2026/2027), reflecting the institute's cutting-edge academic excellence.",
        huaweiSectionTitle: "Huawei ICT Academy Directorship",
        huaweiSectionSubtitle: "Executive leadership, student talent mentoring, and global industry-academia partnership at Raya Institute",
        projectsTitle: "Digital Projects & Innovation",
        projectsSubtitle: "Applied digital solutions enhancing campus services and student digital transformation",
        consultingTitle: "Consulting, Corporate Training & Development",
        consultingSubtitle: "Tailored strategic consulting and executive development programs for corporate enterprises and institutions",
        eventsTitle: "Conferences, Keynotes & Scientific Events",
        eventsSubtitle: "Comprehensive categorized archive of public lectures, symposia, and national forums linked to original sources",
        communityTitle: "Community Engagement & National Initiatives",
        communitySubtitle: "Fostering national technology awareness and youth readiness in partnership with ministerial entities",
        mediaTitle: "Media & Press Coverage",
        mediaSubtitle: "Specialized opinion columns in leading Egyptian national press and event coverages",
        galleryTitle: "Documented Academic Photo Gallery",
        gallerySubtitle: "Verified visual archive documenting lectures, workshops, official tours, and honors with zero duplicates",
        achievementsTitle: "Documented Key Achievements & Metrics",
        achievementsSubtitle: "Verified quantitative metrics and milestone achievements embodying academic excellence and technological leadership",
        timelineTitle: "Career & Academic Milestones Timeline (2004 – 2026)",
        minuteTitle: "Management Minute Series",
        minuteSubtitle: "Distilled executive insights simplifying core leadership theories, strategy, and modern workplace dynamics",
        learningTitle: "Learn & Grow | Career Development Hub",
        learningSubtitle: "Trusted educational platforms and structured career pathways helping students shape their professional future",
        chooseTrackHeading: "Choose Your Career Pathway",
        chooseTrackSubtitle: "Click any track to explore required skills, learning roadmap, and recommended platforms:",
        learningPlatformsHeading: "Verified Global Learning & Skill-Building Platforms",
        learningPlatformsSubtitle: "Official direct portals to leading tech, business, and academic learning platforms:",
        contactTitle: "Contact & Institutional Collaboration",
        contactSubtitle: "Open for executive consulting, university teaching partnerships, training programs, and keynote speaking",
        latestActivitiesTitle: "Documented Conferences, Keynotes & Events",
        latestActivitiesSubtitle: "Comprehensive timeline archive of certified keynote lectures, conferences, and institutional meetings",
        flipbookReaderTitle: "📖 Direct Interactive Book Reader (Embedded Flipbook):",
        closePreviewBtn: "Close Preview ✕"
      },

      filterLabels: {
        all: "All Events",
        allGallery: "All Photos",
        "01": "Academic Conferences",
        "02": "Public Speaking & Lectures",
        "03": "Training & Consulting",
        "04": "Huawei ICT Academy",
        "05": "Academic Teaching & Activities",
        "06": "National & Youth Initiatives",
        "07": "Media & Press Coverage",
        "08": "Honors & Official Awards",
        "10": "Digital Entrepreneurship",
        "12": "Student Activities"
      },

      contact: {
        infoHeading: "Direct Contact Information",
        phoneLabel: "Direct Phone",
        emailLabel: "Verified Email Address",
        locationLabel: "Office & Institutional Address",
        locationVal: "Raya Higher Institute for Management and Foreign Trade - New Damietta, Egypt",
        profilesHeading: "Official Academic & Professional Profiles",
        formHeading: "Quick Communication Form",
        nameLabel: "Full Name *",
        orgLabel: "Organization / University / Entity",
        emailFormLabel: "Email Address *",
        reasonLabel: "Purpose of Contact *",
        messageLabel: "Message Details *",
        consentLabel: "I agree to data processing solely for the purpose of this professional correspondence.",
        submitBtn: "Send Message Now"
      },

      footer: {
        name: "Dr. Shady Mohamed Abd El-Aziz Ibrahim",
        desc: "Official academic and executive personal website of Dr. Shady Mohamed Abd El-Aziz Ibrahim. Lecturer in Business Administration, Digital Business Consultant, and Executive Director of Huawei ICT Academy.",
        motto: "Knowledge, Leadership & Innovation",
        quickLinks: "Quick Navigation",
        academicLinks: "Academics & Research",
        contactHeading: "Direct Contact",
        phonePrefix: "Direct Phone:",
        emailPrefix: "Email Address:",
        locationText: "Location: New Damietta, Egypt",
        whatsappBtn: "WhatsApp",
        facebookBtn: "Facebook",
        copyright: "All Rights Reserved © Dr. Shady Mohamed Abd El-Aziz Ibrahim.",
        privacyNote: "Published for public academic and executive correspondence."
      }
    }
  },

  init() {
    this.detectLanguage();
    this.setupEventListeners();
    this.render();
    this.setupScrollEffects();
  },

  detectLanguage() {
    const saved = localStorage.getItem('dr_shady_lang');
    if (saved === 'en' || saved === 'ar') {
      this.currentLang = saved;
    } else {
      this.currentLang = 'ar';
    }
    this.applyLanguageAttrs();
  },

  toggleLanguage() {
    this.currentLang = this.currentLang === 'ar' ? 'en' : 'ar';
    localStorage.setItem('dr_shady_lang', this.currentLang);
    this.applyLanguageAttrs();
    this.render();
    if (typeof GalleryController !== 'undefined') {
      GalleryController.renderGalleryGrid(GalleryController.activeFilter);
    }
  },

  applyLanguageAttrs() {
    const html = document.documentElement;
    const lang = this.currentLang;
    const isAr = lang === 'ar';
    html.lang = lang;
    html.dir = isAr ? 'rtl' : 'ltr';
    document.title = this.translations[lang].siteTitle;

    // Localize Meta Description & Open Graph Tags for SEO
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.content = isAr 
        ? "الموقع الأكاديمي والتنفيذي الرسمي للدكتور شادي محمد عبد العزيز إبراهيم. مدرس إدارة الأعمال، استشاري تطوير الأعمال الرقمية، والمدير التنفيذي لأكاديمية هواوي بمعهد راية."
        : "Official academic and executive portal of Dr. Shady Mohamed Abd El-Aziz Ibrahim. Lecturer in Business Administration, Digital Business Consultant, and Executive Director of Huawei ICT Academy.";
    }

    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.content = this.translations[lang].siteTitle;

    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) {
      ogDesc.content = isAr
        ? "أكاديمي وباحث في إدارة الأعمال | مستشار تطوير الأعمال الرقمية | مدرب مؤسسي | قيادي أكاديمي وتكنولوجي"
        : "Business Administration Lecturer | Digital Business Consultant | Corporate Trainer | Academic & Technology Leadership";
    }

    const twTitle = document.querySelector('meta[name="twitter:title"]');
    if (twTitle) twTitle.content = this.translations[lang].siteTitle;

    const twDesc = document.querySelector('meta[name="twitter:description"]');
    if (twDesc) ogDesc.content = ogDesc ? ogDesc.content : '';

    // Update Language Toggle Button Tooltip & Accessibility
    const langToggleBtn = document.getElementById('lang-toggle-btn');
    if (langToggleBtn) {
      langToggleBtn.title = isAr ? "Switch to English" : "التحويل إلى اللغة العربية";
      langToggleBtn.setAttribute('aria-label', isAr ? "Switch to English" : "التحويل إلى اللغة العربية");
    }
  },

  setupEventListeners() {
    // Mobile Drawer Toggle
    const mobileBtn = document.getElementById('mobile-menu-btn');
    const drawer = document.getElementById('mobile-drawer');
    const overlay = document.getElementById('drawer-overlay');
    const closeBtn = document.getElementById('drawer-close-btn');

    const toggleDrawer = () => {
      if (drawer) drawer.classList.toggle('open');
      if (overlay) overlay.classList.toggle('open');
    };

    if (mobileBtn) mobileBtn.addEventListener('click', toggleDrawer);
    if (closeBtn) closeBtn.addEventListener('click', toggleDrawer);
    if (overlay) overlay.addEventListener('click', toggleDrawer);

    // Close drawer when clicking a nav link
    document.querySelectorAll('.drawer-nav-link').forEach(link => {
      link.addEventListener('click', () => {
        if (drawer) drawer.classList.remove('open');
        if (overlay) overlay.classList.remove('open');
      });
    });

    // Events Search Input
    const searchInput = document.getElementById('events-search');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        this.eventsSearchQuery = e.target.value.toLowerCase();
        this.renderEventsGrid();
      });
    }
  },

  render() {
    this.renderStaticTexts();
    this.renderAboutVision();
    this.renderAppointments();
    this.renderExpertise();
    this.renderEducation();
    this.renderAcademicDetails();
    this.renderAchievements();
    this.renderTimeline();
    this.renderNaqaaeCourses();
    this.renderPublications();
    this.renderTextbooks();
    this.renderHuawei();
    this.renderProjects();
    this.renderConsulting();
    this.renderEventsGrid();
    this.renderCommunity();
    this.renderMediaPress();
    this.renderMinute();
    this.renderCareerTabs();
    this.renderCareerTracks();
    this.renderLearningPlatforms();
    this.renderFilterButtons();
  },

  renderStaticTexts() {
    const t = this.translations[this.currentLang];
    const isAr = this.currentLang === 'ar';

    // Monogram & Brand
    document.querySelectorAll('.monogram').forEach(el => el.textContent = t.monogram);
    document.querySelectorAll('.brand-name').forEach(el => el.textContent = t.brandName);
    document.querySelectorAll('.brand-subtitle').forEach(el => el.textContent = t.brandSub);

    // Language switch button label
    // When currentLang is 'ar', show 'English'. When 'en', show 'العربية'
    const nextLangText = isAr ? 'English' : 'العربية';
    const langBtn = document.getElementById('lang-switch-label');
    if (langBtn) langBtn.textContent = nextLangText;

    const langBtnDrawer = document.getElementById('lang-switch-label-drawer');
    if (langBtnDrawer) langBtnDrawer.textContent = nextLangText;

    this.updateContactReasonLabels();

    // Hero Texts
    const heroNameEl = document.getElementById('hero-name');
    if (heroNameEl) heroNameEl.textContent = SiteData.meta.name[this.currentLang];

    const heroTitleEl = document.getElementById('hero-title');
    if (heroTitleEl) heroTitleEl.textContent = SiteData.meta.title[this.currentLang];

    const heroSummaryEl = document.getElementById('hero-summary');
    if (heroSummaryEl) heroSummaryEl.textContent = SiteData.summary[this.currentLang];

    const heroSloganEl = document.getElementById('hero-slogan');
    if (heroSloganEl) heroSloganEl.textContent = SiteData.meta.slogan[this.currentLang];

    // Nav Links (both desktop and mobile)
    for (const [key, text] of Object.entries(t.nav)) {
      document.querySelectorAll(`[data-nav="${key}"]`).forEach(el => el.textContent = text);
    }

    // Hero Dictionary
    if (t.hero) {
      for (const [key, text] of Object.entries(t.hero)) {
        document.querySelectorAll(`[data-txt="hero.${key}"]`).forEach(el => el.textContent = text);
      }
    }

    // Section Titles, Subtitles, Buttons, Badges
    for (const [key, text] of Object.entries(t.sections)) {
      document.querySelectorAll(`[data-txt="${key}"]`).forEach(el => el.textContent = text);
    }

    // Contact Dictionary
    for (const [key, text] of Object.entries(t.contact)) {
      document.querySelectorAll(`[data-contact-txt="${key}"]`).forEach(el => el.textContent = text);
    }

    // Footer Dictionary
    for (const [key, text] of Object.entries(t.footer)) {
      document.querySelectorAll(`[data-footer-txt="${key}"]`).forEach(el => el.textContent = text);
    }

    // Dynamic Form Placeholders & Labels
    const nameInput = document.getElementById('contact-name');
    if (nameInput) nameInput.placeholder = isAr ? 'أدخل اسمك الكريم' : 'Enter your full name';

    const orgInput = document.getElementById('contact-org');
    if (orgInput) orgInput.placeholder = isAr ? 'اسم جامعتك أو مؤسستك' : 'Your university or organization';

    const msgInput = document.getElementById('contact-message');
    if (msgInput) msgInput.placeholder = isAr ? 'اكتب تفاصيل طلبك أو رسالتك هنا...' : 'Write your detailed message or inquiry here...';
  },

  renderAboutVision() {
    const container = document.getElementById('about-vision-container');
    if (!container || !SiteData.aboutVision) return;
    const lang = this.currentLang;
    const v = SiteData.aboutVision;

    container.innerHTML = `
      <h3 style="font-size: 1.35rem; color: var(--navy-deep); margin-bottom: 1rem;">${v.title[lang]}</h3>
      <p class="about-lead" style="font-size: 1.05rem; line-height: 1.8; color: var(--charcoal); margin-bottom: 1.25rem;">
        ${v.lead[lang]}
      </p>
      <p style="font-size: 0.98rem; line-height: 1.8; color: var(--charcoal-light);">
        ${v.body[lang]}
      </p>
    `;
  },

  renderAppointments() {
    const container = document.getElementById('appointments-container');
    if (!container) return;

    const lang = this.currentLang;
    container.innerHTML = SiteData.appointments.map(item => `
      <div class="appointment-card">
        <div class="appointment-header">
          <div>
            <h3 class="appointment-title">${item.title[lang]}</h3>
            <div class="appointment-org">${item.org[lang]}</div>
          </div>
          <span class="badge">${item.badge[lang]}</span>
        </div>
        <div class="appointment-period">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
          ${item.period[lang]}
        </div>
        <p class="appointment-desc">${item.desc[lang]}</p>
      </div>
    `).join('');
  },

  renderExpertise() {
    const container = document.getElementById('expertise-container');
    if (!container) return;

    const lang = this.currentLang;
    container.innerHTML = SiteData.expertise.map(item => `
      <div class="expertise-card">
        <div class="expertise-icon-wrap">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--navy-deep)" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>
        </div>
        <h3 class="expertise-title">${item.title[lang]}</h3>
        <p class="expertise-desc">${item.desc[lang]}</p>
      </div>
    `).join('');
  },

  renderEducation() {
    const container = document.getElementById('cv-education-container');
    if (!container || !SiteData.education) return;
    const lang = this.currentLang;

    container.innerHTML = `
      <h4 style="color: var(--navy-deep); margin-bottom: 1rem; font-size: 1.2rem;">
        ${lang === 'ar' ? 'المؤهلات الأكاديمية والدرجات العلمية المعتمدة' : 'Verified Academic Degrees & Qualifications'}
      </h4>
      <ul style="list-style: none; padding: 0; line-height: 1.8; font-size: 0.95rem; color: var(--charcoal);">
        ${SiteData.education.map(edu => `
          <li style="margin-bottom: 1rem; padding-bottom: 0.75rem; border-bottom: 1px dashed var(--gray-border);">
            <div style="display: flex; align-items: baseline; gap: 0.5rem; flex-wrap: wrap;">
              <strong style="color: var(--navy-deep); font-size: 1.02rem;">${edu.degree[lang]}</strong>
              <span class="badge" style="background: rgba(16, 38, 62, 0.08); color: var(--navy-deep);">${edu.year}</span>
            </div>
            <div style="color: var(--charcoal-light); margin-top: 0.25rem;">
              ${edu.institution[lang]}
            </div>
            ${edu.thesis ? `
              <div style="font-size: 0.88rem; color: var(--gray-muted); margin-top: 0.25rem;">
                <em>${edu.thesis[lang]}</em>
              </div>
            ` : ''}
          </li>
        `).join('')}
      </ul>
    `;
  },

  renderAcademicDetails() {
    const container = document.getElementById('academic-details-container');
    if (!container || !SiteData.academicDetails) return;
    const lang = this.currentLang;
    const d = SiteData.academicDetails;

    container.innerHTML = `
      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 1.75rem;">
        <!-- Teaching Courses -->
        <div class="card" style="background: var(--white); padding: 2rem; border-radius: var(--radius-md); border: 1px solid var(--gray-border); box-shadow: var(--shadow-sm);">
          <div style="display: flex; align-items: center; gap: 0.75rem; margin-bottom: 1.25rem;">
            <div style="width: 38px; height: 38px; border-radius: var(--radius-sm); background: rgba(184, 154, 96, 0.15); display: flex; align-items: center; justify-content: center; color: var(--gold-dark);">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>
            </div>
            <h4 style="color: var(--navy-deep); font-size: 1.15rem; margin: 0;">${d.coursesHeading[lang]}</h4>
          </div>
          <ul style="list-style: none; padding: 0; line-height: 2.1; font-size: 0.92rem; color: var(--charcoal);">
            ${d.courses.map(c => `<li>• ${c[lang]}</li>`).join('')}
          </ul>
        </div>

        <!-- Grad Projects -->
        <div class="card" style="background: var(--white); padding: 2rem; border-radius: var(--radius-md); border: 1px solid var(--gray-border); box-shadow: var(--shadow-sm);">
          <div style="display: flex; align-items: center; gap: 0.75rem; margin-bottom: 1.25rem;">
            <div style="width: 38px; height: 38px; border-radius: var(--radius-sm); background: rgba(16, 38, 62, 0.08); display: flex; align-items: center; justify-content: center; color: var(--navy-deep);">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
            </div>
            <h4 style="color: var(--navy-deep); font-size: 1.15rem; margin: 0;">${d.gradHeading[lang]}</h4>
          </div>
          <ul style="list-style: none; padding: 0; line-height: 1.8; font-size: 0.92rem; color: var(--charcoal);">
            ${d.gradProjects.map(gp => `
              <li style="margin-bottom: 1rem; padding-bottom: 0.75rem; border-bottom: 1px dashed var(--gray-border);">
                <div style="display: flex; align-items: center; gap: 0.5rem; margin-bottom: 0.35rem;">
                  <span class="badge" style="background: rgba(184, 154, 96, 0.15); color: var(--gold-dark); font-size: 0.75rem;">${gp.year}</span>
                </div>
                <span>${gp.title[lang]}</span>
              </li>
            `).join('')}
          </ul>
        </div>
      </div>
    `;
  },

  renderAchievements() {
    const container = document.getElementById('metrics-container');
    if (!container) return;

    const lang = this.currentLang;
    container.innerHTML = SiteData.achievements.map(item => `
      <div class="metric-card">
        <div class="metric-number">${item.number}</div>
        <div class="metric-label">${item.label[lang]}</div>
        <div class="metric-sub">${item.sub[lang]}</div>
      </div>
    `).join('');
  },

  renderTimeline() {
    const container = document.getElementById('timeline-container');
    if (!container) return;

    const lang = this.currentLang;
    container.innerHTML = SiteData.timeline.map((item, idx) => `
      <div class="compact-milestone-card">
        <div class="compact-milestone-top">
          <span class="compact-milestone-year">${item.year}</span>
          <span class="compact-milestone-badge">${idx + 1}</span>
        </div>
        <h4 class="compact-milestone-title">${item.title[lang]}</h4>
        <p class="compact-milestone-desc">${item.desc[lang]}</p>
      </div>
    `).join('');
  },

  scrollTimeline(direction) {
    const track = document.getElementById('timeline-container');
    if (!track) return;
    const scrollAmount = 320 * direction;
    track.scrollBy({ left: scrollAmount, behavior: 'smooth' });
  },

  renderNaqaaeCourses() {
    const container = document.getElementById('naqaae-container');
    if (!container || !SiteData.naqaaeCourses) return;

    const lang = this.currentLang;
    container.innerHTML = SiteData.naqaaeCourses.map(c => `
      <div class="naqaae-card">
        <div class="naqaae-card-header">
          <span class="naqaae-badge">${lang === 'ar' ? (c.date || 'دورة معتمدة') : (c.dateEn || 'Certified Program')}</span>
          <span class="badge" style="background: rgba(184, 154, 96, 0.15); color: var(--gold-dark);">${lang === 'ar' ? 'معتمد NAQAAE' : 'NAQAAE Certified'}</span>
        </div>
        <h4 class="naqaae-title">${c.name ? (c.name[lang] || c.name.ar) : ''}</h4>
        <p class="naqaae-desc" style="font-size: 0.88rem; color: var(--charcoal-light); margin-top: 0.5rem; line-height: 1.6;">${c.desc ? (c.desc[lang] || c.desc.ar) : ''}</p>
      </div>
    `).join('');
  },

  renderPublications() {
    const inPressCont = document.getElementById('pub-inpress-container');
    const journalCont = document.getElementById('pub-journal-container');
    const confCont = document.getElementById('pub-conf-container');
    const lang = this.currentLang;

    const copyBtnHTML = (citation) => `
      <div style="margin-top: 0.65rem; display: flex; align-items: center; gap: 0.5rem;">
        <button class="btn-copy-citation" onclick="App.copyCitation(this, '${encodeURIComponent(citation)}')" title="${lang === 'ar' ? 'نسخ التوثيق العلمي بنظام APA 7' : 'Copy APA 7 Citation'}">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
          <span>${lang === 'ar' ? 'نسخ التوثيق (APA 7)' : 'Copy Citation (APA 7)'}</span>
        </button>
      </div>
    `;

    if (inPressCont) {
      inPressCont.innerHTML = SiteData.publications.inPress.map(p => {
        const citation = lang === 'ar' ? (p.apaCitationAr || p.apaCitation) : p.apaCitation;
        return `
          <div class="pub-item">
            <span class="pub-inpress-badge">${p.status[lang]}</span>
            <p class="pub-citation">${citation}</p>
            ${copyBtnHTML(citation)}
          </div>
        `;
      }).join('');
    }

    if (journalCont) {
      journalCont.innerHTML = SiteData.publications.journalArticles.map(p => {
        const citation = lang === 'ar' ? (p.apaCitationAr || p.apaCitation) : p.apaCitation;
        return `
          <div class="pub-item">
            <span class="badge" style="margin-bottom:0.5rem;">${p.year}</span>
            <p class="pub-citation">${citation}</p>
            ${copyBtnHTML(citation)}
          </div>
        `;
      }).join('');
    }

    if (confCont) {
      confCont.innerHTML = SiteData.publications.conferenceResearch.map(p => {
        const citation = lang === 'ar' ? (p.apaCitationAr || p.apaCitation) : p.apaCitation;
        const dateStr = lang === 'ar' ? (p.dateAr || '7 ديسمبر 2025') : (p.date || '7 December 2025');
        return `
          <div class="pub-item">
            <span class="badge" style="margin-bottom:0.5rem; background:#FEF3C7; color:#92400E;">${dateStr}</span>
            <p class="pub-citation">${citation}</p>
            ${copyBtnHTML(citation)}
          </div>
        `;
      }).join('');
    }
  },

  renderTextbooks() {
    const container = document.getElementById('textbooks-container');
    if (!container) return;

    const lang = this.currentLang;
    container.innerHTML = SiteData.textbooks.map(b => `
      <div class="book-card ${b.isFeatured ? 'featured-book-card' : ''}" style="${b.isFeatured ? 'border-color: var(--gold-muted); box-shadow: var(--shadow-md);' : ''}">
        <div class="book-cover-spine" style="${b.isFeatured ? 'background: linear-gradient(135deg, var(--navy-deep) 0%, #1e4566 100%); border-color: var(--gold-light);' : ''}">
          <div class="book-spine-title">${lang === 'ar' ? b.titleAr : b.titleEn}</div>
          <div class="book-spine-author">${lang === 'ar' ? 'تأليف: د. شادي محمد عبد العزيز' : 'By: Dr. Shady Mohamed Abd El-Aziz'}</div>
        </div>
        ${b.isFeatured ? `<div style="margin-bottom:0.4rem;"><span class="badge" style="background:rgba(184,154,96,0.18); color:var(--gold-dark); border:1px solid var(--gold-muted); font-size:0.75rem;">${lang === 'ar' ? b.badgeAr : b.badgeEn}</span></div>` : ''}
        <h4 class="book-card-title">${lang === 'ar' ? b.titleAr : b.titleEn}</h4>
        <p class="book-card-desc">${lang === 'ar' ? b.subjectAr : b.subjectEn}</p>
        ${b.flipbookUrl ? `
          <div style="margin-top:auto; padding-top:0.85rem;">
            <a href="${b.flipbookUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-gold btn-sm" style="display:inline-flex; align-items:center; gap:0.4rem; width:100%; justify-content:center; font-weight:700;">
              📖 ${lang === 'ar' ? 'تصفح وقراءة الكتاب التفاعلي' : 'Open Interactive Flipbook'}
            </a>
          </div>
        ` : ''}
      </div>
    `).join('');
  },

  toggleFlipbookPreview() {
    const container = document.getElementById('flipbook-preview-container');
    const iframe = document.getElementById('flipbook-iframe');
    const toggleTxt = document.getElementById('preview-toggle-txt');
    if (!container) return;

    if (container.style.display === 'none' || container.style.display === '') {
      container.style.display = 'block';
      if (iframe && !iframe.src && iframe.getAttribute('data-src')) {
        iframe.src = iframe.getAttribute('data-src');
      }
      if (toggleTxt) {
        toggleTxt.textContent = this.currentLang === 'ar' ? 'إخفاء المعاينة المباشرة' : 'Hide Embedded Preview';
      }
      container.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    } else {
      container.style.display = 'none';
      if (toggleTxt) {
        toggleTxt.textContent = this.currentLang === 'ar' ? 'معاينة مباشرة داخل الصفحة' : 'Preview Embedded Flipbook';
      }
    }
  },

  renderHuawei() {
    const container = document.getElementById('huawei-overview-container');
    if (!container || !SiteData.huaweiContent) return;
    const lang = this.currentLang;
    const h = SiteData.huaweiContent;

    container.innerHTML = `
      <div class="card" style="background: var(--white); border: 1.5px solid var(--gold-muted); padding: 2.5rem; border-radius: var(--radius-lg); box-shadow: var(--shadow-md);">
        <h3 style="font-size: 1.35rem; color: var(--navy-deep); margin-bottom: 1rem;">
          ${lang === 'ar' ? 'الإدارة التنفيذية وتأهيل الكوادر التكنولوجية بالتعاون مع هواوي العالمية' : 'Executive Directorship & Global ICT Talent Development'}
        </h3>
        <p style="font-size: 1.02rem; line-height: 1.8; color: var(--charcoal); margin-bottom: 1.25rem;">
          ${h.lead[lang]}
        </p>
        <p style="font-size: 0.98rem; line-height: 1.8; color: var(--charcoal-light); margin-bottom: 1.75rem;">
          ${h.body[lang]}
        </p>

        <div class="expertise-grid" style="margin-bottom: 1.75rem;">
          ${h.pillars.map(p => `
            <div class="expertise-card">
              <h4 class="expertise-title">${p.title[lang]}</h4>
              <p class="expertise-desc">${p.desc[lang]}</p>
            </div>
          `).join('')}
        </div>

        <div style="display: flex; gap: 1rem; flex-wrap: wrap;">
          <a href="https://e.huawei.com/en/talent/" target="_blank" rel="noopener noreferrer" class="btn btn-outline-primary" style="font-size: 0.88rem;">
            ${lang === 'ar' ? 'منصة هواوي للمواهب (Huawei Talent) ↗' : 'Huawei Talent Platform ↗'}
          </a>
          <a href="https://e.huawei.com/en/talent/ict-academy/" target="_blank" rel="noopener noreferrer" class="btn btn-outline-primary" style="font-size: 0.88rem;">
            ${lang === 'ar' ? 'أكاديميات هواوي العالمية (ICT Academy) ↗' : 'Huawei ICT Academy Global ↗'}
          </a>
        </div>
      </div>
    `;
  },

  renderProjects() {
    const container = document.getElementById('projects-case-container');
    if (!container || !SiteData.projectCaseStudy) return;
    const lang = this.currentLang;
    const p = SiteData.projectCaseStudy;

    container.innerHTML = `
      <div class="card" style="background: var(--white); border: 1px solid var(--gray-border); padding: 2.5rem; border-radius: var(--radius-lg); box-shadow: var(--shadow-sm);">
        <div style="display: flex; justify-content: space-between; align-items: flex-start; flex-wrap: wrap; gap: 1rem; margin-bottom: 1.25rem;">
          <div>
            <span class="badge" style="background: rgba(184, 154, 96, 0.15); color: var(--gold-dark); margin-bottom: 0.5rem;">
              ${lang === 'ar' ? 'دراسة حالة تطبيقية (Case Study)' : 'Applied Case Study'}
            </span>
            <h3 style="font-size: 1.35rem; color: var(--navy-deep);">${p.title[lang]}</h3>
            <p style="font-size: 0.95rem; color: var(--gold-dark); font-weight: 600;">${p.subtitle[lang]}</p>
          </div>
          <span class="badge" style="background: var(--navy-deep); color: var(--white);">
            ${lang === 'ar' ? 'مبادرة ريادية ومؤسسية' : 'Institutional Venture'}
          </span>
        </div>

        <p style="font-size: 1rem; line-height: 1.8; color: var(--charcoal); margin-bottom: 1.5rem;">
          ${p.overview[lang]}
        </p>

        <div class="expertise-grid">
          ${p.pillars.map(pill => `
            <div class="expertise-card">
              <h4 class="expertise-title">${pill.title[lang]}</h4>
              <p class="expertise-desc">${pill.desc[lang]}</p>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  },

  renderConsulting() {
    const container = document.getElementById('consulting-container');
    if (!container || !SiteData.consultingContent) return;
    const lang = this.currentLang;
    const c = SiteData.consultingContent;

    container.innerHTML = `
      <p style="font-size: 1.05rem; line-height: 1.8; color: var(--charcoal); margin-bottom: 2rem;">
        ${c.lead[lang]}
      </p>

      <div class="expertise-grid" style="margin-bottom: 2.5rem;">
        ${c.services.map(s => `
          <div class="expertise-card">
            <h4 class="expertise-title">${s.title[lang]}</h4>
            <p class="expertise-desc">${s.desc[lang]}</p>
          </div>
        `).join('')}
      </div>

      <div class="card" style="background: var(--white); border: 1px solid var(--gray-border); padding: 2.25rem; border-radius: var(--radius-lg); box-shadow: var(--shadow-sm);">
        <h3 style="font-size: 1.3rem; color: var(--navy-deep); margin-bottom: 0.75rem;">${c.trainingHeading[lang]}</h3>
        <p style="font-size: 0.95rem; color: var(--charcoal-light); margin-bottom: 1.5rem;">
          ${c.trainingLead[lang]}
        </p>
        <div class="expertise-grid">
          ${c.trainingPillars.map((tp, idx) => `
            <div class="expertise-card" style="border-left: 3px solid var(--gold-muted);">
              <h4 class="expertise-title">${idx + 1}. ${tp[lang]}</h4>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  },

  filterEvents(catKey, btnEl) {
    this.eventsFilter = catKey;
    document.querySelectorAll('.events-filter-btn').forEach(btn => btn.classList.remove('active'));
    if (btnEl) btnEl.classList.add('active');
    this.renderEventsGrid();
  },

  renderEventsGrid() {
    const container = document.getElementById('events-grid-container');
    if (!container) return;

    const lang = this.currentLang;
    let filtered = EventsData;

    // Category Filter
    if (this.eventsFilter !== 'all') {
      filtered = filtered.filter(ev => ev.categoryKey === this.eventsFilter);
    }

    // Search Query Filter
    if (this.eventsSearchQuery) {
      const q = this.eventsSearchQuery;
      filtered = filtered.filter(ev => {
        const titleMatch = (ev.title.ar + ' ' + ev.title.en).toLowerCase().includes(q);
        const descMatch = (ev.shortDesc.ar + ' ' + ev.shortDesc.en).toLowerCase().includes(q);
        const dateMatch = ev.date.includes(q);
        const tagMatch = (ev.tags.ar.join(' ') + ' ' + ev.tags.en.join(' ')).toLowerCase().includes(q);
        return titleMatch || descMatch || dateMatch || tagMatch;
      });
    }

    if (filtered.length === 0) {
      container.innerHTML = `
        <div style="grid-column: 1 / -1; text-align: center; padding: 3rem; background: var(--white); border-radius: var(--radius-md); border: 1px dashed var(--gray-border);">
          <p style="color: var(--gray-muted); font-size: 1.1rem;">
            ${lang === 'ar' ? 'لا توجد فعاليات مطابقة للبحث المحدد.' : 'No events match the specified criteria.'}
          </p>
        </div>
      `;
      return;
    }

    container.innerHTML = filtered.map(ev => `
      <div class="event-card">
        <div class="event-card-img-wrap" onclick="App.openEventModal('${ev.id}')">
          <img src="${ev.coverImage}" alt="${ev.title[lang]}" class="event-card-img" loading="lazy">
          <span class="event-card-badge">${ev.date}</span>
        </div>
        <div class="event-card-body">
          <span class="badge" style="background: rgba(16, 38, 62, 0.08); color: var(--navy-deep); font-size: 0.72rem; margin-bottom: 0.5rem;">
            ${this.translations[lang] && this.translations[lang].filterLabels && this.translations[lang].filterLabels[ev.categoryKey] ? this.translations[lang].filterLabels[ev.categoryKey] : ev.categoryName}
          </span>
          <h3 class="event-card-title" onclick="App.openEventModal('${ev.id}')">
            ${ev.title[lang]}
          </h3>
          <p class="event-card-desc">
            ${ev.shortDesc[lang]}
          </p>
          <div class="event-card-footer">
            <span style="font-size: 0.8rem; color: var(--gray-muted);">${ev.photos ? ev.photos.length : 1} ${lang === 'ar' ? 'صور موثقة' : 'Photos'}</span>
            <button class="btn btn-outline-navy btn-sm" onclick="App.openEventModal('${ev.id}')">
              ${lang === 'ar' ? 'التفاصيل والصور ←' : 'Details & Photos →'}
            </button>
          </div>
        </div>
      </div>
    `).join('');
  },

  openEventModal(eventId) {
    const ev = EventsData.find(e => e.id === eventId);
    if (!ev) return;

    const modal = document.getElementById('event-modal');
    const modalBody = document.getElementById('event-modal-body');
    const lang = this.currentLang;
    const catBadge = this.translations[lang] && this.translations[lang].filterLabels && this.translations[lang].filterLabels[ev.categoryKey] ? this.translations[lang].filterLabels[ev.categoryKey] : ev.categoryName;

    const locText = lang === 'en' 
      ? (ev.location.includes('القاهرة') ? 'Cairo, Egypt' : (ev.location.includes('دمياط') ? 'New Damietta, Egypt' : (ev.location.includes('السنبلاوين') ? 'El Senbellawein, Dakahlia, Egypt' : 'Egypt')))
      : ev.location;

    const orgText = lang === 'en'
      ? (ev.organizer.includes('التحكيم') ? 'Arab Arbitration Court & Ministry of Youth and Sports' : (ev.organizer.includes('هواوي') ? 'Huawei ICT Academy' : (ev.organizer.includes('الدلتا') ? 'Delta University for Science & Technology (IMA Chapter)' : (ev.organizer.includes('إبداع') ? 'Ebda3 360 National Initiative' : (ev.organizer.includes('الهيئة القومية') ? 'National Authority for Quality Assurance and Accreditation (NAQAAE)' : 'Raya Higher Institute for Management & Information Technology')))))
      : ev.organizer;

    const partText = lang === 'en'
      ? 'Distinguished academic leaders, institutional experts, university professors, and participating students.'
      : (ev.participatingFigures || ev.participatingEntities || 'قيادات أكاديمية وتنفيذية ونخبة من الخبراء والطلاب المشاركين');

    modalBody.innerHTML = `
      <div class="modal-event-header">
        <span class="badge" style="background: rgba(184, 154, 96, 0.2); color: var(--gold-dark); margin-bottom: 0.5rem;">${ev.date} | ${catBadge}</span>
        <h2 style="font-size: 1.5rem; color: var(--navy-deep); margin-bottom: 1rem; line-height: 1.4;">${ev.title[lang]}</h2>
      </div>

      <div style="margin-bottom: 1.5rem;">
        <img src="${ev.coverImage}" alt="${ev.title[lang]}" style="width: 100%; max-height: 420px; object-fit: cover; border-radius: var(--radius-md); box-shadow: var(--shadow-md);">
      </div>

      <div style="line-height: 1.8; color: var(--charcoal); font-size: 1rem; margin-bottom: 1.5rem;">
        <p>${ev.fullDesc[lang]}</p>
      </div>

      <div style="background: var(--gray-bg); padding: 1.25rem; border-radius: var(--radius-sm); margin-bottom: 1.5rem; font-size: 0.9rem;">
        <div style="margin-bottom: 0.4rem;"><strong>${lang === 'ar' ? 'الموقع:' : 'Location:'}</strong> ${locText}</div>
        <div style="margin-bottom: 0.4rem;"><strong>${lang === 'ar' ? 'الجهة المنظمة:' : 'Organizer:'}</strong> ${orgText}</div>
        <div><strong>${lang === 'ar' ? 'الشخصيات والجهات المشاركة:' : 'Participants:'}</strong> ${partText}</div>
      </div>

      ${ev.photos && ev.photos.length > 0 ? `
        <h4 style="font-size: 1.1rem; color: var(--navy-deep); margin-bottom: 1rem;">
          ${lang === 'ar' ? 'معرض صور الفعالية الموثق:' : 'Documented Event Photos:'}
        </h4>
        <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(140px, 1fr)); gap: 0.75rem;">
          ${ev.photos.map(p => `
            <img src="${p}" alt="Photo" onclick="GalleryController.openLightboxBySrc('${p}', '${ev.title[lang]}')" style="width: 100%; height: 110px; object-fit: cover; border-radius: var(--radius-sm); cursor: pointer; transition: transform 0.2s;" onmouseover="this.style.transform='scale(1.05)'" onmouseout="this.style.transform='scale(1)'">
          `).join('')}
        </div>
      ` : ''}
    `;

    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
  },

  closeEventModal() {
    const modal = document.getElementById('event-modal');
    if (modal) modal.classList.remove('open');
    document.body.style.overflow = '';
  },

  renderCommunity() {
    const container = document.getElementById('community-container');
    if (!container || !SiteData.communityContent) return;
    const lang = this.currentLang;
    const com = SiteData.communityContent;

    container.innerHTML = `
      <p style="font-size: 1.05rem; line-height: 1.8; color: var(--charcoal); margin-bottom: 2rem;">
        ${com.lead[lang]}
      </p>
      <div class="expertise-grid">
        ${com.initiatives.map(item => `
          <div class="expertise-card">
            <div style="margin-bottom: 0.5rem;">
              <span class="badge" style="background: rgba(184, 154, 96, 0.15); color: var(--gold-dark); font-size: 0.75rem;">${item.role[lang]}</span>
            </div>
            <h4 class="expertise-title">${item.title[lang]}</h4>
            <p class="expertise-desc">${item.desc[lang]}</p>
          </div>
        `).join('')}
      </div>
    `;
  },

  renderMediaPress() {
    const container = document.getElementById('media-press-container');
    if (!container) return;

    const lang = this.currentLang;
    container.innerHTML = SiteData.mediaPressItems.map(item => `
      <div class="media-card">
        <div style="position: relative; overflow: hidden;">
          <img src="${item.image}" alt="${item.outlet[lang]}" class="media-card-img" loading="lazy">
          <span class="media-card-badge">${item.date}</span>
        </div>
        <div class="media-card-body">
          <div class="media-outlet">${item.outlet[lang]}</div>
          <h3 class="media-card-title">${item.title[lang]}</h3>
          <p class="media-card-desc">${item.desc[lang]}</p>
          <div class="media-card-footer">
            <span class="badge" style="background: rgba(16, 38, 62, 0.08); color: var(--navy-deep); font-size: 0.72rem;">${item.type[lang]}</span>
            ${item.link ? `
              <a href="${item.link}" target="_blank" rel="noopener noreferrer" class="btn btn-outline-primary btn-sm">
                ${lang === 'ar' ? 'عرض التغطية ↗' : 'View Coverage ↗'}
              </a>
            ` : ''}
          </div>
        </div>
      </div>
    `).join('');
  },

  renderMinute() {
    const overviewCont = document.getElementById('minute-overview-container');
    const pillarsCont = document.getElementById('minute-pillars-container');
    const lang = this.currentLang;

    if (overviewCont) {
      overviewCont.innerHTML = `
        <div style="display: grid; grid-template-columns: 2fr 1fr; gap: 2rem; align-items: center;">
          <div>
            <h3 style="font-size: 1.4rem; color: var(--navy-deep); margin-bottom: 1rem;">
              ${lang === 'ar' ? 'نشر المعرفة الإدارية بأسلوب عصري ومبسط' : 'Disseminating Modern Management Insights in High-Impact Capsules'}
            </h3>
            <p style="font-size: 1.02rem; line-height: 1.8; color: var(--charcoal); margin-bottom: 1.25rem;">
              ${lang === 'ar' 
                ? 'سلسلة «دقيقة إدارة» مبادرة معرفية يقدمها د. شادي محمد عبد العزيز، تهدف إلى تلخيص أهم المبادئ الإدارية، وسيكولوجية القيادة، وتحديات بيئة العمل في كبسولات معرفية سريعة وسهلة الاستيعاب للشباب ورواد الأعمال والمديرين.'
                : 'Management Minute is a digital thought-leadership series initiated by Dr. Shady Mohamed Abd El-Aziz, distilling vital management theories, leadership dynamics, and workplace wisdom into practical, high-impact learning capsules for young professionals and executives.'}
            </p>
            <p style="font-size: 0.95rem; line-height: 1.7; color: var(--charcoal-light);">
              ${lang === 'ar'
                ? 'تغطي السلسلة موضوعات حيوية مثل: فن اتخاذ القرار، قيادة فرق العمل، إدارة ضغوط العمل، التسويق الذكي، واستثمار أدوات الذكاء الاصطناعي في زيادة الإنتاجية الشخصية والمؤسسية.'
                : 'The series covers decision-making frameworks, team leadership, workplace resilience, strategic marketing, and leveraging AI tools to accelerate organizational productivity.'}
            </p>
          </div>

          <div style="background: var(--white); padding: 2rem; border-radius: var(--radius-lg); border: 1px solid var(--gray-border); text-align: center; box-shadow: var(--shadow-sm);">
            <img src="assets/images/qr_management_minute.png" alt="QR Code Management Minute" style="max-width: 170px; margin: 0 auto 1.25rem auto; border-radius: var(--radius-sm); border: 1px solid var(--gray-border);">
            <h4 style="font-size: 1.1rem; color: var(--navy-deep); margin-bottom: 0.35rem;">
              ${lang === 'ar' ? 'رمز الوصول المباشر (QR Code)' : 'Instant Access QR Code'}
            </h4>
            <p style="font-size: 0.82rem; color: var(--gray-muted);">
              ${lang === 'ar' ? 'امسح الرمز بكاميرا هاتفك للوصول المباشر إلى محتوى دقيقة إدارة' : 'Scan with your camera to access Management Minute episodes directly'}
            </p>
          </div>
        </div>
      `;
    }

    if (pillarsCont && SiteData.managementMinutePillars) {
      pillarsCont.innerHTML = SiteData.managementMinutePillars.map((p, idx) => `
        <div class="expertise-card">
          <h4 class="expertise-title">${idx + 1}. ${p.title[lang]}</h4>
          <p class="expertise-desc">${p.desc[lang]}</p>
        </div>
      `).join('');
    }
  },

  renderCareerTabs() {
    const container = document.getElementById('career-tabs-container');
    if (!container || !SiteData.careerTracks) return;
    const lang = this.currentLang;

    container.innerHTML = SiteData.careerTracks.map(track => `
      <button class="career-tab-btn ${track.id === this.selectedCareerTrack ? 'active' : ''}" onclick="App.selectCareerTrack('${track.id}', this)">
        ${track.title[lang]}
      </button>
    `).join('');
  },

  selectCareerTrack(trackId, btnEl) {
    this.selectedCareerTrack = trackId;
    document.querySelectorAll('.career-tab-btn').forEach(btn => btn.classList.remove('active'));
    if (btnEl) btnEl.classList.add('active');
    this.renderCareerTracks();
  },

  renderCareerTracks() {
    const container = document.getElementById('career-track-display');
    if (!container) return;

    const lang = this.currentLang;
    const track = SiteData.careerTracks.find(t => t.id === this.selectedCareerTrack) || SiteData.careerTracks[0];

    container.innerHTML = `
      <div class="career-track-card">
        <div style="display: flex; align-items: center; gap: 1rem; margin-bottom: 1rem;">
          <h3 style="font-size: 1.4rem; color: var(--navy-deep);">${track.title[lang]}</h3>
        </div>
        <p style="font-size: 1rem; color: var(--charcoal-light); line-height: 1.7; margin-bottom: 1.5rem;">
          ${track.summary[lang]}
        </p>

        <div class="track-grid">
          <div class="track-box">
            <h4>${lang === 'ar' ? 'المهارات الأساسية المطلوبة:' : 'Core Required Skills:'}</h4>
            <ul>
              ${track.requiredSkills.map(s => `<li>• ${s[lang]}</li>`).join('')}
            </ul>
          </div>
          <div class="track-box">
            <h4>${lang === 'ar' ? 'خريطة التعلم المقترحة:' : 'Recommended Learning Path:'}</h4>
            <ul>
              ${track.learningSteps.map(step => `<li>${step[lang]}</li>`).join('')}
            </ul>
          </div>
        </div>

        <div style="margin-top: 1.5rem; display: flex; align-items: center; gap: 0.5rem; flex-wrap: wrap;">
          <span style="font-size: 0.9rem; font-weight: 700; color: var(--navy-deep);">
            ${lang === 'ar' ? 'المنصات المقترحة:' : 'Recommended Platforms:'}
          </span>
          ${track.platforms.map(p => `<span class="badge" style="background: rgba(184, 154, 96, 0.15); color: var(--gold-dark);">${p}</span>`).join('')}
        </div>

        <div class="track-project-box">
          <h4>${lang === 'ar' ? 'فكرة مشروع تطبيقي للمسار:' : 'Applied Capstone Project Idea:'}</h4>
          <p>${track.projectIdea[lang]}</p>
        </div>

        ${track.featuredBook ? `
          <div class="track-featured-book-callout">
            <div class="tfb-header">
              <span class="tfb-badge">${track.featuredBook.badge[lang]}</span>
              <h4 class="tfb-title">${track.featuredBook.title[lang]}</h4>
              <p class="tfb-author">${track.featuredBook.author[lang]}</p>
            </div>
            <p class="tfb-desc">${track.featuredBook.desc[lang]}</p>
            <div style="margin-top:0.5rem;">
              <a href="${track.featuredBook.url}" target="_blank" rel="noopener noreferrer" class="btn btn-gold btn-sm" style="display:inline-flex; align-items:center; gap:0.5rem; font-weight:700;">
                📖 ${lang === 'ar' ? 'تصفح وقراءة الكتاب التفاعلي أونلاين (Heyzine)' : 'Read Full Flipbook Online'}
              </a>
            </div>
          </div>
        ` : ''}
      </div>
    `;
  },

  renderLearningPlatforms() {
    const container = document.getElementById('learning-platforms-container');
    if (!container || !SiteData.learningPlatforms) return;

    const lang = this.currentLang;
    container.innerHTML = SiteData.learningPlatforms.map(p => `
      <div class="platform-card">
        <span class="platform-badge">${p.freeStatus ? (p.freeStatus[lang] || p.freeStatus.ar) : (p.badge ? (p.badge[lang] || p.badge) : (p.category || 'Platform'))}</span>
        <h4 class="platform-name">${typeof p.name === 'object' ? (p.name[lang] || p.name.ar) : p.name}</h4>
        <p class="platform-desc">${p.desc ? (p.desc[lang] || p.desc.ar) : ''}</p>
        <a href="${p.url}" target="_blank" rel="noopener noreferrer" class="platform-link">
          ${lang === 'ar' ? 'زيارة المنصة الرسمية ↗' : 'Visit Official Platform ↗'}
        </a>
      </div>
    `).join('');
  },

  renderFilterButtons() {
    const lang = this.currentLang;
    const f = (this.translations[lang] && this.translations[lang].filterLabels) ? this.translations[lang].filterLabels : {};

    // Gallery filter buttons
    document.querySelectorAll('.gallery-filter-btn').forEach(btn => {
      const onclickAttr = btn.getAttribute('onclick') || '';
      const m = onclickAttr.match(/'([^']+)'/);
      const k = m ? m[1] : null;
      if (k === 'all') {
        btn.textContent = f.allGallery || (lang === 'ar' ? 'جميع الصور' : 'All Photos');
      } else if (k && f[k]) {
        btn.textContent = f[k];
      }
    });

    // Event filter buttons
    document.querySelectorAll('.events-filter-btn').forEach(btn => {
      const onclickAttr = btn.getAttribute('onclick') || '';
      const m = onclickAttr.match(/'([^']+)'/);
      const k = m ? m[1] : null;
      if (k === 'all') {
        btn.textContent = f.all || (lang === 'ar' ? 'الكل' : 'All Events');
      } else if (k && f[k]) {
        btn.textContent = f[k];
      }
    });

    // Search placeholder
    const searchInput = document.getElementById('events-search');
    if (searchInput) {
      searchInput.placeholder = lang === 'ar' 
        ? 'ابحث في الفعاليات بالكلمات المفتاحية...' 
        : 'Search verified events by keyword or institution...';
    }
  },

  updateContactReasonLabels() {
    const select = document.getElementById('contact-reason');
    if (!select || !select.options) return;
    const isAr = this.currentLang === 'ar';
    Array.from(select.options).forEach(opt => {
      const txt = opt.getAttribute(isAr ? 'data-ar' : 'data-en');
      if (txt) opt.textContent = txt;
    });
  },

  setupScrollEffects() {
    let ticking = false;
    window.addEventListener('scroll', () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          this.updateReadingProgress();
          this.updateBackToTop();
          ticking = false;
        });
        ticking = true;
      }
    }, { passive: true });
  },

  updateReadingProgress() {
    const bar = document.getElementById('reading-progress');
    if (!bar) return;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (docHeight <= 0) {
      bar.style.width = '0%';
      return;
    }
    const scrolled = Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100));
    bar.style.width = scrolled + '%';
  },

  updateBackToTop() {
    const btn = document.getElementById('back-to-top');
    if (!btn) return;
    if (window.scrollY > 380) {
      btn.classList.add('visible');
    } else {
      btn.classList.remove('visible');
    }
  },

  scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  },

  copyCitation(btn, encodedCitation) {
    const text = decodeURIComponent(encodedCitation);
    const lang = this.currentLang;

    const onSuccess = () => {
      const origHTML = btn.innerHTML;
      btn.classList.add('copied');
      btn.innerHTML = `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg> <span>${lang === 'ar' ? 'تم نسخ التوثيق ✓' : 'Citation Copied ✓'}</span>`;
      this.showToast(lang === 'ar' ? 'تم نسخ التوثيق العلمي بنجاح (APA 7)' : 'APA 7 Citation copied to clipboard!');
      setTimeout(() => {
        btn.classList.remove('copied');
        btn.innerHTML = origHTML;
      }, 2500);
    };

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(onSuccess).catch(() => {
        this.fallbackCopy(text, onSuccess);
      });
    } else {
      this.fallbackCopy(text, onSuccess);
    }
  },

  fallbackCopy(text, cb) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.focus();
    ta.select();
    try {
      document.execCommand('copy');
      if (cb) cb();
    } catch (e) {
      console.warn('Fallback copy failed', e);
    }
    document.body.removeChild(ta);
  },

  showToast(msg) {
    let toast = document.getElementById('site-toast');
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(this._toastTimer);
    this._toastTimer = setTimeout(() => {
      toast.classList.remove('show');
    }, 3200);
  }
};

// Global Bootstrapper
document.addEventListener('DOMContentLoaded', () => {
  App.init();
  if (typeof EventsData !== 'undefined' && typeof GalleryController !== 'undefined') {
    GalleryController.init(EventsData);
  }
  if (typeof ContactController !== 'undefined') {
    ContactController.init();
  }
});
