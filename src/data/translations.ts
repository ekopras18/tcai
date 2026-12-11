export type Language = "en" | "th";

export interface TranslationDictionary {
  nav: {
    home: string;
    about: string;
    services: string;
    industries: string;
    careers: string;
    contact: string;
    discussProject: string;
    taglineSubtitle: string;
  };
  hero: {
    companyBadge: string;
    title: string;
    description: string;
    exploreServicesBtn: string;
    discussProjectBtn: string;
    trustPoint1: string;
    trustPoint2: string;
    trustPoint3: string;
    pillarsHeader: string;
    pillarsCount: string;
    clickToViewSpecs: string;
    productionReadyBadge: string;
    services: {
      id: string;
      name: string;
      category: string;
      summary: string;
      badgeText: string;
    }[];
  };
  servicesOverview: {
    kicker: string;
    title: string;
    description: string;
    viewAllBtn: string;
    scopeDetailsBtn: string;
    services: {
      id: string;
      title: string;
      category: string;
      description: string;
      domainSnippet: string;
      metricBadge: string;
      specs: string[];
    }[];
  };
  companyIntro: {
    kicker: string;
    title: string;
    description: string;
    pillars: {
      title: string;
      description: string;
    }[];
  };
  whyChoose: {
    kicker: string;
    title: string;
    description: string;
    items: {
      title: string;
      description: string;
    }[];
  };
  testimonials: {
    kicker: string;
    title: string;
    description: string;
    selectFocus: string;
    verifiedOutcome: string;
    technicalMetricAudit: string;
    partnerChallenge: string;
    tcaiDelivery: string;
    exploreSpecs: string;
    auditParameters: string;
    complianceNote: string;
    caseCountText: string;
    ctaQuestion: string;
    ctaAction: string;
  };
  workflow: {
    kicker: string;
    title: string;
    description: string;
    steps: {
      number: string;
      name: string;
      tagline: string;
      description: string;
      deliverables: string[];
    }[];
  };
  industries: {
    kicker: string;
    title: string;
    description: string;
    viewCaseStudies: string;
  };
  cta: {
    kicker: string;
    title: string;
    description: string;
    buttonContact: string;
    buttonServices: string;
    trustNote: string;
  };
  footer: {
    legalDescription: string;
    qualityStatement: string;
    companyHeading: string;
    servicesHeading: string;
    inquiriesHeading: string;
    inquiriesDescription: string;
    draftInquiryBtn: string;
    copyrightText: string;
    aboutOrg: string;
    collaboratorNetwork: string;
    contactDesk: string;
  };
  pages: {
    services: {
      breadcrumbs: string;
      kicker: string;
      title: string;
      subtitle: string;
      allFilter: string;
      servicePrefix: string;
      inquiryTitle: string;
      inquiryPrompt: string;
      discussServiceBtn: string;
      technicalSpecsTitle: string;
      scopeTitle: string;
      useCasesTitle: string;
      benefitsTitle: string;
      applicableContext: string;
    };
    about: {
      breadcrumbs: string;
      title: string;
      subtitle: string;
      missionTitle: string;
      visionTitle: string;
      coreValuesTitle: string;
    };
    contact: {
      breadcrumbs: string;
      title: string;
      subtitle: string;
      formName: string;
      formEmail: string;
      formOrg: string;
      formService: string;
      formMessage: string;
      formSubmit: string;
      formSuccess: string;
    };
    careers: {
      breadcrumbs: string;
      title: string;
      subtitle: string;
      openRolesTitle: string;
      applyBtn: string;
    };
    industriesPage: {
      breadcrumbs: string;
      title: string;
      subtitle: string;
    };
  };
}

export const TRANSLATIONS: Record<Language, TranslationDictionary> = {
  en: {
    nav: {
      home: "Home",
      about: "About Us",
      services: "Services",
      industries: "Industries",
      careers: "Careers",
      contact: "Contact",
      discussProject: "Discuss a Project",
      taglineSubtitle: "Information Technology"
    },
    hero: {
      companyBadge: "PROFESSIONAL DIGITAL SERVICES",
      title: "Connecting Languages, Voices, Data & Visual Experiences.",
      description:
        "Comprehensive solutions for global communication and digital content. From multilingual translation and speech recognition to voice production, data collection, and professional video services.",
      exploreServicesBtn: "Explore Our Services",
      discussProjectBtn: "Get in Touch",
      trustPoint1: "Global Reach & Native Linguists",
      trustPoint2: "Studio & Broadcast Standards",
      trustPoint3: "Enterprise Confidentiality & QA",
      pillarsHeader: "Core Digital Services",
      pillarsCount: "5 Disciplines",
      clickToViewSpecs: "Explore service details and technical capabilities",
      productionReadyBadge: "Enterprise Ready",
      services: [
        {
          id: "translate",
          name: "Translate",
          category: "Language & Localization",
          summary: "Language translation and localization.",
          badgeText: "01"
        },
        {
          id: "asr",
          name: "ASR",
          category: "Speech Recognition",
          summary: "Speech-to-text solutions.",
          badgeText: "02"
        },
        {
          id: "tts",
          name: "TTS",
          category: "Voice Production",
          summary: "Natural text-to-speech production.",
          badgeText: "03"
        },
        {
          id: "data-collection",
          name: "Data Collection",
          category: "Data Solutions",
          summary: "Reliable data gathering and annotation.",
          badgeText: "04"
        },
        {
          id: "video-service",
          name: "Video Service",
          category: "Media Production",
          summary: "Professional video production and processing.",
          badgeText: "05"
        }
      ]
    },
    servicesOverview: {
      kicker: "Our Core Specializations",
      title: "Translate, ASR, TTS, Data Collection & Video Service",
      description:
        "Focused technological capabilities uniting qualified human discernment with scalable data and media engineering.",
      viewAllBtn: "View All Service Scopes",
      scopeDetailsBtn: "Scope details",
      services: [
        {
          id: "translate",
          title: "Translate",
          category: "Language & Localization",
          description:
            "Professional human translation and localization services supporting multilingual enterprise communication, technical manuals, and software interfaces.",
          domainSnippet: "EN ⇄ JA / ID / DE / ES",
          metricBadge: "99.2% Terminology Precision",
          specs: ["Native TEP Review", "Custom TM & Glossaries", "UI & Manuals"]
        },
        {
          id: "asr",
          title: "ASR (Speech Recognition)",
          category: "Speech Technology",
          description:
            "Automatic speech recognition acoustic data preparation, verbatim transcription, time-aligned phonetic validation, and acoustic model tuning.",
          domainSnippet: "±10ms Phoneme Boundaries",
          metricBadge: "WER < 4.2% Benchmark",
          specs: ["48kHz Studio & Field Audio", "Multi-Speaker Diarization", "SNR Tagging"]
        },
        {
          id: "tts",
          title: "TTS (Text-to-Speech)",
          category: "Speech Technology",
          description:
            "Synthetic voice evaluation, Mean Opinion Score (MOS) benchmark testing, prosody calibration, and pronunciation lexicons for neural voice models.",
          domainSnippet: "Neural Prosody & Pitch Contour",
          metricBadge: "4.82 / 5.00 MOS Score",
          specs: ["Native Listening Panels", "G2P Dictionary Auditing", "Vocal Warmth Scoring"]
        },
        {
          id: "data-collection",
          title: "Data Collection",
          category: "AI Data Solutions",
          description:
            "Structured speech, text, audio, and multimodal data collection and annotation pipelines designed to train and benchmark production AI models.",
          domainSnippet: "Multi-Turn Dialogue & NER",
          metricBadge: "99.1% Inter-Annotator Agreement",
          specs: ["Multi-Speaker Speech Corpus", "Strict PII Scrubbing", "Schema Tagging"]
        },
        {
          id: "video-service",
          title: "Video Service",
          category: "Media Production",
          description:
            "Comprehensive video editing, product demo walkthroughs, motion graphics, promotional cutdowns, and synchronized multilingual subtitling.",
          domainSnippet: "SMPTE 4K 60fps Masters",
          metricBadge: "Subtitle Drift ±15ms",
          specs: ["NLE Precision Post-Cuts", "Motion Graphics & UI Callouts", "SRT/VTT Burn-ins"]
        }
      ]
    },
    companyIntro: {
      kicker: "About TCAI",
      title: "Connecting Human Expertise with Technology",
      description:
        "TCAI unites specialized capabilities across Translate, ASR, TTS, Data Collection, and Video Service, combining native human discernment with structured operational workflows.",
      pillars: [
        {
          title: "Human Expertise",
          description:
            "Subject-matter linguists, acoustic speech engineers, and data collection specialists who bring contextual nuance that automated systems alone cannot produce."
        },
        {
          title: "Quality-Driven Delivery",
          description:
            "Structured validation protocols, inter-annotator agreement metrics, and rigorous QA rubrics tailored to enterprise and AI research benchmarks."
        },
        {
          title: "Scalable Project Support",
          description:
            "Flexible operational infrastructure designed to scale across diverse language pairs, acoustic recording volumes, and multi-format media production schedules."
        }
      ]
    },
    whyChoose: {
      kicker: "Why Choose TCAI",
      title: "Engineering Rigor Built on Direct Domain Fluency",
      description:
        "We serve tier-one AI labs, technology corporations, and global enterprises requiring dependable ground-truth datasets, high-fidelity audio, and precise localization.",
      items: [
        {
          title: "Flexible Project Support",
          description:
            "We adapt our operational cadence and resource allocation directly to your sprint cycles, dataset updates, or publication timelines."
        },
        {
          title: "Structured Quality Assurance",
          description:
            "Every batch passes multi-tier peer reviews, consistency checks, and guideline conformance tests before client delivery."
        },
        {
          title: "Cross-Disciplinary Expertise",
          description:
            "Our team brings together professional translators, ASR acoustic specialists, TTS evaluators, data collection leads, and video editors under unified project management."
        },
        {
          title: "Business-Focused Delivery",
          description:
            "We focus on deliverables that integrate cleanly into your existing tech stack, ML pipelines, or marketing distribution channels."
        }
      ]
    },
    testimonials: {
      kicker: "Enterprise Testimonials & Case Results",
      title: "Validated Impact Across Speech, Language & AI Corpora",
      description:
        "Real engineering and localization outcomes achieved with partners in conversational AI, machine learning datasets, and cross-border multimedia.",
      selectFocus: "Select Focus:",
      verifiedOutcome: "Verified Outcome",
      technicalMetricAudit: "Technical Metric Audit",
      partnerChallenge: "Partner Challenge",
      tcaiDelivery: "TCAI Delivery",
      exploreSpecs: "Explore Specs",
      auditParameters: "Audit Parameters & Precision Data",
      complianceNote: "ISO 17100 & Enterprise NDA Protected",
      caseCountText: "Case",
      ctaQuestion: "Need similar benchmarks for your project?",
      ctaAction: "Discuss Your Pipeline"
    },
    workflow: {
      kicker: "Our Operational Methodology",
      title: "Systematic 4-Stage Delivery Pipeline",
      description:
        "Every project follows a defined engineering and linguistic progression to guarantee delivery speed, data security, and verifiable precision.",
      steps: [
        {
          number: "01",
          name: "Discover",
          tagline: "Understanding project goals",
          description:
            "We analyze your specifications, taxonomy, target language nuances, and output formatting requirements through in-depth intake sessions.",
          deliverables: ["Scope Definition Document", "Quality Benchmark Agreement", "Sample Pilot Criteria"]
        },
        {
          number: "02",
          name: "Plan",
          tagline: "Structuring scope & deliverables",
          description:
            "We assign qualified domain specialists, configure annotation guidelines or translation glossaries, and define delivery milestones.",
          deliverables: ["Project Schedule", "Guideline Rubric & Style Guide", "Resource Allocation Plan"]
        },
        {
          number: "03",
          name: "Execute",
          tagline: "Running operations rigorously",
          description:
            "Work proceeds strictly according to agreed specifications with active monitoring, interim checkpoint reviews, and prompt clarification loops.",
          deliverables: ["Interim Batch Exports", "Progress Status Summaries", "Active Query Tracking"]
        },
        {
          number: "04",
          name: "Review & Deliver",
          tagline: "Validating quality & handing off",
          description:
            "Our QA reviewers conduct comprehensive acceptance tests against quality rubrics before final packaged data or media handoff.",
          deliverables: ["Verified Asset Package", "Quality Assurance Report", "Post-Delivery Debrief"]
        }
      ]
    },
    industries: {
      kicker: "Sectors We Support",
      title: "Specialized Domain Adaptation Across Industries",
      description:
        "Delivering tailored linguistic accuracy, audio calibration, and dataset pipelines for specialized enterprise ecosystems.",
      viewCaseStudies: "View Industry Solutions"
    },
    cta: {
      kicker: "Initiate Your Project",
      title: "Ready to Accelerate Your Language, Speech or AI Dataset Pipeline?",
      description:
        "Connect with our specialist teams to discuss pilot requirements, evaluate volume feasibility, or receive formal scope specifications.",
      buttonContact: "Draft Project Inquiry",
      buttonServices: "Explore Service Specs",
      trustNote: "ISO 17100 aligned workflows · Strict mutual NDA · Dedicated project engineering"
    },
    footer: {
      legalDescription:
        "PT Teknologi Cipta Akustik Indonesia provides enterprise solutions across Translate, ASR, TTS, Data Collection, and Video Service.",
      qualityStatement: "Structured quality controls & strict project confidentiality.",
      companyHeading: "Company",
      servicesHeading: "Core Services",
      inquiriesHeading: "Project Inquiries",
      inquiriesDescription:
        "Have specifications, language requirements, or dataset volumes to review? Connect with our project desk.",
      draftInquiryBtn: "Draft project inquiry",
      copyrightText: "PT Teknologi Cipta Akustik Indonesia. All rights reserved.",
      aboutOrg: "About Organization",
      collaboratorNetwork: "Collaborator Network",
      contactDesk: "Contact Desk"
    },
    pages: {
      services: {
        breadcrumbs: "Services",
        kicker: "Core Capabilities & Scope of Work",
        title: "Translate, ASR, TTS, Data Collection & Video Service",
        subtitle:
          "Discover our structured delivery scopes across professional translation, speech recognition tuning (ASR), neural voice quality assessment (TTS), high-hygiene data collection, and broadcast-grade video service.",
        allFilter: "All Services",
        servicePrefix: "Service",
        inquiryTitle: "Project Inquiry",
        inquiryPrompt: "Ready to evaluate scopes, timelines, or pilot criteria for",
        discussServiceBtn: "Discuss",
        technicalSpecsTitle: "TECHNICAL SPECIFICATIONS",
        scopeTitle: "Scope of Work & Technical Deliverables",
        useCasesTitle: "Illustrative Use Cases",
        benefitsTitle: "Value & Advantages to Clients",
        applicableContext: "Applicable Context"
      },
      about: {
        breadcrumbs: "About Us",
        title: "About PT Teknologi Cipta Akustik Indonesia",
        subtitle:
          "Bridging verified human discernment and engineering precision across Translate, ASR, TTS, Data Collection, and Video Service.",
        missionTitle: "Our Corporate Mission",
        visionTitle: "Our Strategic Vision",
        coreValuesTitle: "Guiding Principles & Core Values"
      },
      contact: {
        breadcrumbs: "Contact",
        title: "Initiate a Project Discussion",
        subtitle:
          "Share your specifications, language requirements, or timeline objectives. Our solutions desk will review and respond promptly.",
        formName: "Full Name",
        formEmail: "Work Email",
        formOrg: "Organization / Company",
        formService: "Primary Service Area of Interest",
        formMessage: "Project Scope & Specifications",
        formSubmit: "Submit Project Inquiry",
        formSuccess: "Thank you for reaching out. A project manager will review your submission and respond within 1 business day."
      },
      careers: {
        breadcrumbs: "Careers",
        title: "Collaborator & Specialist Network",
        subtitle:
          "Join our distributed network of translators, acoustic engineers, annotators, voice talents, and video post-production professionals.",
        openRolesTitle: "Open Specialist Opportunities",
        applyBtn: "Apply to Join Roster"
      },
      industriesPage: {
        breadcrumbs: "Industries",
        title: "Enterprise Industry Solutions",
        subtitle:
          "Engineered language, speech, and multimodal data workflows tailored for demanding sector standards."
      }
    }
  },
  th: {
    nav: {
      home: "หน้าแรก",
      about: "เกี่ยวกับเรา",
      services: "บริการของเรา",
      industries: "กลุ่มอุตสาหกรรม",
      careers: "ร่วมงานกับเรา",
      contact: "ติดต่อเรา",
      discussProject: "ปรึกษาโครงการ",
      taglineSubtitle: "เทคโนโลยีสารสนเทศ"
    },
    hero: {
      companyBadge: "บริการดิจิทัลระดับมืออาชีพ (PROFESSIONAL DIGITAL SERVICES)",
      title: "เชื่อมโยงภาษา เสียง ข้อมูล และสื่อภาพอย่างไร้รอยต่อ",
      description: "นำเสนอโซลูชันครบวงจรด้านการสื่อสารและเนื้อหาดิจิทัลระดับสากล ครอบคลุมตั้งแต่การแปลหลายภาษาและการรู้จำเสียงพูด ไปจนถึงการสังเคราะห์เสียง การรวบรวมข้อมูล AI และการผลิตสื่อวิดีโอระดับมืออาชีพ",
      exploreServicesBtn: "สำรวจบริการของเรา",
      discussProjectBtn: "ติดต่อเรา (Get in Touch)",
      trustPoint1: "รองรับการทำงานทั่วโลกโดยนักภาษาศาสตร์เจ้าของภาษา",
      trustPoint2: "มาตรฐานการบันทึกเสียงระดับสตูดิโอและงานบรอดคาสต์",
      trustPoint3: "รักษาความปลอดภัยของข้อมูลและควบคุมคุณภาพอย่างเข้มงวด",
      pillarsHeader: "5 บริการดิจิทัลหลัก",
      pillarsCount: "5 สาขาบริการ",
      clickToViewSpecs: "เลือกบริการเพื่อดูรายละเอียดและขอบเขตความสามารถ",
      productionReadyBadge: "มาตรฐานระดับองค์กร",
      services: [
        {
          id: "translate",
          name: "Translate",
          category: "ภาษาและการปรับเนื้อหาให้เหมาะกับท้องถิ่น",
          summary: "บริการแปลภาษาและปรับเนื้อหาให้เหมาะสมกับภาษาและวัฒนธรรมท้องถิ่น",
          badgeText: "01"
        },
        {
          id: "asr",
          name: "ASR",
          category: "เทคโนโลยีรู้จำเสียงพูด",
          summary: "โซลูชันแปลงเสียงพูดให้อยู่ในรูปแบบข้อความ",
          badgeText: "02"
        },
        {
          id: "tts",
          name: "TTS",
          category: "เทคโนโลยีสังเคราะห์เสียงพูด",
          summary: "บริการสร้างเสียงพูดสังเคราะห์ที่เป็นธรรมชาติ",
          badgeText: "03"
        },
        {
          id: "data-collection",
          name: "Data Collection",
          category: "โซลูชันด้านข้อมูล",
          summary: "บริการรวบรวมและกำกับข้อมูล AI อย่างเป็นระบบและเชื่อถือได้",
          badgeText: "04"
        },
        {
          id: "video-service",
          name: "Video Service",
          category: "การผลิตสื่อวิดีโอ",
          summary: "บริการผลิตและประมวลผลวิดีโอระดับมืออาชีพ",
          badgeText: "05"
        }
      ]
    },
    servicesOverview: {
      kicker: "ขอบเขตความเชี่ยวชาญเฉพาะทางของเรา",
      title: "บริการแปลภาษา, ASR, TTS, การจัดเตรียมข้อมูล AI และงานวิดีโอ",
      description: "ผสานความเชี่ยวชาญและประสบการณ์ของบุคลากรเข้ากับเทคโนโลยีวิศวกรรมข้อมูลและสื่อดิจิทัล เพื่อรองรับโครงการขนาดใหญ่และการขยายขอบเขตการดำเนินงานอย่างมีประสิทธิภาพ",
      viewAllBtn: "ดูบริการทั้งหมด",
      scopeDetailsBtn: "ดูรายละเอียดขอบเขตงาน",
      services: [
        {
          id: "translate",
          title: "บริการแปลภาษา (Translate)",
          category: "ภาษาและการแปลเฉพาะทาง",
          description: "บริการแปลภาษาและปรับเนื้อหาให้เหมาะสมกับภาษาและวัฒนธรรมท้องถิ่นโดยผู้เชี่ยวชาญ รองรับงานสื่อสารระดับองค์กร เอกสารทางเทคนิค คู่มือการใช้งาน และส่วนติดต่อผู้ใช้ซอฟต์แวร์",
          domainSnippet: "EN ⇄ TH / JA / ID / DE",
          metricBadge: "ความแม่นยำของคำศัพท์ 99.2%",
          specs: [
            "ตรวจทานด้วยกระบวนการ TEP สองขั้นตอน",
            "ระบบฐานความจำการแปล TM",
            "แปลข้อความ UI และคู่มือการใช้งาน"
          ]
        },
        {
          id: "asr",
          title: "บริการรู้จำเสียงพูด ASR (Automatic Speech Recognition)",
          category: "เทคโนโลยีเสียงพูด",
          description: "บริการจัดเตรียมชุดข้อมูลเสียง ถอดเสียงพูดตามต้นฉบับ ตรวจสอบและระบุเวลาเสียงพูดในระดับหน่วยเสียงอย่างแม่นยำ พร้อมปรับแต่งโมเดลเสียงเพื่อเพิ่มประสิทธิภาพและลดอัตราความผิดพลาดในการรู้จำคำพูด",
          domainSnippet: "ความแม่นยำในการระบุเวลาเสียงระดับ ±10ms",
          metricBadge: "เกณฑ์มาตรฐาน WER < 4.2%",
          specs: [
            "ไฟล์เสียงจากสตูดิโอและภาคสนาม 48kHz",
            "แยกแยะเสียงผู้พูดหลายคน",
            "กำกับข้อมูล SNR"
          ]
        },
        {
          id: "tts",
          title: "บริการสังเคราะห์เสียงพูด TTS (Text-to-Speech)",
          category: "เทคโนโลยีเสียงพูด",
          description: "บริการประเมินคุณภาพเสียงสังเคราะห์ ทดสอบคะแนนความเป็นธรรมชาติของเสียง (MOS) ปรับแต่งจังหวะและน้ำเสียงให้เหมาะสม พร้อมจัดทำพจนานุกรมการออกเสียงสำหรับโมเดลสังเคราะห์เสียงด้วยโครงข่ายประสาทเทียม",
          domainSnippet: "จังหวะการพูด น้ำเสียง และความเป็นธรรมชาติ",
          metricBadge: "คะแนนทดสอบ 4.82 / 5.00 MOS",
          specs: [
            "คณะผู้ประเมินเสียงเจ้าของภาษา",
            "ตรวจสอบพจนานุกรม G2P",
            "ประเมินความนุ่มนวลและความเป็นธรรมชาติของเสียง"
          ]
        },
        {
          id: "data-collection",
          title: "บริการรวบรวมชุดข้อมูล AI (Data Collection)",
          category: "โซลูชันข้อมูล AI",
          description: "บริการรวบรวมและกำกับข้อมูลเสียงพูด ข้อความ และข้อมูลหลายรูปแบบ (Multimodal) อย่างเป็นระบบ เพื่อใช้ในการฝึกสอนและประเมินประสิทธิภาพโมเดลปัญญาประดิษฐ์สำหรับการใช้งานจริง",
          domainSnippet: "ข้อมูลบทสนทนาและการกำกับข้อมูล NER",
          metricBadge: "ความสอดคล้องในการกำกับข้อมูล 99.1%",
          specs: [
            "ชุดข้อมูลเสียงจากผู้พูดที่หลากหลาย",
            "ตรวจสอบและปกปิดข้อมูลส่วนบุคคล PII อย่างเข้มงวด",
            "กำกับข้อมูลตามโครงสร้างสกีมาที่กำหนด"
          ]
        },
        {
          id: "video-service",
          title: "บริการผลิตและจัดการวิดีโอ (Video Service)",
          category: "การผลิตและตัดต่อสื่อดิจิทัล",
          description: "บริการผลิตและตัดต่อวิดีโอครบวงจร ครอบคลุมวิดีโอสาธิตผลิตภัณฑ์ โมชันกราฟิก วิดีโอประชาสัมพันธ์แบรนด์ และการจัดทำคำบรรยายหลายภาษาที่ซิงค์กับเสียงพูดอย่างแม่นยำ",
          domainSnippet: "มาสเตอร์ 4K 60fps ตามมาตรฐาน SMPTE",
          metricBadge: "ความคลาดเคลื่อนของเวลาคำบรรยาย ±15ms",
          specs: [
            "ตัดต่อวิดีโอด้วยระบบ NLE อย่างแม่นยำ",
            "สร้างโมชันกราฟิกและไฮไลต์ส่วนต่าง ๆ ของ UI",
            "ฝังคำบรรยาย SRT/VTT ลงในวิดีโอ"
          ]
        }
      ]
    },
    companyIntro: {
      kicker: "เกี่ยวกับ TCAI",
      title: "ผสานความเชี่ยวชาญของมนุษย์เข้ากับเทคโนโลยี",
      description: "TCAI ให้บริการเฉพาะทาง 5 ด้าน ได้แก่ การแปลภาษา, ASR, TTS, การรวบรวมข้อมูล AI และบริการวิดีโอ โดยผสานความเชี่ยวชาญและความเข้าใจบริบทของมนุษย์เข้ากับกระบวนการทำงานที่เป็นระบบและได้มาตรฐาน",
      pillars: [
        {
          title: "ความเชี่ยวชาญจากบุคลากรเฉพาะทาง",
          description: "ทีมงานประกอบด้วยนักภาษาศาสตร์ วิศวกรเสียง และผู้เชี่ยวชาญด้านการรวบรวมข้อมูล ซึ่งสามารถเข้าใจบริบทและรายละเอียดเชิงลึกที่ระบบอัตโนมัติไม่สามารถดำเนินการได้อย่างสมบูรณ์ด้วยตนเอง"
        },
        {
          title: "การส่งมอบงานที่เน้นคุณภาพเป็นสำคัญ",
          description: "ดำเนินงานด้วยกระบวนการตรวจสอบที่มีโครงสร้างชัดเจน มีเกณฑ์วัดความสอดคล้องของผู้ตรวจ และมาตรฐานการประเมินคุณภาพที่เข้มงวดตามแนวทางการพัฒนา AI"
        },
        {
          title: "รองรับการขยายขนาดโครงการ",
          description: "มีระบบการดำเนินงานที่ยืดหยุ่น รองรับคู่ภาษาที่หลากหลาย การบันทึกเสียงปริมาณมาก และการผลิตสื่อหลายรูปแบบตามความต้องการของแต่ละโครงการ"
        }
      ]
    },
    whyChoose: {
      kicker: "ทำไมต้องเลือก TCAI",
      title: "มาตรฐานวิศวกรรมที่ผสานความเชี่ยวชาญเฉพาะทาง",
      description: "เราให้บริการแก่องค์กรเทคโนโลยีชั้นนำ สถาบันวิจัย AI และบริษัทระดับโลกที่ต้องการชุดข้อมูลอ้างอิงที่มีความถูกต้องและเชื่อถือได้ ข้อมูลเสียงคุณภาพสูง และบริการแปลภาษาที่แม่นยำ",
      items: [
        {
          title: "การสนับสนุนโครงการที่ยืดหยุ่น",
          description: "เราปรับแผนการดำเนินงานและจัดสรรทรัพยากรให้สอดคล้องกับรอบการทำงาน การอัปเดตข้อมูล และกำหนดการเผยแพร่ผลงานของลูกค้า"
        },
        {
          title: "การประกันคุณภาพอย่างเป็นระบบ",
          description: "ผลงานทุกชุดผ่านกระบวนการตรวจสอบหลายระดับ ทั้งด้านความถูกต้อง ความสม่ำเสมอ และการทดสอบตามข้อกำหนดอย่างครบถ้วนก่อนส่งมอบให้ลูกค้า"
        },
        {
          title: "ความเชี่ยวชาญจากหลากหลายสาขา",
          description: "ทีมงานของเราประกอบด้วยนักแปลมืออาชีพ ผู้เชี่ยวชาญด้านเสียง ASR ผู้ประเมินคุณภาพ TTS ทีมรวบรวมและกำกับข้อมูล รวมถึงผู้เชี่ยวชาญด้านการผลิตและตัดต่อวิดีโอ ภายใต้การบริหารโครงการแบบครบวงจร"
        },
        {
          title: "ส่งมอบงานที่ตอบโจทย์ทางธุรกิจ",
          description: "เรามุ่งเน้นการส่งมอบผลงานที่สามารถนำไปผสานเข้ากับระบบเทคโนโลยีเดิม กระบวนการทำงาน Machine Learning หรือช่องทางการตลาดของลูกค้าได้อย่างราบรื่น"
        }
      ]
    },
    testimonials: {
      kicker: "เสียงตอบรับจากพันธมิตรและผลลัพธ์ของโครงการ",
      title: "ผลลัพธ์ที่พิสูจน์ได้ด้านเสียง ภาษา และชุดข้อมูล AI",
      description: "ผลงานด้านวิศวกรรมเสียง การแปลและปรับเนื้อหาให้เหมาะกับท้องถิ่น ร่วมกับพันธมิตรด้าน Conversational AI ชุดข้อมูล Machine Learning และสื่อมัลติมีเดียระดับสากล",
      selectFocus: "เลือกบริการที่สนใจ:",
      verifiedOutcome: "ผลลัพธ์ที่ผ่านการตรวจสอบ",
      technicalMetricAudit: "การตรวจสอบตัวชี้วัดทางเทคนิค",
      partnerChallenge: "โจทย์และความท้าทายของพันธมิตร",
      tcaiDelivery: "แนวทางการดำเนินงานของ TCAI",
      exploreSpecs: "ดูรายละเอียดบริการ",
      auditParameters: "เกณฑ์การตรวจสอบและค่าความแม่นยำ",
      complianceNote: "ดำเนินงานโดยคำนึงถึงมาตรฐาน ISO 17100 และข้อกำหนดตามสัญญา NDA ขององค์กร",
      caseCountText: "กรณีศึกษา",
      ctaQuestion: "ต้องการผลลัพธ์ที่มีมาตรฐานในระดับนี้สำหรับโครงการของคุณหรือไม่?",
      ctaAction: "ปรึกษารายละเอียดโครงการ"
    },
    workflow: {
      kicker: "กระบวนการทำงานของเรา",
      title: "กระบวนการดำเนินงานและส่งมอบงาน 4 ขั้นตอน",
      description: "ทุกโครงการดำเนินงานตามกระบวนการด้านวิศวกรรมและภาษาศาสตร์ที่กำหนดไว้อย่างชัดเจน เพื่อให้มั่นใจในความรวดเร็ว ความปลอดภัยของข้อมูล และความถูกต้องของผลงานที่สามารถตรวจสอบได้",
      steps: [
        {
          number: "01",
          name: "สำรวจและทำความเข้าใจ",
          tagline: "ทำความเข้าใจเป้าหมายและความต้องการของโครงการ",
          description: "เราวิเคราะห์ข้อกำหนด ประเภทและโครงสร้างข้อมูล รายละเอียดของภาษาเป้าหมาย และรูปแบบผลงานที่ต้องการ ผ่านการประชุมเพื่อรวบรวมข้อมูลและทำความเข้าใจโครงการอย่างละเอียด",
          deliverables: [
            "เอกสารกำหนดขอบเขตงาน",
            "ข้อตกลงเกี่ยวกับเกณฑ์คุณภาพ",
            "เกณฑ์การทดสอบชุดข้อมูลตัวอย่าง"
          ]
        },
        {
          number: "02",
          name: "วางแผนโครงการ",
          tagline: "กำหนดขอบเขตงาน ขั้นตอน และผลลัพธ์ที่ต้องการ",
          description: "เราคัดเลือกและมอบหมายผู้เชี่ยวชาญเฉพาะด้าน จัดทำคู่มือการกำกับข้อมูลหรืออภิธานศัพท์สำหรับงานแปลภาษา พร้อมกำหนดแผนงานและระยะเวลาการส่งมอบอย่างชัดเจน",
          deliverables: [
            "แผนและตารางเวลาดำเนินโครงการ",
            "คู่มือการทำงานและแนวทางการใช้ภาษา",
            "แผนการจัดสรรทรัพยากร"
          ]
        },
        {
          number: "03",
          name: "ดำเนินงาน",
          tagline: "ปฏิบัติงานตามแผนและข้อกำหนดที่ตกลงกัน",
          description: "ดำเนินงานตามขอบเขตและข้อกำหนดที่ได้รับอนุมัติ พร้อมติดตามความคืบหน้าอย่างต่อเนื่อง ตรวจสอบคุณภาพในแต่ละช่วง และตอบข้อซักถามของลูกค้าอย่างทันท่วงที",
          deliverables: [
            "ชุดข้อมูลหรือผลงานที่ส่งมอบระหว่างโครงการ",
            "รายงานสรุปความคืบหน้า",
            "ระบบติดตามและจัดการข้อซักถาม"
          ]
        },
        {
          number: "04",
          name: "ตรวจสอบและส่งมอบงาน",
          tagline: "ตรวจสอบคุณภาพขั้นสุดท้ายก่อนส่งมอบ",
          description: "ทีมตรวจสอบคุณภาพ QA ดำเนินการตรวจสอบและทดสอบผลงานอย่างครอบคลุมตามเกณฑ์ที่กำหนด ก่อนส่งมอบชุดข้อมูลหรือไฟล์สื่อฉบับสมบูรณ์ให้แก่ลูกค้า",
          deliverables: [
            "ชุดข้อมูลที่ผ่านการตรวจสอบคุณภาพ",
            "รายงานการประกันคุณภาพ QA",
            "การประชุมสรุปผลหลังส่งมอบงาน"
          ]
        }
      ]
    },
    industries: {
      kicker: "กลุ่มอุตสาหกรรมที่เราให้บริการ",
      title: "โซลูชันเฉพาะทางสำหรับหลากหลายอุตสาหกรรม",
      description: "ส่งมอบบริการด้านภาษา เทคโนโลยีเสียง และกระบวนการจัดการข้อมูลที่ออกแบบให้เหมาะสมกับความต้องการและมาตรฐานของแต่ละอุตสาหกรรม",
      viewCaseStudies: "ดูกรณีศึกษาและโซลูชันสำหรับอุตสาหกรรม"
    },
    cta: {
      kicker: "เริ่มต้นโครงการของคุณ",
      title: "พร้อมยกระดับกระบวนการด้านภาษา เสียงพูด หรือชุดข้อมูล AI ของคุณแล้วหรือยัง?",
      description: "ติดต่อทีมผู้เชี่ยวชาญของเราเพื่อปรึกษารายละเอียดโครงการ วางแผนการทดสอบ ประเมินความเป็นไปได้ตามปริมาณงาน หรือขอรับข้อเสนอขอบเขตการดำเนินงานอย่างเป็นทางการ",
      buttonContact: "ส่งคำขอปรึกษาโครงการ",
      buttonServices: "ดูรายละเอียดบริการทั้งหมด",
      trustNote: "ดำเนินงานตามแนวทาง ISO 17100 · รักษาความลับตามสัญญา NDA อย่างเข้มงวด · มีทีมวิศวกรดูแลโครงการโดยเฉพาะ"
    },
    footer: {
      legalDescription: "PT Teknologi Cipta Akustik Indonesia ให้บริการโซลูชันระดับองค์กร ครอบคลุมงานแปลภาษา, ASR, TTS, การรวบรวมข้อมูล AI และบริการวิดีโอ",
      qualityStatement: "ดำเนินงานด้วยระบบควบคุมคุณภาพที่เป็นมาตรฐาน พร้อมรักษาความลับและความปลอดภัยของข้อมูลในทุกโครงการ",
      companyHeading: "บริษัท",
      servicesHeading: "บริการหลัก",
      inquiriesHeading: "สอบถามรายละเอียดโครงการ",
      inquiriesDescription: "มีข้อกำหนดเฉพาะ คู่ภาษาที่ต้องการ หรือปริมาณข้อมูลที่ต้องการประเมินหรือไม่? ติดต่อทีมงานโครงการของเราเพื่อขอคำปรึกษาได้ทุกเมื่อ",
      draftInquiryBtn: "ส่งข้อความเพื่อปรึกษาโครงการ",
      copyrightText: "PT Teknologi Cipta Akustik Indonesia สงวนลิขสิทธิ์ทั้งหมด",
      aboutOrg: "เกี่ยวกับองค์กร",
      collaboratorNetwork: "เครือข่ายผู้เชี่ยวชาญ",
      contactDesk: "ช่องทางติดต่อ"
    },
    pages: {
      services: {
        breadcrumbs: "บริการ",
        kicker: "บริการหลักและขอบเขตความเชี่ยวชาญ",
        title: "บริการแปลภาษา, ASR, TTS, การจัดเตรียมข้อมูล AI และงานวิดีโอ",
        subtitle: "สำรวจขอบเขตบริการและผลงานที่เราส่งมอบอย่างเป็นระบบ ครอบคลุมตั้งแต่การแปลภาษาระดับมืออาชีพ การปรับแต่งระบบรู้จำเสียงพูด (ASR) การประเมินคุณภาพเสียงสังเคราะห์ (TTS) การรวบรวมและจัดเตรียมข้อมูล AI คุณภาพสูง ไปจนถึงบริการวิดีโอตามมาตรฐานบรอดคาสต์",
        allFilter: "บริการทั้งหมด",
        servicePrefix: "บริการที่",
        inquiryTitle: "สอบถามรายละเอียดโครงการ",
        inquiryPrompt: "พร้อมให้คำปรึกษาเกี่ยวกับขอบเขตงาน ระยะเวลาดำเนินการ หรือเกณฑ์การทดสอบสำหรับ",
        discussServiceBtn: "ปรึกษาบริการนี้",
        technicalSpecsTitle: "ข้อมูลจำเพาะทางเทคนิค (TECHNICAL SPECIFICATIONS)",
        scopeTitle: "ขอบเขตการดำเนินงานและผลงานที่ส่งมอบ",
        useCasesTitle: "ตัวอย่างการนำไปใช้งานจริง",
        benefitsTitle: "คุณค่าและประโยชน์ที่ลูกค้าจะได้รับ",
        applicableContext: "ลักษณะและบริบทการนำไปใช้งาน"
      },
      about: {
        breadcrumbs: "เกี่ยวกับเรา",
        title: "เกี่ยวกับ PT Teknologi Cipta Akustik Indonesia",
        subtitle: "ผสานความเชี่ยวชาญของบุคลากรเข้ากับความแม่นยำทางวิศวกรรมใน 5 สาขาบริการ ได้แก่ การแปลภาษา, ASR, TTS, การรวบรวมข้อมูล AI และบริการวิดีโอ",
        missionTitle: "พันธกิจขององค์กร",
        visionTitle: "วิสัยทัศน์เชิงกลยุทธ์",
        coreValuesTitle: "ค่านิยมและหลักการในการดำเนินงาน"
      },
      contact: {
        breadcrumbs: "ติดต่อเรา",
        title: "เริ่มต้นปรึกษาโครงการกับเรา",
        subtitle: "แจ้งรายละเอียดความต้องการ คู่ภาษาที่สนใจ หรือกรอบเวลาของโครงการ ทีมงานของเราจะตรวจสอบข้อมูลและติดต่อกลับโดยเร็วที่สุด",
        formName: "ชื่อ - นามสกุล",
        formEmail: "อีเมลสำหรับติดต่อเรื่องงาน",
        formOrg: "องค์กร / บริษัท",
        formService: "บริการที่ท่านสนใจ",
        formMessage: "รายละเอียดขอบเขตงานและข้อกำหนดของโครงการ",
        formSubmit: "ส่งข้อมูลเพื่อปรึกษาโครงการ",
        formSuccess: "ขอบคุณที่ติดต่อเรา ผู้จัดการโครงการจะตรวจสอบข้อมูลและติดต่อกลับภายใน 1 วันทำการ"
      },
      careers: {
        breadcrumbs: "ร่วมงานกับเรา",
        title: "เครือข่ายผู้เชี่ยวชาญและผู้ร่วมงาน",
        subtitle: "ร่วมเป็นส่วนหนึ่งของเครือข่ายนักแปล วิศวกรเสียง ผู้เชี่ยวชาญด้านการกำกับข้อมูล นักพากย์เสียง และผู้เชี่ยวชาญด้านการผลิตวิดีโอจากทั่วโลก",
        openRolesTitle: "ตำแหน่งผู้เชี่ยวชาญที่เปิดรับสมัคร",
        applyBtn: "สมัครเข้าร่วมเครือข่ายผู้เชี่ยวชาญ"
      },
      industriesPage: {
        breadcrumbs: "กลุ่มอุตสาหกรรม",
        title: "โซลูชันสำหรับอุตสาหกรรมระดับองค์กร",
        subtitle: "นำเสนอกระบวนการทำงานด้านภาษา เทคโนโลยีเสียงพูด และข้อมูลมัลติโมดัลที่ออกแบบให้สอดคล้องกับข้อกำหนดและมาตรฐานของแต่ละอุตสาหกรรม"
      }
    }
  }
};
