const translations = {
  en: {
    nav: {
      home: "Home", about: "About", services: "Services", projects: "Projects", contact: "Contact",
    },
    footer: { copyright: "Oroub Ajarmeh. Full-Stack Developer & AI Engineer." },
    banner: {
      status: "Amman, Jordan.",
      title1: "I build systems.", title2: "Then I prove they work.",
      description: "I'm a full-stack engineer who spent the last year grading AI-generated code and outputs for correctness and faithfulness. I build my own RAG and LLM systems the same way: tested against real metrics, not taken on faith. Based in Amman, Jordan. Bilingual in Arabic and English.",
      tags: ["React", "FastAPI", "Python", "RAG & LLM evaluation", "Docker", "PostgreSQL"],
      cta1: "Download CV", cta2: "Get in touch",
    },
    about: {
      label: "About", title1: "How I actually", title2: "work",
      bio: "I started as a full-stack developer and spent the last year evaluating AI-generated code and model outputs for correctness, reasoning quality, and faithfulness to source material. I build the same discipline into my own systems:",
      bioStrong: "a pipeline isn't finished when it runs, it's finished when its answers are measured.",
      stats: [
        { num: "1.5+", label: "Years of experience" },
        { num: "1.00 / 1.00", label: "Faithfulness, context recall (RAG eval)" },
        { num: "7", label: "Shipped projects on record" },
        { num: "AR / EN", label: "Working languages" },
      ],
      skills: [
        { cat: "AI, LLM & evaluation", items: ["Python", "RAG pipelines", "LLM-as-judge evaluation", "Ragas", "sentence-transformers", "Prompt evaluation"] },
        { cat: "Backend", items: ["FastAPI", "Laravel (PHP)", "ASP.NET Core (C#)", "REST APIs", "Auth & security"] },
        { cat: "Frontend", items: ["React.js", "Angular", "Vue 2 & 3", "JavaScript (ES6+)", "HTML5 / CSS3"] },
        { cat: "Data & infra", items: ["PostgreSQL", "MySQL", "SQL Server", "Docker", "Schema design"] },
        { cat: "Tools", items: ["Git & GitHub", "Third-party APIs", "CI basics"] },
      ],
    },
    services: {
      label: "Services", title1: "What", title2: "I actually do",
      items: [
        { title: "AI output evaluation", desc: "Grading model outputs for correctness, reasoning quality, and faithfulness to source material, with a verdict and a citeable piece of evidence behind every claim.", tags: ["LLM evaluation", "Faithfulness checks", "Readability review"] },
        { title: "RAG & LLM systems", desc: "Building retrieval-augmented pipelines and LLM-as-judge evaluators, then measuring them against real metrics instead of taking \"it works\" on faith.", tags: ["RAG", "Ragas", "Prompt design"] },
        { title: "Backend & APIs", desc: "FastAPI and Laravel services, REST API design, authentication, and database schemas built to scale from day one.", tags: ["FastAPI", "Laravel", "REST API"] },
        { title: "Frontend development", desc: "Responsive, accessible interfaces in React, Angular, or Vue, with clean component structure that's simple to maintain.", tags: ["React", "Vue 3", "Angular"] },
        { title: "Database design", desc: "Normalized, optimized schemas in PostgreSQL, MySQL, or SQL Server, structured to handle real load.", tags: ["PostgreSQL", "MySQL", "SQL Server"] },
        { title: "Debugging & refactoring", desc: "Inheriting a difficult codebase, finding out why it's difficult, and making it less so without breaking what already works.", tags: ["Debugging", "Refactoring"] },
      ],
    },
    projects: {
      label: "Portfolio", title1: "Selected", title2: "work", viewScreenshots: "View screenshots",
      items: [
        {
          id: 1, title: "RAG Evaluation Pipeline", subtitle: "Jordan health-policy document QA",
          desc: "A retrieval-augmented QA system over Jordan's health-policy documents, benchmarked end to end with Ragas. The benchmark caught a real retrieval bug: degenerate, title-only chunks that no single metric flagged on its own.",
          tech: ["Python", "Ragas", "sentence-transformers", "Google Gemini API"],
          evidence: [
            { k: "Faithfulness", v: "1.00" },
            { k: "Context precision", v: "1.00" },
            { k: "Context recall", v: "1.00" },
            { k: "Answer relevancy", v: "0.76" },
          ],
          note: "Limitations I'm working on next: the 15-question benchmark is still small, and unanswerable-question handling and an indirect-prompt-injection test aren't in yet.",
          ctaLabel: "View evaluation results",
        },
        {
          id: 2, title: "LLM-as-Judge Evaluation System", subtitle: "Benchmarked against my own review method",
          desc: "An LLM judge built to follow the same commit and PR review methodology I use at work day to day: a verdict for every claim, backed by evidence a reviewer can check line by line against the diff.",
          tech: ["Python", "LLM-as-judge", "Prompt engineering"],
          evidence: [
            { k: "Grounded in", v: "Diff-checkable evidence" },
            { k: "Status", v: "In development" },
          ],
          note: "Built to test whether an automated judge can match a human reviewer's verdicts when it has to show its work, not just output a score.",
          ctaLabel: "View methodology",
        },
        { id: 3, title: "Afyiah24", subtitle: "Online Pharmacy Marketplace", desc: "Multi-role e-commerce platform for pharmacies with product management, order handling, and location-based recommendations. Supports user, pharmacy, and admin roles.", tech: ["React.js", "Laravel", "MySQL", "REST API"], images: Array.from({ length: 42 }, (_, i) => `/images/afiyah-${i + 1}.png`) },
        { id: 4, title: "Next Page", subtitle: "Modern Blog Platform", desc: "Clean blog platform where users can read, write, share, and engage with content. Designed for minimal friction and a good reading experience.", tech: ["React", "Laravel", "MySQL"], images: Array.from({ length: 12 }, (_, i) => `/images/nextpage-${i + 1}.png`) },
        { id: 5, title: "Steam.Kiddy", subtitle: "Educational Platform for Kids", desc: "STEAM methodology learning platform (Science, Technology, Engineering, Art, Math) designed for young learners with interactive content.", tech: ["HTML", "CSS", "JavaScript", "JSON"], images: Array.from({ length: 15 }, (_, i) => `/images/steam.kiddy-${i + 1}.png`) },
        { id: 6, title: "High View", subtitle: "Adventure Gear E-Commerce", desc: "Dynamic e-commerce site for adventure gear with product listings, user interactions, a cart system, and responsive design throughout.", tech: ["HTML", "CSS", "JavaScript", "PHP", "MySQL"], images: Array.from({ length: 11 }, (_, i) => `/images/high-view-${i + 1}.png`) },
      ],
    },
    contact: {
      label: "Contact", title1: "Get in", title2: "touch",
      intro: "I'm currently looking for full-time roles in AI evaluation, backend engineering, or full-stack development. If that matches what you're hiring for, I'd like to hear from you.",
    },
    a11y: {
      toggleMenu: "Toggle menu", toggleTheme: "Toggle theme", switchLang: "Switch to Arabic",
      closeModal: "Close", slideAlt: "Screenshot", projectAlt: "project preview",
    },
  },

  ar: {
    nav: {
      home: "الرئيسية", about: "عني", services: "خدماتي", projects: "مشاريعي", contact: "تواصل",
    },
    footer: { copyright: "عروب عجارمة. مطوّرة ويب متكاملة ومهندسة ذكاء اصطناعي." },
    banner: {
      status: "عمّان، الأردن.",
      title1: "أبني أنظمة.", title2: "ثم أثبت أنها تعمل.",
      description: "أنا مطوّرة ويب متكاملة انتقلت خلال العام الماضي إلى تقييم الأكواد والمخرجات المولّدة بالذكاء الاصطناعي من حيث الصحة والمصداقية. أبني أنظمتي الخاصة من RAG ونماذج اللغة بالمنطق نفسه: تُختبر بمقاييس حقيقية، لا تُؤخذ على الثقة. أقيم في عمّان، الأردن، وأتحدث العربية والإنجليزية بطلاقة.",
      tags: ["React", "FastAPI", "Python", "تقييم RAG ونماذج اللغة", "Docker", "PostgreSQL"],
      cta1: "تحميل السيرة الذاتية", cta2: "تواصل معي",
    },
    about: {
      label: "عني", title1: "كيف أعمل", title2: "فعلاً",
      bio: "بدأت كمطوّرة ويب متكاملة، وأمضيت العام الماضي في تقييم الأكواد ومخرجات النماذج المولّدة بالذكاء الاصطناعي من حيث الصحة وجودة الاستدلال والمصداقية مقارنة بالمصدر. أطبّق الانضباط نفسه على أنظمتي الخاصة:",
      bioStrong: "النظام لا يُعتبر جاهزاً عندما يعمل، بل عندما تُقاس إجاباته.",
      stats: [
        { num: "+1.5", label: "سنوات خبرة" },
        { num: "1.00 / 1.00", label: "المصداقية واسترجاع السياق (تقييم RAG)" },
        { num: "7", label: "مشاريع موثّقة" },
        { num: "عربي / إنجليزي", label: "لغات العمل" },
      ],
      skills: [
        { cat: "الذكاء الاصطناعي والتقييم", items: ["Python", "أنظمة RAG", "تقييم LLM-as-judge", "Ragas", "sentence-transformers", "تقييم الأوامر النصية"] },
        { cat: "الواجهة الخلفية", items: ["FastAPI", "Laravel (PHP)", "ASP.NET Core (C#)", "REST APIs", "الأمان والمصادقة"] },
        { cat: "الواجهة الأمامية", items: ["React.js", "Angular", "Vue 2 & 3", "JavaScript (ES6+)", "HTML5 / CSS3"] },
        { cat: "البيانات والبنية التحتية", items: ["PostgreSQL", "MySQL", "SQL Server", "Docker", "تصميم المخططات"] },
        { cat: "أدوات", items: ["Git & GitHub", "APIs خارجية", "أساسيات CI"] },
      ],
    },
    services: {
      label: "خدماتي", title1: "ما", title2: "أقوم به فعلاً",
      items: [
        { title: "تقييم مخرجات الذكاء الاصطناعي", desc: "تقييم مخرجات النماذج من حيث الصحة وجودة الاستدلال والمصداقية مقارنة بالمصدر، مع حكم واضح ودليل قابل للتحقق وراء كل ادعاء.", tags: ["تقييم LLM", "فحص المصداقية", "مراجعة الوضوح"] },
        { title: "أنظمة RAG ونماذج اللغة", desc: "بناء أنظمة استرجاع معزّز بالتوليد (RAG) ومقيّمي LLM-as-judge، ثم قياسها بمقاييس حقيقية بدلاً من افتراض أنها تعمل.", tags: ["RAG", "Ragas", "تصميم الأوامر"] },
        { title: "الواجهة الخلفية وواجهات API", desc: "خدمات FastAPI وLaravel، وتصميم REST API، والمصادقة، وقواعد بيانات مبنية لتتحمّل التوسع منذ البداية.", tags: ["FastAPI", "Laravel", "REST API"] },
        { title: "تطوير الواجهة الأمامية", desc: "واجهات متجاوبة وسهلة الوصول باستخدام React أو Angular أو Vue، ببنية مكوّنات نظيفة وسهلة الصيانة.", tags: ["React", "Vue 3", "Angular"] },
        { title: "تصميم قواعد البيانات", desc: "مخططات منظمة ومحسّنة في PostgreSQL أو MySQL أو SQL Server، مبنية لتحمّل أحمال حقيقية.", tags: ["PostgreSQL", "MySQL", "SQL Server"] },
        { title: "إصلاح الأخطاء وإعادة الهيكلة", desc: "التعامل مع كود معقّد موروث، وفهم سبب تعقيده، وتبسيطه دون كسر ما يعمل بالفعل.", tags: ["تصحيح", "إعادة هيكلة"] },
      ],
    },
    projects: {
      label: "الأعمال", title1: "أعمال", title2: "مختارة", viewScreenshots: "عرض لقطات الشاشة",
      items: [
        {
          id: 1, title: "نظام تقييم RAG", subtitle: "أسئلة وأجوبة حول وثائق السياسة الصحية الأردنية",
          desc: "نظام أسئلة وأجوبة بتقنية RAG على وثائق السياسة الصحية في الأردن، تم قياسه بالكامل باستخدام Ragas. كشف القياس عن خلل حقيقي في الاسترجاع: مقاطع تحتوي على العنوان فقط، لم يرصدها أي مقياس بمفرده.",
          tech: ["Python", "Ragas", "sentence-transformers", "Google Gemini API"],
          evidence: [
            { k: "المصداقية", v: "1.00" },
            { k: "دقة السياق", v: "1.00" },
            { k: "استرجاع السياق", v: "1.00" },
            { k: "صلة الإجابة", v: "0.76" },
          ],
          note: "القيود التي أعمل عليها لاحقاً: مجموعة الاختبار لا تزال صغيرة (15 سؤالاً)، ولم أُضِف بعد معالجة الأسئلة غير القابلة للإجابة ولا اختبار حقن الأوامر غير المباشر.",
          ctaLabel: "عرض نتائج التقييم",
        },
        {
          id: 2, title: "نظام تقييم LLM-as-Judge", subtitle: "مُقاس على منهجيتي الخاصة في المراجعة",
          desc: "مقيّم LLM مبني ليتّبع منهجية مراجعة الالتزامات وطلبات السحب نفسها التي أستخدمها في عملي يومياً: حكم واضح لكل ادعاء، مدعوم بدليل يمكن لأي مراجع التحقق منه سطراً بسطر مقابل الفرق (diff).",
          tech: ["Python", "LLM-as-judge", "هندسة الأوامر"],
          evidence: [
            { k: "مبني على", v: "دليل قابل للتحقق من الفرق" },
            { k: "الحالة", v: "قيد التطوير" },
          ],
          note: "بُني لاختبار ما إذا كان بإمكان مقيّم آلي مطابقة أحكام مراجع بشري عندما يُطلب منه إظهار تحليله، لا مجرد إخراج درجة.",
          ctaLabel: "عرض المنهجية",
        },
        { id: 3, title: "عافية24", subtitle: "سوق صيدليات إلكتروني", desc: "منصة تجارة إلكترونية متعددة الأدوار للصيدليات مع إدارة المنتجات ومعالجة الطلبات والتوصيات المبنية على الموقع.", tech: ["React.js", "Laravel", "MySQL", "REST API"], images: Array.from({ length: 42 }, (_, i) => `/images/afiyah-${i + 1}.png`) },
        { id: 4, title: "Next Page", subtitle: "منصة مدوّنة حديثة", desc: "منصة مدوّنة نظيفة للقراءة والكتابة والمشاركة والتفاعل مع المحتوى. مصممة لتجربة قراءة سلسة.", tech: ["React", "Laravel", "MySQL"], images: Array.from({ length: 12 }, (_, i) => `/images/nextpage-${i + 1}.png`) },
        { id: 5, title: "Steam.Kiddy", subtitle: "منصة تعليمية للأطفال", desc: "منصة تعليمية مبنية على منهج STEAM مصممة للمتعلمين الصغار بمحتوى تفاعلي.", tech: ["HTML", "CSS", "JavaScript", "JSON"], images: Array.from({ length: 15 }, (_, i) => `/images/steam.kiddy-${i + 1}.png`) },
        { id: 6, title: "High View", subtitle: "متجر معدات المغامرات", desc: "موقع تجارة إلكترونية ديناميكي لمعدات المغامرات مع قوائم المنتجات وسلة التسوق وتصميم متجاوب.", tech: ["HTML", "CSS", "JavaScript", "PHP", "MySQL"], images: Array.from({ length: 11 }, (_, i) => `/images/high-view-${i + 1}.png`) },
      ],
    },
    contact: {
      label: "تواصل معي", title1: "تواصل", title2: "معي",
      intro: "أبحث حالياً عن وظيفة بدوام كامل في تقييم الذكاء الاصطناعي، أو هندسة الواجهة الخلفية، أو التطوير المتكامل. إن كان هذا يناسب ما تبحثون عنه، يسعدني أن أسمع منكم.",
    },
    a11y: {
      toggleMenu: "فتح القائمة", toggleTheme: "تبديل المظهر", switchLang: "Switch to English",
      closeModal: "إغلاق", slideAlt: "لقطة شاشة", projectAlt: "معاينة المشروع",
    },
  },
};

export default translations;
