const translations = {
  en: {
    nav: {
      home: "Home", about: "About", services: "Services", projects: "Projects", contact: "Contact",
    },
    footer: { copyright: "Oroub Ajarmeh · Full-Stack Web Developer" },
    banner: {
      badge: "Available for freelance",
      title1: "Full-Stack", title2: "Web Developer",
      description: "I build scalable, production-ready web applications from pixel-perfect frontends to robust backend APIs. 2 years of experience shipping real products.",
      name: "Oroub Ajarmeh", cta1: "Download Resume", cta2: "Let's Talk →",
    },
    about: {
      label: "About Me", title1: "The developer behind", title2: "the code",
      bio: "I'm a full-stack developer with 2 years of professional experience building web applications end-to-end. I care deeply about writing clean, maintainable code and delivering products that actually work — on time, every time. As a new freelancer, I bring the energy and ownership of someone who",
      bioStrong: "treats every project like it's my own startup.",
      stats: [
        { num: "2+", label: "Years Experience" }, { num: "10+", label: "Projects Shipped" },
        { num: "4",  label: "Core Frameworks" },  { num: "100%", label: "Client Focus" },
      ],
      skills: [
        { cat: "Frontend", items: ["React.js","Angular","Vue 2 & 3","JavaScript (ES6+)","HTML5 / CSS3"] },
        { cat: "Backend",  items: ["Laravel (PHP)","ASP.NET Core (C#)","REST APIs","Auth & Security"] },
        { cat: "Database", items: ["MySQL","SQL Server","phpMyAdmin","Schema Design"] },
        { cat: "Tools",    items: ["Git & GitHub","Third-party APIs","CRM Integrations","Payment Gateways"] },
      ],
    },
    services: {
      label: "Services", title1: "What I can build", title2: "for you",
      items: [
        { icon: "🖥️", title: "Full-Stack Web Apps",           desc: "End-to-end development — from a clean React or Angular frontend to a battle-tested Laravel or ASP.NET Core backend with a solid database architecture.", tags: ["React","Angular","Laravel","ASP.NET"] },
        { icon: "⚡",  title: "API Development & Integration", desc: "Building fast, secure RESTful APIs and integrating third-party services — payment gateways, CRMs, analytics, auth providers — into your product.",   tags: ["REST API","Auth","Payments","Webhooks"] },
        { icon: "🗄️", title: "Database Design",                desc: "Designing normalized, optimized schemas in MySQL or SQL Server. I'll make sure your data is structured to scale from day one.",                          tags: ["MySQL","SQL Server","Schema Design"] },
        { icon: "🎨", title: "Frontend Development",           desc: "Pixel-perfect, responsive UIs using React, Angular, or Vue 3. Fast load times, clean component architecture, and great user experience.",               tags: ["React","Vue 3","Angular","CSS"] },
        { icon: "🔧", title: "Bug Fixing & Optimization",      desc: "Inherit a messy codebase? I'll audit, fix, and refactor it so it's maintainable, faster, and ready for new features.",                                  tags: ["Debugging","Refactoring","Performance"] },
        { icon: "🚀", title: "MVP Development",                desc: "Need to validate your idea fast? I'll help you scope, build, and ship an MVP quickly without cutting corners on quality.",                               tags: ["Rapid Build","Planning","Delivery"] },
      ],
    },
    projects: {
      label: "Portfolio", title1: "Recent work", title2: "I'm proud of", viewScreenshots: "View Screenshots →",
      items: [
        { id:1, title:"Afyiah24",    subtitle:"Online Pharmacy Marketplace",   desc:"Multi-role e-commerce platform for pharmacies with product management, order handling, and location-based recommendations. Supports user, pharmacy, and admin roles.", tech:["React.js","Laravel","MySQL","REST API"],         images:Array.from({length:42},(_,i)=>`/images/afiyah-${i+1}.png`) },
        { id:2, title:"Steam.Kiddy", subtitle:"Educational Platform for Kids", desc:"STEAM methodology learning platform (Science, Technology, Engineering, Art, Math) designed for young learners with interactive content.",                              tech:["HTML","CSS","JavaScript","JSON"],               images:Array.from({length:15},(_,i)=>`/images/steam.kiddy-${i+1}.png`) },
        { id:3, title:"High View",   subtitle:"Adventure Gear E-Commerce",     desc:"Dynamic e-commerce site for adventure gear with product listings, user interactions, cart system, and responsive design throughout.",                                  tech:["HTML","CSS","JavaScript","PHP","MySQL"],        images:Array.from({length:11},(_,i)=>`/images/high-view-${i+1}.png`) },
        { id:4, title:"Next Page",   subtitle:"Modern Blog Platform",          desc:"Clean blog platform where users can read, write, share, and engage with content. Designed for minimal friction and great reading experience.",                          tech:["React","Laravel","MySQL"],                      images:Array.from({length:12},(_,i)=>`/images/nextpage-${i+1}.png`) },
      ],
    },
    contact: {
      label: "Contact", title1: "Let's build something", title2: "great together",
      intro: "Got a project in mind? Whether it's a full web app, an API integration, or you just want to explore what's possible — I'd love to hear from you.",
      fields: { name:"Your Name", email:"Email", budget:"Project Budget (optional)", message:"Tell me about your project", namePh:"Jane Smith", emailPh:"jane@company.com", budgetPh:"e.g. $500–$2000", messagePh:"What are you building? What problem does it solve?" },
      send:"Send Message →", sending:"Sending...", successTitle:"Message sent!", successDesc:"I'll get back to you within 24 hours.", sendAnother:"Send another →", errorMsg:"Something went wrong. Please try again.", invalidEmail:"Please enter a valid email address.", findMeOn:"Find me on",
      budgetPrefix: "Budget",
    },
    a11y: {
      toggleMenu: "Toggle menu", toggleTheme: "Toggle theme", switchLang: "Switch to Arabic",
      closeModal: "Close", slideAlt: "Screenshot", projectAlt: "Project preview",
    },
  },

  ar: {
    nav: {
      home: "الرئيسية", about: "عني", services: "خدماتي", projects: "مشاريعي", contact: "تواصل",
    },
    footer: { copyright: "عروب عجارمة · مطوّرة ويب متكاملة" },
    banner: {
      badge: "متاحة للعمل الحر",
      title1: "مطوّرة", title2: "ويب متكاملة",
      description: "أبني تطبيقات ويب قابلة للتوسع وجاهزة للإنتاج — من واجهات أمامية احترافية إلى واجهات خلفية متينة. خبرة سنتين في تسليم مشاريع حقيقية.",
      name: "عروب عجارمة", cta1: "تحميل السيرة الذاتية", cta2: "لنتحدث ←",
    },
    about: {
      label: "عني", title1: "المطوّرة خلف", title2: "الكود",
      bio: "مطوّرة ويب متكاملة بخبرة سنتين في بناء تطبيقات الويب من الألف إلى الياء. أهتم بكتابة كود نظيف وقابل للصيانة وتسليم منتجات تعمل فعلاً — في الوقت المحدد دائماً. أتعامل مع كل مشروع",
      bioStrong: "كما لو كان مشروعي الخاص.",
      stats: [
        { num: "+2",   label: "سنوات خبرة" },  { num: "+10",  label: "مشروع مُسلَّم" },
        { num: "4",    label: "أُطر عمل أساسية" }, { num: "100%", label: "تركيز على العميل" },
      ],
      skills: [
        { cat: "الواجهة الأمامية", items: ["React.js","Angular","Vue 2 & 3","JavaScript (ES6+)","HTML5 / CSS3"] },
        { cat: "الواجهة الخلفية",  items: ["Laravel (PHP)","ASP.NET Core (C#)","REST APIs","الأمان والمصادقة"] },
        { cat: "قواعد البيانات",   items: ["MySQL","SQL Server","phpMyAdmin","تصميم المخططات"] },
        { cat: "أدوات",            items: ["Git & GitHub","APIs خارجية","تكامل CRM","بوابات الدفع"] },
      ],
    },
    services: {
      label: "خدماتي", title1: "ما يمكنني", title2: "بناؤه لك",
      items: [
        { icon: "🖥️", title: "تطبيقات ويب متكاملة",      desc: "تطوير شامل من واجهة React أو Angular نظيفة إلى خلفية Laravel أو ASP.NET Core متينة مع بنية قاعدة بيانات صلبة.",               tags: ["React","Angular","Laravel","ASP.NET"] },
        { icon: "⚡",  title: "تطوير وتكامل الـ API",      desc: "بناء APIs آمنة وسريعة وتكامل خدمات خارجية — بوابات دفع، CRMs، مزودي مصادقة — داخل منتجك.",                                  tags: ["REST API","مصادقة","مدفوعات","Webhooks"] },
        { icon: "🗄️", title: "تصميم قواعد البيانات",      desc: "تصميم مخططات منظمة ومحسّنة في MySQL أو SQL Server. أضمن لك بنية بيانات تتحمل التوسع منذ اليوم الأول.",                        tags: ["MySQL","SQL Server","تصميم مخطط"] },
        { icon: "🎨", title: "تطوير الواجهة الأمامية",    desc: "واجهات متجاوبة ودقيقة باستخدام React أو Angular أو Vue 3. أوقات تحميل سريعة وبنية مكونات نظيفة وتجربة مستخدم ممتازة.",        tags: ["React","Vue 3","Angular","CSS"] },
        { icon: "🔧", title: "إصلاح الأخطاء والتحسين",    desc: "لديك كود فوضوي؟ سأراجعه وأصلحه وأُعيد هيكلته ليصبح قابلاً للصيانة وأسرع وجاهزاً للميزات الجديدة.",                     tags: ["تصحيح","إعادة هيكلة","أداء"] },
        { icon: "🚀", title: "تطوير MVP",                  desc: "تريد التحقق من فكرتك بسرعة؟ سأساعدك في تحديد النطاق والبناء والإطلاق بسرعة دون التنازل عن الجودة.",                          tags: ["بناء سريع","تخطيط","تسليم"] },
      ],
    },
    projects: {
      label: "الأعمال", title1: "أعمال حديثة", title2: "أفخر بها", viewScreenshots: "عرض لقطات الشاشة ←",
      items: [
        { id:1, title:"عافية24",     subtitle:"سوق صيدليات إلكتروني",    desc:"منصة تجارة إلكترونية متعددة الأدوار للصيدليات مع إدارة المنتجات ومعالجة الطلبات والتوصيات المبنية على الموقع.",            tech:["React.js","Laravel","MySQL","REST API"],         images:Array.from({length:42},(_,i)=>`/images/afiyah-${i+1}.png`) },
        { id:2, title:"Steam.Kiddy", subtitle:"منصة تعليمية للأطفال",    desc:"منصة تعليمية مبنية على منهج STEAM مصممة للمتعلمين الصغار بمحتوى تفاعلي.",                                                   tech:["HTML","CSS","JavaScript","JSON"],               images:Array.from({length:15},(_,i)=>`/images/steam.kiddy-${i+1}.png`) },
        { id:3, title:"High View",   subtitle:"متجر معدات المغامرات",    desc:"موقع تجارة إلكترونية ديناميكي لمعدات المغامرات مع قوائم المنتجات وسلة التسوق وتصميم متجاوب.",                              tech:["HTML","CSS","JavaScript","PHP","MySQL"],        images:Array.from({length:11},(_,i)=>`/images/high-view-${i+1}.png`) },
        { id:4, title:"Next Page",   subtitle:"منصة مدوّنة حديثة",       desc:"منصة مدوّنة نظيفة للقراءة والكتابة والمشاركة والتفاعل مع المحتوى. مصممة لتجربة قراءة سلسة.",                               tech:["React","Laravel","MySQL"],                      images:Array.from({length:12},(_,i)=>`/images/nextpage-${i+1}.png`) },
      ],
    },
    contact: {
      label: "تواصل معي", title1: "لنبني شيئاً", title2: "رائعاً معاً",
      intro: "لديك مشروع في ذهنك؟ سواء كان تطبيق ويب متكامل أو تكامل API أو مجرد استكشاف ما هو ممكن — يسعدني أن أسمع منك.",
      fields: { name:"اسمك", email:"البريد الإلكتروني", budget:"ميزانية المشروع (اختياري)", message:"أخبرني عن مشروعك", namePh:"Jone Smith", emailPh:"example@company.com", budgetPh:"مثال: 500$–2000$", messagePh:"ما الذي تبنيه؟ ما المشكلة التي يحلها؟" },
      send:"إرسال الرسالة ←", sending:"جارٍ الإرسال...", successTitle:"تم إرسال رسالتك!", successDesc:"سأرد عليك خلال 24 ساعة.", sendAnother:"إرسال رسالة أخرى ←", errorMsg:"حدث خطأ ما. يرجى المحاولة مرة أخرى.", invalidEmail:"يرجى إدخال بريد إلكتروني صحيح.", findMeOn:"تجدني على",
      budgetPrefix: "الميزانية",
    },
    a11y: {
      toggleMenu: "فتح القائمة", toggleTheme: "تبديل المظهر", switchLang: "Switch to English",
      closeModal: "إغلاق", slideAlt: "لقطة شاشة", projectAlt: "معاينة المشروع",
    },
  },
};

export default translations;