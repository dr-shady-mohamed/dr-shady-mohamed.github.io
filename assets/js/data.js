// Centralized Data Store for Dr. Shady Mohamed Abd El-Aziz Ibrahim Academic & Executive Portal
const SiteData = {
  meta: {
    name: {
      ar: "د. شادي محمد عبد العزيز إبراهيم",
      en: "Dr. Shady Mohamed Abd El-Aziz"
    },
    fullName: {
      ar: "د. شادي محمد عبد العزيز إبراهيم",
      en: "Dr. Shady Mohamed Abd El-Aziz Ibrahim"
    },
    title: {
      ar: "أكاديمي وباحث في إدارة الأعمال | مستشار تطوير الأعمال الرقمية | مدرب مؤسسي | قيادي أكاديمي وتكنولوجي",
      en: "Business Administration Lecturer | Digital Business Consultant | Corporate Trainer | Academic & Technology Leadership"
    },
    slogan: {
      ar: "المعرفة والقيادة والابتكار من أجل صناعة المستقبل",
      en: "Knowledge, Leadership and Innovation for a Better Future"
    },
    contact: {
      phone: "+201094884999",
      phoneDisplay: "+20 109 488 4999",
      whatsapp: "https://wa.me/201094884999",
      whatsappDefaultMsg: {
        ar: "مرحباً د. شادي، أرغب في التواصل مع حضرتك بخصوص...",
        en: "Hello Dr. Shady, I would like to connect with you regarding..."
      },
      email: "dr.shady.m.a@gmail.com",
      facebook: "https://www.facebook.com/share/1Evj2o5WZz/",
      linkedin: "https://www.linkedin.com/posts/dr-shady-mohamed-abdel-aziz_rayahigherinstituteformanagementandforeigntrade-activity-7462599732910063617-DO0t",
      location: {
        ar: "دمياط الجديدة، جمهورية مصر العربية",
        en: "New Damietta, Egypt"
      }
    },
    cvDownloads: {
      arabic: "assets/cv/Shady_Mohamed_Arabic_CV_2026.pdf",
      executiveEn: "assets/cv/Shady_Mohamed_International_Executive_CV_2026.pdf",
      atsEn: "assets/cv/Shady_Mohamed_International_ATS_CV_2026.pdf"
    },
    profileImages: {
      portrait: "assets/images/profile/Profile_Picture.jpg",
      cover: "assets/images/profile/Cover_Photo.jpg",
      qrMinute: "assets/images/qr_management_minute.png"
    }
  },

  summary: {
    ar: "أكاديمي وباحث في إدارة الأعمال، يمتلك خبرة في التدريس بالتعليم العالي منذ عام 2010، ويجمع بين التدريس الجامعي والقيادة الأكاديمية والشراكات التكنولوجية وتطوير الأعمال الرقمية والتدريب المؤسسي. يشغل منصب المدير التنفيذي لأكاديمية هواوي بمعهد راية، وهو مؤسس تطبيق معهد راية للطلاب والمشرف على نموذج أعماله. تشمل خبراته التسويق الرقمي والتطوير الإداري وضمان الجودة وريادة الأعمال ومهارات التواصل في بيئة العمل، إلى جانب البحث التطبيقي في تبني التكنولوجيا والتحول الرقمي. ويشارك بصفته متحدثًا ومحاضرًا في المبادرات الوطنية والفعاليات المهنية المعنية بتمكين الشباب والوعي الرقمي.",
    en: "Business administration academic and researcher with higher education teaching experience dating back to 2010, combining university-level instruction with academic leadership, technology partnerships, digital business development and corporate training. Executive Director of Huawei ICT Academy at Raya Higher Institute, founder of the student-facing institutional application and supervisor of its business model. Expertise spans digital marketing, administrative development, quality assurance, entrepreneurship and workplace communication, with applied research in technology adoption and digital transformation. Also contributes as an invited speaker and lecturer in national initiatives and professional events on youth development and digital awareness."
  },

  appointments: [
    {
      id: "raya-lecturer",
      title: { ar: "مدرس إدارة الأعمال", en: "Lecturer in Business Administration" },
      org: { ar: "معهد راية العالي للإدارة والتجارة الخارجية", en: "Raya Higher Institute of Administration and Foreign Trade" },
      period: { ar: "2022 – حتى الآن", en: "2022 – Present" },
      desc: {
        ar: "تدريس مقررات إدارة الأعمال واللوجستيات، والإشراف على مشروعات التخرج، وإعداد المناهج وفق معايير الجودة.",
        en: "Teaching management and logistics courses, supervising graduation projects, and developing curricula according to accreditation standards."
      },
      badge: { ar: "منصب رئيسي", en: "Core Appointment" }
    },
    {
      id: "huawei-director",
      title: { ar: "المدير التنفيذي لأكاديمية هواوي", en: "Executive Director, Huawei ICT Academy" },
      org: { ar: "معهد راية العالي للإدارة والتجارة الخارجية", en: "Raya Higher Institute of Administration and Foreign Trade" },
      period: { ar: "2021 – حتى الآن (6 سنوات جامعية متتالية)", en: "2021 – Present (6 Consecutive Academic Years)" },
      desc: {
        ar: "تنسيق التدريب التكنولوجي والشراكات التعليمية، وتنظيم مؤتمرات مسابقة هواوي السنوية، وتحقيق المركز الثاني فضية الجمهورية في مسار الشبكات.",
        en: "Directing technology training, industry partnerships, organizing annual ICT competition roadshows, achieving national 2nd place (Silver Medal) in Network Track."
      },
      badge: { ar: "قيادة تكنولوجية", en: "Tech Leadership" }
    },
    {
      id: "quality-head",
      title: { ar: "رئيس معيار إدارة الجودة والتطوير", en: "Head, Quality Management & Development Standard" },
      org: { ar: "معهد راية العالي للإدارة والتجارة الخارجية", en: "Raya Higher Institute of Administration and Foreign Trade" },
      period: { ar: "معتمد من NAQAAE", en: "NAQAAE Certified" },
      desc: {
        ar: "قيادة أعمال معيار الجودة والتطوير المؤسسي، والمساهمة في إعداد برنامج نظم معلومات الأعمال (BIS) وفق متطلبات الاعتماد.",
        en: "Leading institutional quality management standard and contributing to the design and coordination of the Business Information Systems (BIS) program."
      },
      badge: { ar: "جودة واعتماد", en: "Quality & Accreditation" }
    },
    {
      id: "career-chair",
      title: { ar: "رئيس لجنة التوجيه المهني وريادة الأعمال", en: "Chair, Career Guidance & Entrepreneurship Committee" },
      org: { ar: "معهد راية العالي للإدارة والتجارة الخارجية", en: "Raya Higher Institute of Administration and Foreign Trade" },
      period: { ar: "حالي", en: "Current" },
      desc: {
        ar: "دعم الجاهزية لسوق العمل، ومبادرات ريادة الأعمال الرقمية، وبرامج التطوير الوظيفي للطلاب والخريجين.",
        en: "Championing career readiness, digital entrepreneurship initiatives, and employability development programs for students and alumni."
      },
      badge: { ar: "ريادة وتوجيه", en: "Career & Enterprise" }
    },
    {
      id: "ebda3-advisory",
      title: { ar: "عضو المجلس الاستشاري لمبادرة إبداع 360", en: "Advisory Board Member, Ebdaa 360 – Future By AI" },
      org: { ar: "وزارة الشباب والرياضة والكيانات الشبابية", en: "Ministry of Youth & Sports & National Youth Entities" },
      period: { ar: "منذ يوليو 2026", en: "Since July 2026" },
      desc: {
        ar: "تطوير مسارات التدريب على ريادة الأعمال الرقمية والتسويق الرقمي والإدارة الاستراتيجية والتواصل المهني.",
        en: "Developing training pathways in digital entrepreneurship, AI in business, strategic management, and workplace communication."
      },
      badge: { ar: "هيئة استشارية وطنية", en: "National Advisory" }
    },
    {
      id: "app-founder",
      title: { ar: "مؤسس تطبيق معهد راية للطلاب والمشرف على نموذج الأعمال", en: "Founder & Business Model Supervisor, Raya Student App" },
      org: { ar: "معهد راية العالي للإدارة والتجارة الخارجية", en: "Raya Higher Institute of Administration and Foreign Trade" },
      period: { ar: "مبادرة تحول رقمي", en: "Digital Transformation Initiative" },
      desc: {
        ar: "تأسيس التطبيق الذكي لخدمة الطلاب وربط الخدمات الرقمية باحتياجات المؤسسة والعملية التعليمية.",
        en: "Founding the institutional student mobile application and structuring its business model to align digital services with student needs."
      },
      badge: { ar: "ابتكار رقمي", en: "Digital Innovation" }
    },
    {
      id: "data-family",
      title: { ar: "مؤسس ورائد أسرة داتا (DATA) الطلابية", en: "Founder & Faculty Advisor, DATA Student Society" },
      org: { ar: "معهد راية العالي للإدارة والتجارة الخارجية", en: "Raya Higher Institute of Administration and Foreign Trade" },
      period: { ar: "منذ 2025 وحتى الآن", en: "2025 – Present" },
      desc: {
        ar: "رعاية وتمكين المواهب الطلابية في مجالات التكنولوجيا وإدارة الأعمال والأنشطة الإبداعية (ورائد أسرة DAM سابقاً 2023/2024).",
        en: "Mentoring and empowering student talent in technology, business analytics, and leadership (formerly Advisor to DAM Society 2023/24)."
      },
      badge: { ar: "قيادة طلابية", en: "Student Leadership" }
    },
    {
      id: "consultant-trainer",
      title: { ar: "مستشار تطوير الأعمال الرقمية ومدرب مؤسسي", en: "Digital Business Consultant & Corporate Trainer" },
      org: { ar: "الشركات والمؤسسات والجهات التدريبية", en: "Corporate Clients, Academic Institutions & Training Bodies" },
      period: { ar: "مستمر", en: "Ongoing" },
      desc: {
        ar: "تقديم الاستشارات الاستراتيجية في التحول الرقمي وتصميم نماذج الأعمال، وتنفيذ برامج التدريب المؤسسي وتنمية المهارات الاحترافية.",
        en: "Delivering strategic consulting in digital business models, digital marketing performance, and corporate training programs."
      },
      badge: { ar: "استشارات وتدريب", en: "Executive Consulting" }
    }
  ],

  expertise: [
    {
      title: { ar: "إدارة الأعمال", en: "Business Administration" },
      icon: "briefcase",
      desc: { ar: "أصول الإدارة الحديثة، الهياكل التنظيمية، وإدارة العمليات بكفاءة.", en: "Modern management principles, organizational structures, and operational excellence." }
    },
    {
      title: { ar: "التسويق الرقمي", en: "Digital Marketing" },
      icon: "trending-up",
      desc: { ar: "استراتيجيات التسويق عبر المنصات، وسلوك المستهلك الرقمي، وتطبيقات التسويق الحديث.", en: "Cross-platform strategies, digital consumer behavior, and modern marketing analytics." }
    },
    {
      title: { ar: "ريادة الأعمال الرقمية", en: "Digital Entrepreneurship" },
      icon: "zap",
      desc: { ar: "بناء الشركات الناشئة، تطوير المنتجات الرقمية، ونماذج التوسع والابتكار.", en: "Startup creation, digital product roadmapping, scalable ventures, and venture validation." }
    },
    {
      title: { ar: "تطوير الأعمال الرقمية", en: "Digital Business Development" },
      icon: "layers",
      desc: { ar: "هندسة نماذج الأعمال المبتكرة وقيادة التحول الرقمي المؤسسي.", en: "Designing innovative business models and orchestrating organizational digital transformation." }
    },
    {
      title: { ar: "الإدارة الاستراتيجية", en: "Strategic Management" },
      icon: "compass",
      desc: { ar: "صياغة الرؤى المؤسسية، التخطيط الاستراتيجي، وتحليل الميزة التنافسية.", en: "Institutional vision formulation, strategic planning, and competitive positioning." }
    },
    {
      title: { ar: "التطوير الإداري والمؤسسي", en: "Administrative & Institutional Dev." },
      icon: "cpu",
      desc: { ar: "إعادة هندسة العمليات، رفع كفاءة فرق العمل، وتطوير الأنظمة الإدارية.", en: "Process re-engineering, team productivity enhancement, and workflow modernization." }
    },
    {
      title: { ar: "القيادة الأكاديمية", en: "Academic Leadership" },
      icon: "award",
      desc: { ar: "إدارة البرامج الجامعية، وتطوير المناهج، وتنسيق الشراكات بين التعليم والصناعة.", en: "Academic program administration, curriculum design, and higher-education governance." }
    },
    {
      title: { ar: "الجودة والاعتماد الأكاديمي", en: "Quality & Academic Accreditation" },
      icon: "check-circle",
      desc: { ar: "معايير الهيئة القومية لضمان جودة التعليم (NAQAAE)، والتقويم الذاتي والمراجعة.", en: "NAQAAE accreditation standards, institutional self-evaluation, and academic auditing." }
    },
    {
      title: { ar: "الذكاء الاصطناعي في الأعمال", en: "AI in Business & Education" },
      icon: "activity",
      desc: { ar: "توظيف أدوات الذكاء الاصطناعي في اتخاذ القرار وتحسين الإنتاجية والتسويق.", en: "Leveraging generative and predictive AI for corporate productivity and automated insights." }
    },
    {
      title: { ar: "مهارات التواصل في بيئات العمل", en: "Workplace Communication Skills" },
      icon: "message-square",
      desc: { ar: "التواصل المؤسسي الفعال، إدارة الاجتماعات، والتفاوض وحل النزاعات.", en: "High-impact business communication, negotiation, cross-functional collaboration, and influence." }
    },
    {
      title: { ar: "التدريب المؤسسي", en: "Corporate Training" },
      icon: "users",
      desc: { ar: "تصميم وتنفيذ حقائب تدريبية موجهة لتطوير القيادات والكوادر البشرية.", en: "Designing and delivering custom executive learning programs for enterprise teams." }
    },
    {
      title: { ar: "إدارة اللوجستيات وسلاسل الإمداد", en: "Logistics & Supply Chain" },
      icon: "truck",
      desc: { ar: "تخطيط تدفقات المواد، إدارة المخازن والمشتريات، وسلاسل الإمداد الرقمية.", en: "Material flow optimization, procurement, inventory management, and digital supply networks." }
    }
  ],

  achievements: [
    {
      number: "16+",
      label: { ar: "سنة خبرة في التعليم العالي", en: "Years in Higher Education (since 2010)" },
      sub: { ar: "تدريس وبحث وقيادة أكاديمية", en: "Teaching, Research & Governance" }
    },
    {
      number: "6",
      label: { ar: "مواسم جولات هواوي العالمية", en: "Consecutive Huawei Roadshows" },
      sub: { ar: "2021/2022 إلى 2026/2027 بمعهد راية", en: "From 2021/22 to 2026/27" }
    },
    {
      number: "2nd",
      label: { ar: "المركز الثاني وميدالية فضية على مستوى الجمهورية", en: "National 2nd Place & Silver Medal" },
      sub: { ar: "مسابقة هواوي لمسار الشبكات ودعم سفيرة هواوي", en: "Huawei ICT Network Track" }
    },
    {
      number: "9",
      label: { ar: "مؤلفات أكاديمية متخصصة", en: "Authored Academic Textbooks" },
      sub: { ar: "في الإدارة والتسويق واللوجستيات", en: "In Management, Marketing & Logistics" }
    },
    {
      number: "6",
      label: { ar: "دورات معتمدة من هيئة الجودة (NAQAAE)", en: "NAQAAE Certified Quality Programs" },
      sub: { ar: "التخطيط والتقويم والمراجعة الخارجية", en: "Strategic Planning & External Review" }
    },
    {
      number: "20+",
      label: { ar: "فعاليات ومؤتمرات ومشاركات وطنية موثقة", en: "Verified Documented National Events" },
      sub: { ar: "بالمحكمة العربية للتحكيم ووزارة الشباب والرياضة", en: "With Keynotes, Media & Honors" }
    }
  ],

  education: [
    {
      degree: { ar: "دكتوراه الفلسفة في إدارة الأعمال (PhD)", en: "PhD in Business Administration" },
      year: "2022",
      institution: { ar: "كلية التجارة، جامعة المنصورة، مصر", en: "Faculty of Commerce, Mansoura University, Egypt" },
      thesis: {
        ar: "أثر عوامل تبني تكنولوجيا إنترنت الأشياء على أداء المبيعات الداخلية للشركة: دراسة تطبيقية.",
        en: "Impact of Internet of Things Technology Adoption Factors on Internal Sales Performance: An Applied Study."
      }
    },
    {
      degree: { ar: "ماجستير إدارة الأعمال (MBA)", en: "Master's Degree in Business Administration (MBA)" },
      year: "2016",
      institution: { ar: "كلية التجارة، جامعة المنصورة، مصر", en: "Faculty of Commerce, Mansoura University, Egypt" },
      thesis: {
        ar: "العوامل المؤثرة على نية المستهلك المصري لقبول التسويق عبر الهاتف المحمول: دراسة تطبيقية.",
        en: "Factors Influencing Egyptian Consumers' Intention to Accept Mobile Marketing: An Applied Study."
      }
    },
    {
      degree: { ar: "بكالوريوس الإدارة الصناعية", en: "Bachelor's Degree in Industrial Management" },
      year: "2004",
      institution: { ar: "جمهورية مصر العربية", en: "Egypt" },
      thesis: {
        ar: "التقدير العام: جيد جداً.",
        en: "Overall Grade: Very Good."
      }
    }
  ],

  timeline: [
    {
      year: "2004",
      title: { ar: "التخرج ببكالوريوس الإدارة الصناعية", en: "Bachelor's Degree in Industrial Management" },
      desc: { ar: "التخرج بتقدير عام جيد جداً وبداية المسار المهني والأكاديمي.", en: "Graduated with honors (Very Good), initiating professional and academic foundations." }
    },
    {
      year: "2010 – 2013",
      title: { ar: "تدريس التمارين ومقررات إدارة الأعمال", en: "Tutorial Instruction in Business Administration" },
      desc: { ar: "العمل بالجامعة العمالية (فرع رأس البر) وتدريس التطبيقات العملية لمقررات الإدارة.", en: "Teaching assistantship at Workers University (Ras El Bar branch), instructing practical management labs." }
    },
    {
      year: "2016",
      title: { ar: "الحصول على درجة الماجستير في إدارة الأعمال (MBA)", en: "Master of Business Administration (MBA)" },
      desc: { ar: "كلية التجارة، جامعة المنصورة، مع التخصص في التسويق عبر الهاتف المحمول وسلوك المستهلك.", en: "Faculty of Commerce, Mansoura University, focusing on mobile marketing acceptance and consumer behavior." }
    },
    {
      year: "2019",
      title: { ar: "مدرس مساعد إدارة الأعمال بمعهد راية", en: "Assistant Lecturer at Raya Higher Institute" },
      desc: { ar: "الانضمام إلى هيئة التدريس بمعهد راية العالي للإدارة والتجارة الخارجية.", en: "Joined the academic faculty at Raya Higher Institute for Management and Foreign Trade." }
    },
    {
      year: "2021 – 2022",
      title: { ar: "انطلاق أكاديمية هواوي بمعهد راية وتولي الإدارة التنفيذية", en: "Founded Raya Huawei ICT Academy Directorship" },
      desc: { ar: "تأسيس الشراكة مع هواوي وتنظيم المؤتمرات التعريفية السنوية لمسابقات ICT العالمية.", en: "Established institutional partnership with Huawei, launching annual global competition roadshows." }
    },
    {
      year: "2022",
      title: { ar: "نيل درجة دكتوراه الفلسفة والترقية إلى مدرس إدارة الأعمال", en: "Awarded PhD in Business Administration & Promotion" },
      desc: { ar: "جامعة المنصورة، بحث رائد في إنترنت الأشياء والمبيعات الداخلية، والترقية لدرجة مدرس.", en: "Mansoura University, pioneering research on IoT and sales performance; appointed Lecturer." }
    },
    {
      year: "2023",
      title: { ar: "اجتياز حزمة برامج المراجعة وضمان الجودة (NAQAAE)", en: "Completed 6 NAQAAE Quality Accreditation Programs" },
      desc: { ar: "اجتياز 6 دورات متخصصة في التخطيط الاستراتيجي، التقويم الذاتي، والمراجعة الخارجية لمؤسسات التعليم العالي.", en: "Completed 6 intensive programs in strategic planning, institutional self-evaluation, and external review." }
    },
    {
      year: "2024",
      title: { ar: "توسع أكاديمي وتدريس انتداب بجامعة الصالحية والمنزلة", en: "Academic Expansion & Concurrent Appointments" },
      desc: { ar: "التدريس بنظام الندب الجزئي بكلية الإدارة والاقتصاد بجامعة الصالحية الجديدة ومعهد المنزلة.", en: "Concurrent lecturer appointments at New Salhia University and El Manzala Higher Institute." }
    },
    {
      year: "2025",
      title: { ar: "تأسيس أسرة داتا (DATA) وبحث المؤتمر الاستراتيجي الدولي", en: "Founded DATA Student Society & Strategic Forum Paper" },
      desc: { ar: "تأسيس ورعاية أسرة داتا للابتكار وريادة الأعمال، ونشر بحث بالمؤتمر الاستراتيجي التاسع بالقاهرة.", en: "Founded and advised DATA student society; presented international conference paper in Cairo." }
    },
    {
      year: "2025 – 2026",
      title: { ar: "إنجاز فضية الجمهورية بمسابقة هواوي ودعم سفيرة هواوي", en: "National Silver Medal in Huawei ICT Competition" },
      desc: { ar: "فوز طلاب المعهد بالمركز الثاني على مستوى مصر في مسار الشبكات، ودعم الفائزة كسفيرة هواوي.", en: "Mentored students to win 2nd place nationwide in Network Track; supported student ambassador." }
    },
    {
      year: "2026",
      title: { ar: "عضوية المجلس الاستشاري لإبداع 360 والمحاضرة الافتتاحية بالمحكمة العربية", en: "Ebda3 360 Advisory Board & Arab Arbitration Court Keynote" },
      desc: { ar: "المحاضرة الافتتاحية لدورة الوعي الوطني في عصر الذكاء الاصطناعي، وعضوية الهيئة الاستشارية لإبداع 360.", en: "Opening Keynote on National AI Awareness at Arab Arbitration Court; Advisory Board of Ebda3 360." }
    }
  ],

  naqaaeCourses: [
    {
      name: { ar: "التخطيط الاستراتيجي لكليات ومعاهد التعليم العالي", en: "Strategic Planning for Higher Education" },
      date: "9–10 أغسطس 2023",
      dateEn: "9–10 August 2023",
      desc: { ar: "صياغة الرؤية والرسالة والأهداف الاستراتيجية وخطط العمل المؤسسية.", en: "Formulating institutional vision, mission, strategic objectives and operational action plans." }
    },
    {
      name: { ar: "التقويم الذاتي لكليات ومعاهد التعليم العالي", en: "Institutional Self-Evaluation for Higher Education" },
      date: "15–17 أغسطس 2023",
      dateEn: "15–17 August 2023",
      desc: { ar: "منهجيات القياس الذاتي ومعايير الأداء والتقارير الشاملة للاعتماد الأكاديمي.", en: "Self-assessment methodologies, performance metrics, and comprehensive institutional accreditation reports." }
    },
    {
      name: { ar: "توصيف البرامج والمقررات", en: "Program and Course Specification" },
      date: "20–22 أغسطس 2023",
      dateEn: "20–22 August 2023",
      desc: { ar: "بناء وتوصيف مخرجات التعلم المستهدفة (ILOs) ومصفوفات التوافق الأكاديمي.", en: "Designing Intended Learning Outcomes (ILOs) and academic curriculum alignment matrices." }
    },
    {
      name: { ar: "استراتيجيات التدريس والتعلم الفعال", en: "Effective Teaching and Learning Strategies" },
      date: "23–24 أغسطس 2023",
      dateEn: "23–24 August 2023",
      desc: { ar: "التعليم التفاعلي، حل المشكلات، والتقنيات التربوية الحديثة في قاعات المحاضرات.", en: "Interactive pedagogy, problem-based learning, and modern higher-education instructional methods." }
    },
    {
      name: { ar: "نظم الامتحانات وتقويم الطلاب", en: "Examination Systems and Student Assessment" },
      date: "27–28 أغسطس 2023",
      dateEn: "27–28 August 2023",
      desc: { ar: "بناء بنوك الأسئلة، جداول المواصفات، ونظم القياس الموضوعي للتحصيل المعرفي.", en: "Question banks, test specification tables, and objective cognitive assessment rubrics." }
    },
    {
      name: { ar: "المراجعة الخارجية لكليات ومعاهد التعليم العالي", en: "External Review for Higher Education Institutes" },
      date: "29–31 أغسطس 2023",
      dateEn: "29–31 August 2023",
      desc: { ar: "آليات المراجعة الميدانية والتحقق من استيفاء معايير الاعتماد المؤسسي والبرامجي.", en: "Field audit mechanisms, evidence validation, and institutional/programmatic accreditation reporting." }
    }
  ],

  publications: {
    inPress: [
      {
        id: "pub-inpress-1",
        authors: "El-Tantawi, H. T. I., & Abd El-Aziz, S. M.",
        authorsAr: "الطنطاوي، هيثم طاهر إبراهيم، وعبد العزيز، شادي محمد",
        year: "in press",
        yearAr: "قيد النشر",
        title: "Customer satisfaction in digital marketing: An empirical study on Generation Alpha customers of Jumia",
        titleAr: "رضا العملاء في التسويق الرقمي: دراسة تطبيقية على عملاء جيل ألفا بشركة جوميا",
        journal: "Egyptian Journal of Commercial Studies, Mansoura University",
        journalAr: "المجلة المصرية للدراسات التجارية، جامعة المنصورة",
        status: { ar: "بحث مقبول للنشر (قيد النشر)", en: "Accepted for Publication (In Press)" },
        apaCitation: "El-Tantawi, H. T. I., & Abd El-Aziz, S. M. (in press). Customer satisfaction in digital marketing: An empirical study on Generation Alpha customers of Jumia. Egyptian Journal of Commercial Studies, Mansoura University.",
        apaCitationAr: "الطنطاوي، هيثم طاهر إبراهيم، وعبد العزيز، شادي محمد. (قيد النشر). رضا العملاء في التسويق الرقمي: دراسة تطبيقية على عملاء جيل ألفا بشركة جوميا. المجلة المصرية للدراسات التجارية، جامعة المنصورة."
      }
    ],
    journalArticles: [
      {
        id: "pub-journal-2023",
        authors: "Abdel-Kader, A. M., Dakrory, M. I., & Ibrahim, S. M. A.",
        authorsAr: "عبد القادر، عبد القادر محمد، ودكروري، منى إبراهيم، وإبراهيم، شادي محمد عبد العزيز",
        year: "2023",
        title: "A proposed framework for the relationship between technology characteristics, task–technology fit, Internet of Things technology adoption and internal sales performance: An applied study",
        titleAr: "إطار مقترح للعلاقة بين خصائص التكنولوجيا وملاءمة تكنولوجيا المهام وتبني تكنولوجيا إنترنت الأشياء وأداء المبيعات الداخلية: دراسة تطبيقية",
        journal: "Egyptian Journal of Commercial Studies",
        journalAr: "المجلة المصرية للدراسات التجارية",
        volume: "47(2), 1–29",
        apaCitation: "Abdel-Kader, A. M., Dakrory, M. I., & Ibrahim, S. M. A. (2023). A proposed framework for the relationship between technology characteristics, task–technology fit, Internet of Things technology adoption and internal sales performance: An applied study. Egyptian Journal of Commercial Studies, 47(2), 1–29.",
        apaCitationAr: "عبد القادر، عبد القادر محمد، ودكروري، منى إبراهيم، وإبراهيم، شادي محمد عبد العزيز. (2023). إطار مقترح للعلاقة بين خصائص التكنولوجيا وملاءمة تكنولوجيا المهام وتبني تكنولوجيا إنترنت الأشياء وأداء المبيعات الداخلية: دراسة تطبيقية. المجلة المصرية للدراسات التجارية، 47(2)، 1–29."
      },
      {
        id: "pub-journal-2022",
        authors: "Abdel-Kader, A. M., Dakrory, M. I., & Ibrahim, S. M. A.",
        authorsAr: "عبد القادر، عبد القادر محمد، ودكروري، منى إبراهيم، وإبراهيم، شادي محمد عبد العزيز",
        year: "2022",
        title: "A proposed framework for the relationship between compatibility, image, Internet of Things technology adoption and internal sales performance: An applied study",
        titleAr: "إطار مقترح للعلاقة بين التوافق والصورة الذهنية وتبني تكنولوجيا إنترنت الأشياء وأداء المبيعات الداخلية: دراسة تطبيقية",
        journal: "Egyptian Journal of Commercial Studies",
        journalAr: "المجلة المصرية للدراسات التجارية",
        volume: "46(4), 1–37",
        apaCitation: "Abdel-Kader, A. M., Dakrory, M. I., & Ibrahim, S. M. A. (2022). A proposed framework for the relationship between compatibility, image, Internet of Things technology adoption and internal sales performance: An applied study. Egyptian Journal of Commercial Studies, 46(4), 1–37.",
        apaCitationAr: "عبد القادر، عبد القادر محمد، ودكروري، منى إبراهيم، وإبراهيم، شادي محمد عبد العزيز. (2022). إطار مقترح للعلاقة بين التوافق والصورة الذهنية وتبني تكنولوجيا إنترنت الأشياء وأداء المبيعات الداخلية: دراسة تطبيقية. المجلة المصرية للدراسات التجارية، 46(4)، 1–37."
      },
      {
        id: "pub-journal-2017",
        authors: "El-Mashad, S. E., El-Shabrawy, A. A., El-Iraqi, R. A., Ibrahim, S. M. A., & El-Shenawy, M. S.",
        authorsAr: "المشد، الشيماء الدسوقي، والشبراوي، أميرة علي، والعراقي، رحاب عادل، وإبراهيم، شادي محمد، والشنواني، مروة سعد",
        year: "2017",
        title: "The relationship between sensory marketing and customer buying behavior: Evidence from international fast-food restaurant customers in Dakahlia Governorate",
        titleAr: "العلاقة بين التسويق الحسي والسلوك الشرائي للعميل بالتطبيق على عملاء مطاعم الوجبات السريعة العالمية بمحافظة الدقهلية",
        journal: "Egyptian Journal of Commercial Studies",
        journalAr: "المجلة المصرية للدراسات التجارية",
        volume: "41(3), 161–197",
        apaCitation: "El-Mashad, S. E., El-Shabrawy, A. A., El-Iraqi, R. A., Ibrahim, S. M. A., & El-Shenawy, M. S. (2017). The relationship between sensory marketing and customer buying behavior: Evidence from international fast-food restaurant customers in Dakahlia Governorate. Egyptian Journal of Commercial Studies, 41(3), 161–197.",
        apaCitationAr: "المشد، الشيماء الدسوقي، والشبراوي، أميرة علي، والعراقي، رحاب عادل، وإبراهيم، شادي محمد، والشنواني، مروة سعد. (2017). العلاقة بين التسويق الحسي والسلوك الشرائي للعميل بالتطبيق على عملاء مطاعم الوجبات السريعة العالمية بمحافظة الدقهلية. المجلة المصرية للدراسات التجارية، 41(3)، 161–197."
      },
      {
        id: "pub-journal-2016",
        authors: "Nagm, A. A. R., Obeid, A. Y. H., & Abdel Aziz, S. M.",
        authorsAr: "نجم، عبد الحكيم أحمد ربيع، وعبيد، أحمد يحيى حسين، وعبد العزيز، شادي محمد",
        year: "2016",
        title: "The mediating role of attitude in the relationship between perceived utility and intention to accept mobile marketing: Evidence from mobile network customers in Dakahlia Governorate",
        titleAr: "توسيط الاتجاه في العلاقة بين المنفعة المدركة والنية لقبول التسويق عبر الهاتف المحمول: بالتطبيق على عملاء شركات المحمول في محافظة الدقهلية",
        journal: "Egyptian Journal of Commercial Studies",
        journalAr: "المجلة المصرية للدراسات التجارية",
        volume: "40(2), 611–663",
        apaCitation: "Nagm, A. A. R., Obeid, A. Y. H., & Abdel Aziz, S. M. (2016). The mediating role of attitude in the relationship between perceived utility and intention to accept mobile marketing: Evidence from mobile network customers in Dakahlia Governorate. Egyptian Journal of Commercial Studies, 40(2), 611–663.",
        apaCitationAr: "نجم، عبد الحكيم أحمد ربيع، وعبيد، أحمد يحيى حسين، وعبد العزيز، شادي محمد. (2016). توسيط الاتجاه في العلاقة بين المنفعة المدركة والنية لقبول التسويق عبر الهاتف المحمول: بالتطبيق على عملاء شركات المحمول في محافظة الدقهلية. المجلة المصرية للدراسات التجارية، 40(2), 611–663."
      }
    ],
    conferenceResearch: [
      {
        id: "pub-conf-2025",
        authors: "Abdel Aziz, S. M.",
        authorsAr: "عبد العزيز، شادي محمد",
        year: "2025",
        title: "The impact of social media marketing for technical education on employers' perceived image: A field study using the Information Adoption Model (IAM) in Damietta",
        titleAr: "أثر التسويق عبر وسائل التواصل الاجتماعي للتعليم الفني على الصورة الذهنية المدركة لدى أصحاب الأعمال: دراسة ميدانية في ضوء نموذج تبني المعلومات (IAM) بمحافظة دمياط",
        conference: "Ninth International Conference of the Strategic Forum for Development and Social Peace, Cairo, Egypt",
        conferenceAr: "المؤتمر الدولي التاسع للمنتدى الاستراتيجي للتنمية والسلام الاجتماعي، القاهرة",
        date: "7 December 2025",
        dateAr: "7 ديسمبر 2025",
        apaCitation: "Abdel Aziz, S. M. (2025). The impact of social media marketing for technical education on employers' perceived image: A field study using the Information Adoption Model (IAM) in Damietta. Ninth International Conference of the Strategic Forum for Development and Social Peace, Cairo, Egypt, 7 December 2025.",
        apaCitationAr: "عبد العزيز، شادي محمد. (2025). أثر التسويق عبر وسائل التواصل الاجتماعي للتعليم الفني على الصورة الذهنية المدركة لدى أصحاب الأعمال: دراسة ميدانية في ضوء نموذج تبني المعلومات (IAM) بمحافظة دمياط. المؤتمر الدولي التاسع للمنتدى الاستراتيجي للتنمية والسلام الاجتماعي، القاهرة، 7 ديسمبر 2025."
      }
    ]
  },

  textbooks: [
    {
      id: "book-6",
      titleAr: "إدارة اللوجستيات وسلاسل الإمداد",
      titleEn: "Logistics and Supply Chain Management",
      subjectAr: "التدفقات اللوجستية، سلاسل الإمداد الرقمية، وإدارة النقل والتوزيع والمستودعات والتوريد الاستراتيجي (متاح للتصفح التفاعلي).",
      subjectEn: "Supply chain network design, digital freight, warehouse logistics, strategic sourcing, and distribution systems (Interactive Flipbook available).",
      isFeatured: true,
      badgeAr: "⭐ كتاب تفاعلي مميز (Flipbook)",
      badgeEn: "⭐ Featured Interactive Flipbook",
      flipbookUrl: "https://heyzine.com/flip-book/69f92f8547.html"
    },
    {
      id: "book-1",
      titleAr: "إدارة الأعمال الدولية",
      titleEn: "International Business Management",
      subjectAr: "التجارة والاستثمار الدولي، البيئات الثقافية والسياسية للشركات متعددة الجنسيات.",
      subjectEn: "Global trade, multinational corporations, cross-cultural management, and foreign market entry."
    },
    {
      id: "book-2",
      titleAr: "إدارة المشتريات والمخازن",
      titleEn: "Purchasing and Warehouse Management",
      subjectAr: "تخطيط الشراء، تقييم الموردين، وإدارة المخزون والتخزين الحديث.",
      subjectEn: "Strategic procurement, supplier evaluation, warehouse logistics, and inventory control."
    },
    {
      id: "book-3",
      titleAr: "مبادئ التسويق",
      titleEn: "Principles of Marketing",
      subjectAr: "المزيج التسويقي، تجزئة السوق، وسلوك المستهلك والتسويق الحديث.",
      subjectEn: "Marketing mix (4Ps/7Ps), market segmentation, consumer decision journeys, and branding."
    },
    {
      id: "book-4",
      titleAr: "إدارة المواد",
      titleEn: "Materials Management",
      subjectAr: "تخطيط متطلبات المواد (MRP)، ومراقبة الجودة وحساب التكاليف.",
      subjectEn: "Materials requirements planning, integrated inventory flows, and cost optimization."
    },
    {
      id: "book-5",
      titleAr: "الإدارة المالية",
      titleEn: "Financial Management",
      subjectAr: "التحليل المالي، إدارة رأس المال العامل، وقرارات الاستثمار والتمويل.",
      subjectEn: "Financial statement analysis, working capital management, and capital budgeting."
    },
        {
      id: "book-7",
      titleAr: "مبادئ إدارة الأعمال",
      titleEn: "Principles of Business Administration",
      subjectAr: "التخطيط والتنظيم والتوجيه والرقابة، ونظريات الإدارة الكلاسيكية والحديثة.",
      subjectEn: "Core managerial functions (POLC), organizational theory, and modern executive leadership."
    },
    {
      id: "book-8",
      titleAr: "السلوك التنظيمي",
      titleEn: "Organizational Behavior",
      subjectAr: "دوافع الأفراد، ديناميكيات فرق العمل، والقيادة وثقافة المنظمة.",
      subjectEn: "Workplace motivation, group dynamics, organizational culture, and change management."
    },
    {
      id: "book-9",
      titleAr: "الأعمال الإلكترونية",
      titleEn: "Electronic Business (E-Business)",
      subjectAr: "نماذج التجارة الإلكترونية، بوابات الدفع، والتحول الرقمي للخدمات.",
      subjectEn: "B2B/B2C architectures, digital payment gateways, and enterprise e-commerce systems."
    }
  ],

  huaweiDetails: {
    officialLinks: {
      talent: "https://e.huawei.com/en/talent/",
      academy: "https://e.huawei.com/en/talent/ict-academy/"
    },
    achievements: [
      {
        ar: "المركز الثاني على مستوى جمهورية مصر العربية والميدالية الفضية في مسار الشبكات (Huawei ICT Competition 2025–2026).",
        en: "National Second Place and Silver Medal in the Network Track at Huawei ICT Competition 2025–2026."
      },
      {
        ar: "دعم ورعاية إدارة الأكاديمية للطالبة الفائزة بالميدالية الفضية لتتولى دور سفيرة هواوي الرسمية (Huawei Student Ambassador 2026/2027).",
        en: "Academy leadership mentored and supported the medalist student to serve as Huawei Student Ambassador (2026/2027)."
      },
      {
        ar: "تنظيم المؤتمرات التعريفية والجولات الترويجية لمسابقة هواوي السنوية لستة أعوام جامعية متتالية (من 2021/2022 إلى 2026/2027).",
        en: "Organized annual introductory roadshows for the Huawei ICT Competition across 6 consecutive academic years (2021/22 to 2026/27)."
      },
      {
        ar: "تنسيق مبادرات التعلم الذاتي للذكاء الاصطناعي وجلسات الدعم وترشيح المدربين لبرامج إعداد المدربين (TTT) في 2026.",
        en: "Coordinated AI self-learning initiatives, learner support sessions, and Train-the-Trainer (TTT) nominations in 2026."
      },
      {
        ar: "تمثيل معهد راية في منتدى مدربي هواوي خلال فعاليات Huawei Cloud Day 2025، وحفل تخرج مبادرة بذور من أجل المستقبل (Seeds for the Future).",
        en: "Represented Raya Institute at Huawei Cloud Day 2025 Instructor Forum and Seeds for the Future 9th Cohort graduation."
      }
    ],
    disclaimer: {
      ar: "هذا القسم يعبر عن الدور القيادي والإشرافي للدكتور شادي محمد في إدارة أكاديمية هواوي لتكنولوجيا المعلومات والاتصالات بمعهد راية العالي، وهو جزء من موقعه الشخصي والأكاديمي ولا يمثل الموقع الرسمي لشركة هواوي.",
      en: "This section presents Dr. Shady Mohamed's academic and executive directorship of the Huawei ICT Academy at Raya Higher Institute. It is part of his personal academic portal and does not constitute the official Huawei corporate website."
    }
  },

  projectCaseStudy: {
    title: {
      ar: "مشروع تطبيق معهد راية للطلاب (Raya Student App)",
      en: "Raya Higher Institute Student Mobile Application"
    },
    subtitle: {
      ar: "تأسيس التطبيق الذكي والإشراف على نموذج الأعمال لتعزيز جودة الخدمات الطلابية والتحول الرقمي",
      en: "Founding the Institutional Smart App & Business Model Architecture for Student Digital Transformation"
    },
    overview: {
      ar: "قاد د. شادي محمد عبد العزيز فكرة وتأسيس تطبيق معهد راية للطلاب والإشراف على نموذج أعماله، كمبادرة مؤسسية رائدة تهدف إلى رقمنة تجربة الطالب الجامعي، وربط الخدمات الإدارية والأكاديمية والتدريبية بمنظومة واحدة ذكية.",
      en: "Dr. Shady Mohamed Abd El-Aziz led the conceptualization and business model development of the Raya Higher Institute Student Mobile Application, an institutional initiative modernizing student services and integrating academic, administrative, and training flows."
    },
    pillars: [
      {
        title: { ar: "نموذج الأعمال والقيمة المقدمة", en: "Value Proposition & Business Model" },
        desc: {
          ar: "تصميم نموذج عمل يربط أهداف المؤسسة برضا الطلاب، من خلال توفير نقطة وصول موحدة للجداول، ونتائج الامتحانات، والإعلانات، والتسجيل في الدورات.",
          en: "Structuring a sustainable value model aligning institutional priorities with student satisfaction through unified access to schedules, exams, announcements, and certifications."
        }
      },
      {
        title: { ar: "دعم التحول الرقمي المؤسسي", en: "Institutional Digital Transformation" },
        desc: {
          ar: "تقليل الاعتماد على المعاملات الورقية، وتسريع وتيرة إشعار الطلاب بالفعاليات وفرص التدريب وورش العمل التكنولوجية.",
          en: "Eliminating paper-heavy workflows, accelerating automated event broadcasts, and driving enrollment in tech workshops."
        }
      },
      {
        title: { ar: "التكامل مع مشروعات التخرج", en: "Graduation Project Synergies" },
        desc: {
          ar: "ربط التطبيق بمشروعات تخرج الطلاب مثل رقمنة نظام الحضور والغياب وخدمات متابعة الخريجين، وتحويل مخرجات الطلاب إلى حلول تطبيقية.",
          en: "Bridging classroom projects with operational needs, including digital attendance tracking and alumni career services."
        }
      }
    ]
  },

  learningPlatforms: [
    {
      name: "Huawei Talent",
      category: "Tech & AI",
      url: "https://e.huawei.com/en/talent/",
      desc: {
        ar: "منصة هواوي الرسمية للمسارات التقنية، والشبكات، والحوسبة السحابية، والذكاء الاصطناعي، والشهادات الاحترافية.",
        en: "Official Huawei learning platform for networking, cloud computing, AI, and professional ICT certifications."
      },
      skills: ["Cloud Computing", "AI", "Networking", "5G", "Security"],
      freeStatus: { ar: "مسارات مجانية وامتحانات معتمدة", en: "Free tracks & certified exams" }
    },
    {
      name: "Microsoft Learn",
      category: "Tech & AI",
      url: "https://learn.microsoft.com/",
      desc: {
        ar: "مسارات تعليمية وتطبيقية تفاعلية لتقنيات مايكروسوفت، والذكاء الاصطناعي (Azure)، وتحليل البيانات (Power BI).",
        en: "Hands-on interactive learning paths for Microsoft Azure, generative AI, Power BI, and cloud architecture."
      },
      skills: ["Azure", "Power BI", "Data Analytics", "Productivity"],
      freeStatus: { ar: "محتوى مجاني بالكامل", en: "100% Free interactive content" }
    },
    {
      name: "IBM SkillsBuild",
      category: "Tech & AI",
      url: "https://skillsbuild.org/",
      desc: {
        ar: "برامج تدريبية موجهة للطلاب والشباب في الذكاء الاصطناعي، والأمن السيبراني، والحوسبة السحابية ومهارات العمل.",
        en: "Targeted skill-building platform offering micro-credentials in AI, cybersecurity, and workplace competencies."
      },
      skills: ["AI Fundamentals", "Cybersecurity", "Workplace Skills"],
      freeStatus: { ar: "مجاني مع شارات رقمية", en: "Free with IBM digital badges" }
    },
    {
      name: "Cisco Networking Academy",
      category: "Tech & AI",
      url: "https://www.netacad.com/",
      desc: {
        ar: "أكاديمية سيسكو الرائدة عالمياً في الشبكات، وأمن المعلومات، وإنترنت الأشياء، وبناء الأساس التقني.",
        en: "Industry-standard training in computer networking, cybersecurity fundamentals, and IoT infrastructure."
      },
      skills: ["Networking", "Cybersecurity", "IoT", "Linux"],
      freeStatus: { ar: "دورات ذاتية مجانية ومدفوعة", en: "Free self-paced & instructor-led" }
    },
    {
      name: "Mahara-Tech (ITI)",
      category: "Tech & AI",
      url: "https://maharatech.gov.eg/",
      desc: {
        ar: "منصة معهد تكنولوجيا المعلومات التابع لوزارة الاتصالات وتكنولوجيا المعلومات المصرية لتقديم محتوى عربي متقدم.",
        en: "Egyptian Information Technology Institute (ITI) platform offering premier Arabic IT & tech content."
      },
      skills: ["Web Dev", "Data Science", "Mobile Apps", "Freelancing"],
      freeStatus: { ar: "مجانية وموجهة للمصريين والعرب", en: "Free national educational platform" }
    },
    {
      name: "Google Skillshop",
      category: "Marketing & Business",
      url: "https://skillshop.withgoogle.com/",
      desc: {
        ar: "المنصة الرسمية من جوجل للتدريب والاعتماد على إعلانات جوجل (Google Ads) وتحليلات الويب (Google Analytics 4).",
        en: "Official Google training and certification portal for Google Ads, Google Analytics 4, and marketing tools."
      },
      skills: ["Google Ads", "GA4", "Search Marketing", "Display Ads"],
      freeStatus: { ar: "مجانية بالكامل مع شهادات رسمية", en: "Free courses & Google credentials" }
    },
    {
      name: "HubSpot Academy",
      category: "Marketing & Business",
      url: "https://academy.hubspot.com/",
      desc: {
        ar: "المرجع العالمي الأول في التسويق الداخلي (Inbound Marketing)، وإدارة علاقات العملاء (CRM)، وصناعة المحتوى.",
        en: "Global leader in inbound marketing, social media strategy, content marketing, and sales CRM certifications."
      },
      skills: ["Inbound Marketing", "Content Strategy", "Sales CRM", "Email Marketing"],
      freeStatus: { ar: "مجانية ومعترف بها دولياً", en: "Free globally recognized badges" }
    },
    {
      name: "إدراك (Edraak)",
      category: "General & Career",
      url: "https://www.edraak.org/",
      desc: {
        ar: "منصة تعليمية إلكترونية عربية رائدة تقدم مساقات مجانية في الأعمال، والتطوير الذاتي، والمهارات الوظيفية.",
        en: "Leading Arab massive open online course (MOOC) platform delivering accessible business and soft-skills education."
      },
      skills: ["Soft Skills", "Business Basics", "Arabic Content"],
      freeStatus: { ar: "مجانية 100% مع شهادات إتمام", en: "100% Free with certificates" }
    },
    {
      name: "Coursera",
      category: "General & Career",
      url: "https://www.coursera.org/",
      desc: {
        ar: "أكبر منصة أكاديمية عالمية بالشراكة مع أرقى الجامعات والشركات (Google, IBM, Stanford).",
        en: "Premier global platform partnering with top universities and tech giants for professional specializations."
      },
      skills: ["Management", "Data Science", "Specializations"],
      freeStatus: { ar: "تدقيق مجاني، مع شهادات مدفوعة أو دعم مالي", en: "Free audit mode / Financial aid available" }
    },
    {
      name: "edX",
      category: "General & Career",
      url: "https://www.edx.org/",
      desc: {
        ar: "منصة المقررات المفتوحة التي أسستها هارفارد ومعهد ماساتشوستس (MIT) لتقديم مساقات جامعية دولية.",
        en: "Nonprofit learning destination created by Harvard and MIT offering university-grade verified courses."
      },
      skills: ["Higher Ed", "Economics", "Computer Science"],
      freeStatus: { ar: "تصفح مجاني / شهادات مدفوعة", en: "Free audit / Verified certificates" }
    },
    {
      name: "بنك المعرفة المصري (EKB)",
      category: "Research & Academia",
      url: "https://www.ekb.eg/",
      desc: {
        ar: "أضخم مكتبة رقمية وطنية في العالم، تتيح قواعد البيانات العلمية والمجلات المحكمة للباحثين والطلاب في مصر.",
        en: "The world's largest digital knowledge repository providing Egyptian researchers access to premier journals."
      },
      skills: ["Scientific Research", "Peer-Reviewed Journals", "E-Books"],
      freeStatus: { ar: "مجاني للمصريين في الجامعات والمؤسسات", en: "Free for Egyptian citizens & universities" }
    },
    {
      name: "Google Scholar",
      category: "Research & Academia",
      url: "https://scholar.google.com/",
      desc: {
        ar: "محرك بحث رائد للأدبيات العلمية والأبحاث المحكمة والرسائل الجامعية والاستشهادات الأكاديمية.",
        en: "The ubiquitous search engine for academic articles, theses, books, abstracts, and citation indexes."
      },
      skills: ["Literature Review", "Citations", "Academic Search"],
      freeStatus: { ar: "مجاني ومتاح عالمياً", en: "Free global academic tool" }
    },
    {
      name: "ORCID",
      category: "Research & Academia",
      url: "https://orcid.org/",
      desc: {
        ar: "المعرف الرقمي الدولي الدائم للباحثين والمؤلفين لتوثيق الأنشطة البحثية وضمان دقة نسب المؤلفات.",
        en: "Persistent digital identifier distinguishing every researcher and connecting publications reliably."
      },
      skills: ["Author ID", "Research Profile", "Academic Identity"],
      freeStatus: { ar: "خدمة غير ربحية مجانية", en: "Free open researcher registry" }
    },
    {
      name: "DOAJ (Directory of Open Access Journals)",
      category: "Research & Academia",
      url: "https://doaj.org/",
      desc: {
        ar: "دليل موثوق وشامل للمجلات العلمية ذات الوصول الحر والمحكمة دولياً في مختلف التخصصات.",
        en: "Community-curated online directory that indexes and provides access to high quality open access journals."
      },
      skills: ["Open Access", "Peer-Reviewed Literature", "Journal Indexing"],
      freeStatus: { ar: "وصول مفتوح مجاني بالكامل", en: "100% Open Access" }
    }
  ],

  careerTracks: [
    {
      id: "track-marketing",
      title: { ar: "مسار التسويق الرقمي", en: "Digital Marketing Career Path" },
      icon: "trending-up",
      summary: {
        ar: "بناء كفاءات متقدمة في إعلانات الأداء، واستراتيجيات المحتوى، وسلوك المستهلك وتحليل البيانات التسويقية.",
        en: "Developing mastery in performance marketing, content strategy, customer analytics, and multi-channel campaigns."
      },
      requiredSkills: [
        { ar: "استراتيجيات الإعلانات (Google & Meta Ads)", en: "Performance Ads (Google & Meta Ads)" },
        { ar: "تحليلات الويب (Google Analytics 4)", en: "Web Analytics (GA4)" },
        { ar: "التسويق بالمحتوى والتحسين لمحركات البحث (SEO)", en: "Content Marketing & SEO" },
        { ar: "التسويق بالبريد وإدارة علاقات العملاء (CRM)", en: "Email Marketing & CRM Automation" }
      ],
      learningSteps: [
        { ar: "1. إتقان مبادئ التسويق الأساسية وسلوك المستهلك", en: "1. Master marketing fundamentals & consumer behavior" },
        { ar: "2. دراسة Google Skillshop واجتياز شهادة Google Ads & GA4", en: "2. Complete Google Skillshop (Google Ads & GA4)" },
        { ar: "3. دراسة HubSpot Academy في التسويق الداخلي (Inbound)", en: "3. Earn HubSpot Inbound Marketing Certification" },
        { ar: "4. تنفيذ حملة تسويقية تجريبية وحساب عائد الاستثمار (ROAS)", en: "4. Execute a simulated campaign and measure ROAS" }
      ],
      platforms: ["Google Skillshop", "HubSpot Academy", "Mahara-Tech"],
      projectIdea: {
        ar: "إعداد خطة تسويق رقمي متكاملة لعلامة تجارية محلية تشمل دراسة المنافسين وتصميم الإعلانات وتحديد مؤشرات الأداء KPIs.",
        en: "Build a full digital marketing campaign blueprint for a local business with competitive analysis and KPI dashboard."
      }
    },
    {
      id: "track-ai-business",
      title: { ar: "مسار الذكاء الاصطناعي للأعمال", en: "AI in Business & Enterprise Path" },
      icon: "cpu",
      summary: {
        ar: "توظيف نماذج الذكاء الاصطناعي التوليدي والتحليلي في أتمتة العمليات الإدارية واتخاذ القرارات التجارية.",
        en: "Leveraging generative and predictive AI to automate business workflows and enhance managerial decisions."
      },
      requiredSkills: [
        { ar: "هندسة الأوامر والنماذج التوليدية (Prompt Engineering)", en: "Prompt Engineering & Generative AI" },
        { ar: "تحليل البيانات التنبؤي للأعمال", en: "Predictive Business Analytics" },
        { ar: "أخلاقيات الذكاء الاصطناعي والمسؤولية والسيادة الرقمية", en: "AI Ethics, Governance & Digital Sovereignty" },
        { ar: "أتمتة المهام اليومية باستخدام أدوات الذكاء الاصطناعي", en: "Workflow Automation with AI Tools" }
      ],
      learningSteps: [
        { ar: "1. فهم أساسيات الذكاء الاصطناعي عبر مسار Huawei Talent للذكاء الاصطناعي", en: "1. Learn AI fundamentals via Huawei Talent" },
        { ar: "2. اجتياز مسار IBM SkillsBuild في أساسيات الذكاء الاصطناعي", en: "2. Complete IBM SkillsBuild AI Fundamentals badge" },
        { ar: "3. التدرب على أدوات Microsoft AI عبر Microsoft Learn", en: "3. Practice Microsoft AI solutions on Microsoft Learn" },
        { ar: "4. بناء نظام أتمتة إداري مخصص لمؤسسة خدمية أو تعليمية", en: "4. Build an administrative automation tool for a service firm" }
      ],
      platforms: ["Huawei Talent", "IBM SkillsBuild", "Microsoft Learn"],
      projectIdea: {
        ar: "تصميم مساعد افتراضي ذكي يجيب عن استفسارات العملاء أو الطلاب ويوثق متطلبات الخدمة تلقائياً.",
        en: "Design an intelligent chatbot workflow that handles customer queries and automates lead capture."
      }
    },
    {
      id: "track-entrepreneurship",
      title: { ar: "مسار ريادة الأعمال الرقمية", en: "Digital Entrepreneurship Path" },
      icon: "zap",
      summary: {
        ar: "تحويل الأفكار المبتكرة إلى نماذج أعمال رقمية قابلة للنمو والاستثمار والتوسع في الأسواق.",
        en: "Transforming creative ideas into scalable, investable digital business models and startups."
      },
      requiredSkills: [
        { ar: "تصميم مخطط نموذج العمل (Business Model Canvas)", en: "Business Model Canvas (BMC) Architecture" },
        { ar: "دراسات الجدوى الاقتصادية والتحليل المالي للشركات الناشئة", en: "Financial Feasibility & Unit Economics" },
        { ar: "منهجية الشركات الناشئة المرنة (Lean Startup & MVP)", en: "Lean Startup & Minimum Viable Product (MVP)" },
        { ar: "مهارات العرض التقديمي للمستثمرين (Pitch Deck)", en: "Investor Pitching & Storytelling" }
      ],
      learningSteps: [
        { ar: "1. دراسة استراتيجيات الأعمال وتطوير النماذج الرقمية", en: "1. Study business strategies & digital business models" },
        { ar: "2. الاستفادة من مبادرات إبداع 360 وبرامج ريادة الأعمال الشبابية", en: "2. Engage with Ebda3 360 & youth entrepreneurship hubs" },
        { ar: "3. بناء نموذج أولي واختباره مع 50 مستخدماً حقيقياً", en: "3. Build an MVP and validate with 50 real customers" },
        { ar: "4. إعداد الملف الاستثماري والعرض على مسابقات ريادة الأعمال", en: "4. Craft a pitch deck and participate in incubator programs" }
      ],
      platforms: ["إدراك", "Coursera", "Mahara-Tech"],
      projectIdea: {
        ar: "صياغة دراسة متكاملة لمنصة رقمية ناشئة تحل مشكلة لوجستية أو طلابية مع نموذج مالي للعام الأول.",
        en: "Draft a comprehensive startup concept resolving a logistics bottleneck with 1-year financial model."
      }
    },
    {
      id: "track-management",
      title: { ar: "مسار إدارة الأعمال والقيادة التنفيذية", en: "Business Administration & Management" },
      icon: "briefcase",
      summary: {
        ar: "تأهيل الكوادر الإدارية لقيادة فرق العمل، والتخطيط الاستراتيجي، وتحسين الأداء المؤسسي.",
        en: "Preparing future managers to lead teams, execute strategic plans, and drive operational performance."
      },
      requiredSkills: [
        { ar: "التخطيط الاستراتيجي ومؤشرات قياس الأداء (OKRs & KPIs)", en: "Strategic Planning & OKRs/KPIs" },
        { ar: "إدارة العمليات وسلاسل القيمة", en: "Operations & Value Chain Management" },
        { ar: "إدارة التغيير المؤسسي وإدارة الأزمات", en: "Change Management & Crisis Leadership" },
        { ar: "السلوك التنظيمي والقيادة التحفيزية", en: "Organizational Behavior & Inspirational Leadership" }
      ],
      learningSteps: [
        { ar: "1. دراسة مبادئ الإدارة والسلوك التنظيمي بعمق", en: "1. Master management principles & organizational behavior" },
        { ar: "2. تطبيق أدوات التحليل الاستراتيجي (SWOT, PESTEL, Porter 5)", en: "2. Practice strategic frameworks (SWOT, PESTEL, Porter)" },
        { ar: "3. دراسة برامج الإدارة في Coursera أو edX", en: "3. Complete foundational leadership courses on Coursera/edX" },
        { ar: "4. تحليل دراسة حالة واقعية لشركة واجهت تحولاً في نموذج أعمالها", en: "4. Conduct a real-world case study on business model pivot" }
      ],
      platforms: ["Coursera", "edX", "إدراك"],
      projectIdea: {
        ar: "إعداد خطة تطوير مؤسسي لشركة متوسطة تشمل إعادة هيكلة العمليات ووضع مؤشرات أداء ذكية.",
        en: "Develop an organizational restructuring plan for a mid-sized firm with smart KPI governance."
      }
    },
    {
      id: "track-logistics",
      featuredBook: {
        title: { ar: "كتاب إدارة اللوجستيات وسلاسل الإمداد", en: "Logistics and Supply Chain Management" },
        author: { ar: "تأليف: د. شادي محمد عبد العزيز إبراهيم", en: "By: Dr. Shady Mohamed Abd El-Aziz" },
        badge: { ar: "كتاب موصى به للتطوير الذاتي (قراءة تفاعلية مجانية)", en: "Recommended Self-Development Book (Free Interactive Flipbook)" },
        desc: {
          ar: "مرجع شامل يجمع بين التأصيل الأكاديمي والتطبيق العملي لتمكين الراغبين في دخول مجال سلاسل الإمداد والخدمات اللوجستية واحترافه.",
          en: "A comprehensive reference combining academic foundations with real-world applications for supply chain practitioners."
        },
        url: "https://heyzine.com/flip-book/69f92f8547.html"
      },
      title: { ar: "مسار اللوجستيات وسلاسل الإمداد", en: "Logistics & Supply Chain Management" },
      icon: "truck",
      summary: {
        ar: "التخصص في شريان التجارة العالمية: إدارة المشتريات، المخازن، النقل، وشبكات التوزيع المرنة.",
        en: "Specializing in the backbone of commerce: procurement, inventory, transport, and resilient distribution."
      },
      requiredSkills: [
        { ar: "إدارة المشتريات وتأهيل الموردين", en: "Procurement & Vendor Qualification" },
        { ar: "تخطيط المخزون ونماذج الطلب الاقتصادي (EOQ)", en: "Inventory Control & EOQ Optimization" },
        { ar: "الشحن الدولي واللوجستيات الرقمية", en: "Freight Forwarding & Digital Logistics" },
        { ar: "إدارة مخاطر سلاسل الإمداد والاستدامة", en: "Supply Chain Risk Management & Green Logistics" }
      ],
      learningSteps: [
        { ar: "1. دراسة إدارة المواد والمشتريات واللوجستيات", en: "1. Study materials, procurement & supply chain textbooks" },
        { ar: "2. فهم برمجيات إدارة المستودعات (WMS) وتخطيط الموارد (ERP)", en: "2. Learn Warehouse Management & ERP systems concepts" },
        { ar: "3. الالتحاق بمساقات سلاسل الإمداد المتقدمة على edX أو Coursera", en: "3. Take specialized supply chain courses on edX or Coursera" },
        { ar: "4. تنفيذ مشروع عملي لتخفيض هدر المخزون وتحسين مسارات النقل", en: "4. Optimize an inventory routing model to reduce freight waste" }
      ],
      platforms: ["edX", "Coursera", "بنك المعرفة المصري"],
      projectIdea: {
        ar: "محاكاة إعادة تنظيم مسار التوزيع لمصنع محلي وتقليل زمن التوريد بنسبة 15%.",
        en: "Simulate distribution route redesign for a regional manufacturer to reduce lead time by 15%."
      }
    },
    {
      id: "track-communication",
      title: { ar: "مسار التواصل والجاهزية لسوق العمل", en: "Workplace Communication & Employability" },
      icon: "message-square",
      summary: {
        ar: "اكتساب المهارات الشخصية والاحترافية الأكثر طلباً: الإقناع، العرض الفعال، وإدارة فرق العمل.",
        en: "Mastering the highest in-demand workplace soft skills: persuasion, presentation, and team synergy."
      },
      requiredSkills: [
        { ar: "مهارات العرض والإلقاء الفعال (Presentation Skills)", en: "High-Impact Presentation Skills" },
        { ar: "التفاوض المؤسسي وإدارة النزاعات", en: "Workplace Negotiation & Conflict Resolution" },
        { ar: "كتابة المراسلات والتقارير الإدارية الاحترافية", en: "Business Writing & Executive Reporting" },
        { ar: "إدارة المقابلات الشخصية وبناء السيرة الذاتية المهنية (ATS)", en: "Interview Excellence & ATS-Friendly CV Building" }
      ],
      learningSteps: [
        { ar: "1. متابعة سلسلة «دقيقة إدارة» لاكتساب ومضات إدارية مكثفة", en: "1. Follow the 'Management Minute' series for practical insights" },
        { ar: "2. اجتياز دورات التواصل الفعال عبر إدراك وMahara-Tech", en: "2. Complete interpersonal communication tracks on Edraak" },
        { ar: "3. التدرب على الإلقاء أمام الجمهور من خلال الأنشطة والملتقيات", en: "3. Practice public speaking in university clubs & forums" },
        { ar: "4. صياغة سيرة ذاتية دولية وبناء حساب لينكد إن احترافي", en: "4. Build an executive LinkedIn profile and ATS-ready resume" }
      ],
      platforms: ["إدراك", "Mahara-Tech", "LinkedIn Learning"],
      projectIdea: {
        ar: "إلقاء عرض تقديمي مدته 5 دقائق حول فكرة إدارية ملهمة ومشاركتها مع مجتمع الطلاب.",
        en: "Deliver a 5-minute TED-style presentation on an innovative management concept."
      }
    },
    {
      id: "track-research",
      title: { ar: "مسار البحث العلمي والمعرفة", en: "Scientific & Academic Research Path" },
      icon: "book-open",
      summary: {
        ar: "بناء أسس التفكير العلمي للباحثين والطلاب: تصميم الدراسات، المنهجيات، النشر المحكم، والاستشهاد العلمي.",
        en: "Cultivating academic rigor: research design, quantitative methods, peer-reviewed publishing, and APA citations."
      },
      requiredSkills: [
        { ar: "مراجعة الأدبيات وصياغة الفجوة البحثية", en: "Literature Review & Research Gap Identification" },
        { ar: "المنهجيات التطبيقية والتحليل الإحصائي (SPSS/PLS-SEM)", en: "Quantitative Methods & PLS-SEM/SPSS Analysis" },
        { ar: "التوثيق العلمي وفق معايير APA 7", en: "APA 7 Style Referencing & Citation Rigor" },
        { ar: "أخلاقيات النشر العلمي والنزاهة الأكاديمية", en: "Publication Ethics, Peer-Review & Integrity" }
      ],
      learningSteps: [
        { ar: "1. تفعيل حساب بنك المعرفة المصري (EKB) والبحث في المجلات المحكمة", en: "1. Activate EKB account and search indexed databases" },
        { ar: "2. تعلم استخدام Google Scholar وORCID ودليل DOAJ", en: "2. Leverage Google Scholar, ORCID, and DOAJ directories" },
        { ar: "3. دراسة مناهج البحث العلمي وأخلاقيات البحث بجامعة المنصورة", en: "3. Study research methodology and publication ethics" },
        { ar: "4. إعداد ورقة بحثية مصغرة والمشاركة في ملتقيات شباب الباحثين", en: "4. Draft an academic working paper for a student research forum" }
      ],
      platforms: ["بنك المعرفة المصري", "Google Scholar", "ORCID", "DOAJ"],
      projectIdea: {
        ar: "إعداد مراجعة منهجية للأدبيات (Systematic Literature Review) حول تبني تقنية إنترنت الأشياء أو الذكاء الاصطناعي في قطاع الأعمال.",
        en: "Author a systematic literature review on IoT or AI adoption in business administration."
      }
    }
  ],

  mediaPressItems: [
    {
      id: "media-almasaa",
      outlet: { ar: "جريدة المساء المصرية", en: "Al-Masaa Newspaper (Egypt)" },
      title: {
        ar: "مشاركة صحفية بجريدة المساء: تمكين الشباب بالذكاء الاصطناعي وريادة الأعمال وتنمية المهارات",
        en: "Feature Commentary: Youth Empowerment Through AI, Entrepreneurship & Skills Development"
      },
      date: "2026-09-08",
      type: { ar: "تحقيق صحفي ومساهمة برأي متخصص", en: "Expert Press Commentary & Feature" },
      desc: {
        ar: "مشاركة أكاديمية بجريدة المساء المصرية ضمن ملف «الشباب.. ثروة تنتظر الفرصة»، استعرضت الدور الحيوي لأدوات الذكاء الاصطناعي والتحول الرقمي في تقليص فجوة التوظيف وتأهيل خريجي الجامعات لسوق العمل الحديث.",
        en: "Academic feature commentary in Al-Masaa Egyptian newspaper analyzing how artificial intelligence and entrepreneurial competencies bridge the modern employment gap for university graduates."
      },
      image: "assets/images/events/event_06/cover.jpg",
      link: "https://drive.google.com/file/d/1874NMPu326OohbHovJRIDrVng1Zz3vJ5/view?usp=sharing",
      facebookLink: "https://www.facebook.com/dr.shady.m.abdelaziz/posts/pfbid0bq4dPBgpZMF2D2qhesV1ttHe2wR7CvyhD65UehqXLTrCEgDFftym3URHgFa7KJntl"
    },
    {
      id: "media-parlamaneyat",
      outlet: { ar: "موقع برلمانيات الإخباري", en: "Parlamaneyat News Portal" },
      title: {
        ar: "تغطية إعلامية: المحاضرة الافتتاحية لدورة الوعي الوطني في عصر الذكاء الاصطناعي بالمحكمة العربية للتحكيم",
        en: "Press Coverage: Keynote Lecture on National Awareness in the AI Era at Arab Arbitration Court"
      },
      date: "2026-11-26",
      type: { ar: "تغطية صحفية لفعالية وطنية", en: "Press Coverage of National Event" },
      desc: {
        ar: "تغطية صحفية وإعلامية موسعة عبر منصة برلمانيات لإلقاء د. شادي محمد عبد العزيز المحاضرة الافتتاحية للدورة التدريبية بالمحكمة العربية للتحكيم بحضور نخبة من القيادات القضائية والشبابية، والتأكيد على الاستخدام المسؤول للتكنولوجيا.",
        en: "Comprehensive press coverage of Dr. Shady Mohamed's opening keynote address at the Arab Arbitration Court on national technological awareness and responsible AI adoption."
      },
      image: "assets/images/events/event_01/cover.jpg",
      link: "https://parlamaneyat.com/article/6280?utm_source=chatgpt.com",
      facebookLink: "https://www.facebook.com/dr.shady.m.abdelaziz/posts/pfbid0oq4PzncX4LenTN9ieEwkbW9wCdjsdHmffvxxAS3twhPT3123AdSLLs5GLa3Fn6Dol"
    },
    {
      id: "media-misr-ikhbariya",
      outlet: { ar: "موقع مصر الإخبارية (Egyptke)", en: "Misr Al-Ikhbariya (Egyptke)" },
      title: {
        ar: "تغطية صحفية: انطلاق فعاليات مشروع إبداع 360 بمحافظة دمياط ومحاضرة الذكاء الاصطناعي",
        en: "Press Coverage: Launch of Ebda3 360 Initiative in Damietta & AI Public Lecture"
      },
      date: "2025-11-09",
      type: { ar: "تغطية صحفية لمبادرة وطنية شبابية", en: "National Youth Project Press Coverage" },
      desc: {
        ar: "تغطية إعلامية لمشاركة د. شادي محمد كمتحدث رئيسي في الجلسة الحوارية «الذكاء الاصطناعي بين العلم والتطبيق العملي في سوق العمل» بمركز شباب دمياط الجديدة برعاية وزارة الشباب والرياضة.",
        en: "Media coverage of Dr. Shady Mohamed's keynote panel on AI practical applications in the job market during the Ebda3 360 launch in Damietta organized by the Ministry of Youth & Sports."
      },
      image: "assets/images/events/event_10/cover.jpg",
      link: "https://www.facebook.com/dr.shady.m.abdelaziz/posts/pfbid0qL3w2eGjJ4xXU1uE7B2sJc8mN1k",
      facebookLink: "https://www.facebook.com/dr.shady.m.abdelaziz/posts/pfbid0qL3w2eGjJ4xXU1uE7B2sJc8mN1k"
    }
  ],

  
  aboutVision: {
    title: { ar: "الرؤية وفلسفة العمل الأكاديمي والمهني", en: "Vision & Academic-Executive Philosophy" },
    lead: {
      ar: "تنطلق الرؤية المهنية للدكتور شادي محمد عبد العزيز من الإيمان بأن التعليم العالي الحديث يجب ألا يقتصر على نقل المعارف النظرية داخل القاعات، بل ينبغي أن يكون جسراً حقيقياً يربط الطالب باحتياجات سوق العمل الديناميكي ومتطلبات الثورة الصناعية الرابعة.",
      en: "Dr. Shady Mohamed Abd El-Aziz's professional philosophy is rooted in the conviction that contemporary higher education must transcend theoretical lecturing to become an authentic bridge connecting students to dynamic market needs and Fourth Industrial Revolution frontiers."
    },
    body: {
      ar: "من خلال المزج بين التدريس الجامعي وإدارة البرامج التكنولوجية المتقدمة كأكاديمية هواوي، يحرص د. شادي على غرس مهارات التفكير النقدي، والريادة الرقمية، والاستخدام المسؤول لتقنيات الذكاء الاصطناعي لدى الأجيال الصاعدة. وعلى الصعيد الاستشاري والمؤسسي، يركز على تمكين الشركات من إعادة هندسة نماذج أعمالها والتحول نحو الاقتصاد الرقمي القائم على البيانات، مع الارتقاء بالأداء التسويقي واللوجستي.",
      en: "By synergizing university teaching with high-impact technology partnerships like Huawei ICT Academy, Dr. Shady instills critical thinking, digital entrepreneurship, and responsible AI adoption among future leaders. Institutionally and consultatively, he empowers organizations to re-engineer business models, embrace data-driven ecosystems, and elevate strategic marketing and logistics performance."
    }
  },

  academicDetails: {
    coursesHeading: { ar: "المقررات الدراسية الجامعية المتخصصة", en: "Specialized University Teaching Courses" },
    courses: [
      { ar: "مبادئ إدارة الأعمال (Principles of Business Administration)", en: "Principles of Business Administration" },
      { ar: "إدارة اللوجستيات وسلاسل الإمداد (Logistics & Supply Chain)", en: "Logistics and Supply Chain Management" },
      { ar: "مبادئ التسويق وسلوك المستهلك (Principles of Marketing)", en: "Principles of Marketing & Consumer Behavior" },
      { ar: "الإدارة المالية وقرارات التمويل (Financial Management)", en: "Financial Management & Capital Budgeting" },
      { ar: "السلوك التنظيمي وديناميكيات القيادة (Organizational Behavior)", en: "Organizational Behavior & Executive Leadership" },
      { ar: "إدارة الأعمال الدولية والشركات متعددة الجنسيات", en: "International Business & Multinational Corporations" },
      { ar: "إدارة المشتريات والمخازن وإدارة المواد (Procurement & Materials)", en: "Procurement, Warehousing & Materials Management" },
      { ar: "الأعمال والتجارة الإلكترونية (E-Business)", en: "Electronic Business (E-Business) & Digital Commerce" }
    ],
    gradHeading: { ar: "الإشراف على مشروعات التخرج والابتكار الطلابي", en: "Graduation Project Supervision & Student Innovation" },
    gradProjects: [
      {
        year: "2022/2023",
        title: { ar: "تطبيق التحول الرقمي لنظام الحضور والغياب لدعم جودة الخدمات بمعهد راية", en: "Digital Transformation of Student Attendance to Support Educational Service Quality at Raya Institute" }
      },
      {
        year: "2023/2024",
        title: { ar: "دور التحول الرقمي في تعزيز جودة خدمات التدريب والتوظيف بمعهد راية", en: "The Role of Digital Transformation in Enhancing Training & Placement Services at Raya Institute" }
      },
      {
        year: "2023/2024",
        title: { ar: "تطبيق التحول الرقمي لخدمات متابعة الخريجين ودعم جودة الخدمات الإلكترونية", en: "Digital Transformation of Alumni Tracking & Career Support Quality Framework" }
      }
    ]
  },

  huaweiContent: {
    lead: {
      ar: "يقود د. شادي محمد عبد العزيز الإدارة التنفيذية لأكاديمية هواوي لتكنولوجيا المعلومات والاتصالات بمعهد راية العالي للإدارة والتجارة الخارجية، كشراكة استراتيجية رائدة بين قطاع التعليم العالي وكبرى الشركات التكنولوجية العالمية.",
      en: "Dr. Shady Mohamed Abd El-Aziz leads the executive directorship of the Huawei ICT Academy at Raya Higher Institute for Management and Foreign Trade, establishing an exemplary strategic partnership between higher education and the global technology industry."
    },
    body: {
      ar: "تهدف الأكاديمية إلى تدريب وتأهيل الطلاب في أحدث مسارات التكنولوجيا المتقدمة، بما يشمل الحوسبة السحابية (Cloud Computing)، الذكاء الاصطناعي (AI)، شبكات البيانات (Datacom Routing & Switching)، والأمن السيبراني، مع تمكينهم من اجتياز اختبارات الشهادات الدولية المعتمدة من هواوي مجاناً والمنافسة في مسابقة هواوي العالمية لتكنولوجيا المعلومات والاتصالات.",
      en: "The Academy aims to equip students with enterprise-grade tech capabilities in Cloud Computing, Artificial Intelligence, Datacom Routing & Switching, and Cybersecurity, empowering them to earn certified international credentials and compete in the prestigious global Huawei ICT Competition."
    },
    pillars: [
      {
        title: { ar: "مسارات تكنولوجية معتمدة", en: "Certified Tech Tracks" },
        desc: { ar: "حوسبة سحابية، ذكاء اصطناعي، شبكات، وأمن سيبراني بمنهجيات تدريبية عالمية.", en: "Global curricula in Cloud Computing, AI, Datacom Routing, and Cybersecurity." }
      },
      {
        title: { ar: "تمويل الشهادات الاحترافية", en: "Full Exam Sponsorship" },
        desc: { ar: "توفير قسائم اختبارات الشهادات الدولية المعتمدة مجاناً للطلاب المتميزين.", en: "Sponsoring international certification exam vouchers for top-performing students." }
      },
      {
        title: { ar: "تأهيل المنافسات العالمية", en: "Global Competition Mentoring" },
        desc: { ar: "إعداد الفرق الطلابية للمنافسة في مسابقة هواوي السنوية محلياً ودولياً.", en: "Preparing and mentoring student cohorts for the annual global Huawei ICT Competition." }
      },
      {
        title: { ar: "رعاية سفراء هواوي للطلاب", en: "Student Ambassador Leadership" },
        desc: { ar: "احتضان المواهب الفائزة وتأهيلها لتولي أدوار قيادية وسفراء تكنولوجيين.", en: "Nurturing winning medalists to serve as official Student Ambassadors." }
      }
    ]
  },

  consultingContent: {
    lead: {
      ar: "يقدم د. شادي محمد عبد العزيز حلولاً استشارية وبرامج تدريبية متخصصة تستند إلى أفضل الممارسات الإدارية والتحول الرقمي، لمساعدة المؤسسات على تحقيق التميز التشغيلي والنمو المستدام.",
      en: "Dr. Shady Mohamed Abd El-Aziz delivers tailored executive consulting and corporate training programs rooted in modern managerial frameworks and digital transformation, driving operational excellence and sustainable market growth."
    },
    services: [
      {
        title: { ar: "استشارات التحول الرقمي وتطوير الأعمال", en: "Digital Business Transformation Consulting" },
        desc: { ar: "إعادة هندسة نماذج الأعمال التقليدية، وأتمتة العمليات، وتطبيق استراتيجيات الاقتصاد الرقمي القائم على البيانات.", en: "Re-engineering traditional business models, digitizing processes, and deploying data-driven growth strategies." }
      },
      {
        title: { ar: "استراتيجيات التسويق الرقمي وتجربة العميل", en: "Digital Marketing & Customer Experience (CX)" },
        desc: { ar: "بناء استراتيجيات التسويق الرقمي المتكاملة، وتحسين رحلة المستهلك، وتعزيز الولاء الرقمي للمؤسسات.", en: "Building omnichannel digital marketing strategies, optimizing consumer decision journeys, and enhancing digital loyalty." }
      },
      {
        title: { ar: "تخطيط اللوجستيات وسلاسل الإمداد", en: "Supply Chain & Logistics Strategy" },
        desc: { ar: "تحسين شبكات التوزيع والتخزين الذكي، وخفض هدر المخزون، وربط العمليات بنظم WMS/ERP الحديثة.", en: "Optimizing distribution networks, intelligent inventory management, and integrating advanced WMS/ERP workflows." }
      },
      {
        title: { ar: "التطوير المؤسسي وضمان الجودة الأكاديمية", en: "Institutional Development & Quality Assurance" },
        desc: { ar: "تطبيق معايير الجودة والاعتماد المؤسسي (NAQAAE)، وتصميم مؤشرات الأداء (KPIs) ونظم التقويم الداخلي.", en: "Deploying national accreditation standards (NAQAAE), designing strategic KPIs, and establishing internal review systems." }
      }
    ],
    trainingHeading: { ar: "برامج التدريب المؤسسي والتنفيذي الموجه", en: "Corporate & Executive Training Programs" },
    trainingLead: {
      ar: "برامج تدريبية وتطبيقية موجهة للقيادات الإدارية وفرق العمل في الشركات والبنوك والمؤسسات التعليمية والجهات الحكومية:",
      en: "High-impact hands-on executive programs designed for corporate leaders, enterprise teams, banks, universities, and government bodies:"
    },
    trainingPillars: [
      { ar: "القيادة الإدارية وبناء فرق العمل عالية الأداء", en: "Executive Leadership & High-Performance Team Dynamics" },
      { ar: "إدارة اللوجستيات والمشتريات وسلاسل التوريد الحديثة", en: "Modern Logistics, Strategic Procurement & Supply Chains" },
      { ar: "التسويق الرقمي وإدارة الحملات المبنية على البيانات", en: "Digital Marketing & Data-Driven Campaign Management" },
      { ar: "تطبيقات الذكاء الاصطناعي وأدواته في بيئة الأعمال", en: "Enterprise AI Applications & Productivity Toolkits" }
    ]
  },

  communityContent: {
    lead: {
      ar: "يؤمن د. شادي محمد عبد العزيز بالمسؤولية المجتمعية لعضو هيئة التدريس في نشر الوعي وبناء قدرات الشباب والتعاون مع مؤسسات الدولة الوطنية.",
      en: "Dr. Shady Mohamed Abd El-Aziz firmly believes in the social responsibility of academic faculty to cultivate national awareness, empower youth capabilities, and partner with esteemed public institutions."
    },
    initiatives: [
      {
        title: { ar: "المحكمة العربية للتحكيم وتسوية منازعات الاقتصاد الرقمي", en: "Arab Court of Arbitration & Digital Dispute Resolution" },
        role: { ar: "محاضر رئيسي ومتحدث رسمي", en: "Keynote Lecturer & Official Speaker" },
        desc: { ar: "تقديم المحاضرة الافتتاحية لدورة «الوعي الوطني في عصر الذكاء الاصطناعي» ونشر ثقافة السيادة الرقمية والحوكمة القانونية للتقنيات الحديثة.", en: "Delivered the opening keynote lecture for 'National Awareness in the AI Era', addressing digital sovereignty and tech governance." }
      },
      {
        title: { ar: "وزارة الشباب والرياضة والبرامج الوطنية", en: "Ministry of Youth and Sports National Programs" },
        role: { ar: "مدرب ومحاضر معتمد في البرامج الوطنية", en: "Certified Trainer & Keynote Speaker" },
        desc: { ar: "المشاركة الفعالة في مبادرات «صيف شبابنا» و«درب» وتأهيل كوادر مراكز الشباب بالدقهلية ودمياط لسوق العمل الرقمي.", en: "Active leadership in 'Youth Summer' and 'Darb' initiatives, preparing youth center cohorts across Damietta and Dakahlia for digital careers." }
      },
      {
        title: { ar: "أسرة داتا الطلابية (Data Student Family)", en: "Data Student Family at Raya Institute" },
        role: { ar: "المؤسس والرائد الأكاديمي", en: "Founder & Academic Leader" },
        desc: { ar: "تأسيس وقيادة أكبر أسرة طلابية بالمعهد لبناء المهارات التكنولوجية والشخصية، وتنظيم المعارض العلمية والمسابقات والفعاليات الريادية.", en: "Founded and mentored the institute's largest student society dedicated to tech literacy, leadership bootcamps, and entrepreneurial exhibitions." }
      },
      {
        title: { ar: "المشروع القومي إبداع 360", en: "National Ebdaa 360 Initiative" },
        role: { ar: "عضو الهيئة الاستشارية العليا", en: "Advisory Board Member" },
        desc: { ar: "تقديم الرأي الاستشاري في تحكيم المشروعات الريادية والابتكارات الرقمية للشباب بالتعاون مع الجامعات والمؤسسات الحاضنة.", en: "Providing strategic advisory and evaluation for youth startup innovations and digital ventures in collaboration with university incubators." }
      }
    ]
  },
  managementMinutePillars: [
    {
      title: { ar: "الإدارة الفعالة", en: "Effective Management" },
      desc: { ar: "تبسيط النظريات الإدارية وتحويلها إلى ممارسات يومية قابلة للتنفيذ في المؤسسات.", en: "Translating management theories into actionable daily practices for high-performing teams." }
    },
    {
      title: { ar: "القيادة والتأثير", en: "Leadership & Influence" },
      desc: { ar: "فن قيادة الأفراد وبناء الثقة وإلهام فرق العمل نحو تحقيق الأهداف المشتركة.", en: "The art of empowering people, building trust, and inspiring teams toward shared vision." }
    },
    {
      title: { ar: "بيئة العمل والثقافة المؤسسية", en: "Workplace Culture" },
      desc: { ar: "صناعة بيئات عمل إيجابية تشجع الإبداع وتقلل الاحتراق الوظيفي والنزاعات.", en: "Cultivating positive work cultures that stimulate innovation and prevent burnout." }
    },
    {
      title: { ar: "المهارات الشخصية والمهنية", en: "Soft & Career Skills" },
      desc: { ar: "تطوير الذات، وإدارة الوقت والأولويات، والتواصل الذكي مع الزملاء والرؤساء.", en: "Personal development, priority management, and high-impact professional communication." }
    },
    {
      title: { ar: "التسويق وتجربة العميل", en: "Marketing & CX" },
      desc: { ar: "فهم العميل في العصر الرقمي، وبناء الولاء، وخلق تجارب تسويقية مميزة.", en: "Understanding the modern digital consumer and delivering memorable customer journeys." }
    },
    {
      title: { ar: "الذكاء الاصطناعي وريادة الأعمال", en: "AI & Entrepreneurship" },
      desc: { ar: "اقتناص الفرص الرقمية، واستخدام الذكاء الاصطناعي لرفع الإنتاجية وتطوير المشروعات.", en: "Seizing digital opportunities and utilizing AI to boost productivity and scale startups." }
    }
  ]
};

// Export for browser and node
if (typeof module !== 'undefined' && module.exports) {
  module.exports = SiteData;
}
