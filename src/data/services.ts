import image1 from "../assets/images/image1.avif";
import image2 from "../assets/images/image2.avif";
import image3 from "../assets/images/image3.avif";
import image4 from "../assets/images/image4.avif";
import image5 from "../assets/images/image5.avif";

export interface ServiceItem {
  id: string;
  slug: string;
  title: string;
  shortSummary: string;
  overviewHeadline: string;
  category: string;
  themeColor: "indigo" | "violet" | "amber" | "teal" | "rose";
  domainBadge: string;
  technicalMetric: string;
  interactiveSpecs: {
    label: string;
    value: string;
  }[];
  image?: string;
  description: string;
  scopeOfWork: string[];
  illustrativeUseCases: {
    title: string;
    description: string;
    applicableFields: string;
  }[];
  clientBenefits: {
    title: string;
    detail: string;
  }[];
  th?: {
    title: string;
    shortSummary: string;
    overviewHeadline: string;
    category: string;
    domainBadge: string;
    technicalMetric: string;
    interactiveSpecs: {
      label: string;
      value: string;
    }[];
    description: string;
    scopeOfWork: string[];
    illustrativeUseCases: {
      title: string;
      description: string;
      applicableFields: string;
    }[];
    clientBenefits: {
      title: string;
      detail: string;
    }[];
  };
}

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: "translate",
    slug: "translate",
    title: "Translate",
    shortSummary:
      "Professional human translation and localization services supporting multilingual business communication and digital products.",
    overviewHeadline: "Nuanced Multilingual Translation & Cultural Localization by Native Linguists",
    category: "Language & Localization",
    themeColor: "indigo",
    domainBadge: "Multilingual Linguistic Engine",
    technicalMetric: "40+ Language Pairs · 99.2% Termbase Consistency · CAT Memory Sync",
    interactiveSpecs: [
      { label: "Linguistic Rigor", value: "Native dual-review signoff (TEP)" },
      { label: "Localization Memory", value: "TM alignment & custom glossary matching" },
      { label: "File Formats", value: "JSON, XLIFF, PO, YAML, Markdown, DOCX" },
      { label: "Register Fidelity", value: "Strict cultural, legal & technical register" }
    ],
    image: image1,
    description:
      "Accurate human-powered translation tailored for technical manuals, enterprise software interfaces, marketing collateral, and cross-border communications. Our qualified native linguists ensure semantic fidelity, appropriate cultural register, and consistent terminology management across diverse language pairs.",
    scopeOfWork: [
      "Technical Documentation & Engineering Manual Translation",
      "Software, Web & Mobile Application String Localization",
      "Marketing Transcreation & Commercial Copy Adaptation",
      "Bilingual Quality Audits, Editing & Proofreading",
      "Terminology Glossary & Custom Translation Memory Maintenance"
    ],
    illustrativeUseCases: [
      {
        title: "Enterprise Software Localization",
        description:
          "Adapting user interfaces, help documentation, and customer onboarding journeys into target regional languages with strict UI length constraints.",
        applicableFields: "SaaS Platforms · Mobile Apps · Developer Portals"
      },
      {
        title: "Technical Specification Harmonization",
        description:
          "Translating complex engineering handbooks, industrial compliance guides, and safety protocols with certified terminology consistency.",
        applicableFields: "Hardware Manufacturing · Telecommunications · Electronics"
      }
    ],
    clientBenefits: [
      {
        title: "Contextual Accuracy",
        detail:
          "Eliminates machine translation ambiguities through experienced subject-matter linguists."
      },
      {
        title: "Brand Consistency",
        detail:
          "Preserves corporate tone of voice and technical nomenclature across all regional markets."
      },
      {
        title: "Standardized Review Cycles",
        detail:
          "Multi-stage peer editing and glossary validation ensure broadcast and production readiness."
      }
    ],
    th: {
      title: "บริการแปลภาษา (Translate)",
      shortSummary: "บริการแปลภาษาและปรับเนื้อหาให้เหมาะสมกับภาษาและวัฒนธรรมท้องถิ่นโดยผู้เชี่ยวชาญ รองรับการสื่อสารทางธุรกิจและผลิตภัณฑ์ดิจิทัลในหลากหลายภาษา",
      overviewHeadline: "บริการแปลภาษาและปรับเนื้อหาให้สอดคล้องกับบริบททางวัฒนธรรมโดยนักภาษาศาสตร์เจ้าของภาษา",
      category: "ภาษาและการปรับเนื้อหาให้เหมาะกับท้องถิ่น",
      domainBadge: "ระบบการจัดการและประมวลผลภาษาหลายภาษา",
      technicalMetric: "40+ คู่ภาษา · ความสม่ำเสมอของคำศัพท์ 99.2% · เชื่อมโยงฐานข้อมูล CAT",
      interactiveSpecs: [
        {
          label: "มาตรฐานความถูกต้องทางภาษา",
          value: "ตรวจสอบสองระดับโดยผู้เชี่ยวชาญเจ้าของภาษา (TEP)"
        },
        {
          label: "ฐานข้อมูลความจำการแปล",
          value: "เชื่อมโยง TM และอภิธานศัพท์เฉพาะทาง"
        },
        {
          label: "รูปแบบไฟล์ที่รองรับ",
          value: "JSON, XLIFF, PO, YAML, Markdown, DOCX"
        },
        {
          label: "ความถูกต้องของระดับภาษา",
          value: "สอดคล้องกับบริบททางวัฒนธรรม กฎหมาย และเทคนิค"
        }
      ],
      description: "บริการแปลภาษาโดยผู้เชี่ยวชาญที่เป็นมนุษย์ ครอบคลุมเอกสารทางเทคนิค ส่วนติดต่อผู้ใช้ซอฟต์แวร์ระดับองค์กร สื่อการตลาด และการสื่อสารระหว่างประเทศ นักภาษาศาสตร์เจ้าของภาษาของเรามุ่งเน้นความถูกต้องของเนื้อหา การเลือกใช้ภาษาให้เหมาะสมกับบริบทและวัฒนธรรม รวมถึงการรักษาความสม่ำเสมอของคำศัพท์ในทุกคู่ภาษา",
      scopeOfWork: [
        "แปลเอกสารทางเทคนิคและคู่มือด้านวิศวกรรม",
        "แปลข้อความส่วนติดต่อผู้ใช้ (UI Strings) สำหรับซอฟต์แวร์ เว็บไซต์ และแอปพลิเคชันมือถือ",
        "ปรับเนื้อหาการตลาดให้เหมาะสมกับภาษาและวัฒนธรรมท้องถิ่น (Transcreation) รวมถึงงานโฆษณา",
        "ตรวจสอบคุณภาพงานแปลสองภาษา แก้ไขเนื้อหา และพิสูจน์อักษร",
        "จัดทำและปรับปรุงอภิธานศัพท์และฐานข้อมูลความจำการแปล (Translation Memory)"
      ],
      illustrativeUseCases: [
        {
          title: "การปรับซอฟต์แวร์ระดับองค์กรให้เหมาะกับภาษาท้องถิ่น",
          description: "ปรับข้อความส่วนติดต่อผู้ใช้ เอกสารแนะนำการใช้งาน และขั้นตอนการเริ่มต้นใช้งานให้เป็นภาษาของตลาดเป้าหมาย พร้อมควบคุมความยาวของข้อความให้เหมาะสมกับพื้นที่ที่กำหนด",
          applicableFields: "แพลตฟอร์ม SaaS · แอปพลิเคชันมือถือ · พอร์ทัลนักพัฒนา"
        },
        {
          title: "การแปลและปรับมาตรฐานเอกสารข้อกำหนดทางเทคนิค",
          description: "แปลคู่มือทางวิศวกรรมที่มีเนื้อหาซับซ้อน แนวทางปฏิบัติตามข้อกำหนดทางกฎหมาย และระเบียบด้านความปลอดภัย โดยรักษาความถูกต้องและความสม่ำเสมอของคำศัพท์เฉพาะทาง",
          applicableFields: "การผลิตฮาร์ดแวร์ · โทรคมนาคม · อิเล็กทรอนิกส์"
        }
      ],
      clientBenefits: [
        {
          title: "ความถูกต้องตามบริบท",
          detail: "ลดข้อผิดพลาดและความคลาดเคลื่อนจากการแปลด้วยระบบอัตโนมัติ ด้วยการตรวจสอบโดยนักภาษาศาสตร์ที่มีความเชี่ยวชาญเฉพาะด้าน"
        },
        {
          title: "ความสม่ำเสมอของแบรนด์",
          detail: "รักษาเอกลักษณ์ของแบรนด์ น้ำเสียงในการสื่อสาร และคำศัพท์เฉพาะทางให้สอดคล้องกันในทุกตลาดและภูมิภาค"
        },
        {
          title: "กระบวนการตรวจสอบตามมาตรฐาน",
          detail: "ดำเนินการตรวจสอบหลายขั้นตอน พร้อมตรวจทานอภิธานศัพท์อย่างละเอียด เพื่อให้มั่นใจว่าผลงานมีคุณภาพและพร้อมนำไปใช้งาน"
        }
      ]
    }
  },
  {
    id: "asr",
    slug: "asr",
    title: "ASR (Automatic Speech Recognition)",
    shortSummary:
      "Speech-to-text acoustic data preparation, verbatim audio transcription, time-aligned phonetic validation, and acoustic model tuning.",
    overviewHeadline: "High-Fidelity Acoustic Data Pipelines & Speech-to-Text Benchmarking",
    category: "Speech Technology",
    themeColor: "violet",
    domainBadge: "Acoustic Speech Recognition Pipelines",
    technicalMetric: "< 4.2% Word Error Rate (WER) · Millisecond Phoneme Boundaries · Multi-Diarization",
    interactiveSpecs: [
      { label: "Temporal Accuracy", value: "±10ms syllable and word timecode boundaries" },
      { label: "Noise Profiling", value: "SNR categorization across 12+ acoustic environments" },
      { label: "Multi-Speaker", value: "Overlap tagging and speaker diarization audit" },
      { label: "Lexicon Coverage", value: "Domain phonetic dictionaries & colloquial mapping" }
    ],
    image: image2,
    description:
      "Comprehensive acoustic engineering support for automated speech recognition engines. We deliver time-aligned phonetic transcriptions, speaker diarization validation, dialectal pronunciation mapping, and acoustic condition tagging across studio and real-world noisy environments.",
    scopeOfWork: [
      "Verbatim & Cleaned Speech Audio Transcription",
      "Time-Stamped Audio-to-Text Alignment (Word & Phoneme Level)",
      "Multi-Speaker Diarization Verification & Overlap Tagging",
      "Domain Lexicon & Pronunciation Dictionary Validation",
      "Acoustic Noise Condition & Signal-to-Noise Ratio (SNR) Categorization"
    ],
    illustrativeUseCases: [
      {
        title: "Telephony & Multi-Party Conference Calibration",
        description:
          "Reviewing and scoring automated speech-to-text outputs in conversational customer service recordings with ambient background interference.",
        applicableFields: "Telecommunications · Virtual Meeting Platforms · Call Centers"
      },
      {
        title: "Regional Dialect & Accent Adaptation",
        description:
          "Verifying colloquial phonetic variations to expand ASR speech engine accuracy across regional speaker demographics.",
        applicableFields: "Automotive Infotainment · Smart Home Devices · Mobile Assistants"
      }
    ],
    clientBenefits: [
      {
        title: "Phonetic Boundary Precision",
        detail:
          "Acoustic specialists manually audit audio boundaries that automated aligners frequently miscalculate."
      },
      {
        title: "Measurable WER Reduction",
        detail:
          "Provides clean ground truth datasets essential for driving down Word Error Rates (WER)."
      },
      {
        title: "Custom Vocabulary Integration",
        detail:
          "Ensures specialized technical jargon, industry acronyms, and product names are correctly recognized."
      }
    ],
    th: {
      title: "บริการรู้จำเสียงพูด ASR (Automatic Speech Recognition)",
      shortSummary: "บริการจัดเตรียมชุดข้อมูลเสียง ถอดเสียงพูดตามต้นฉบับ ตรวจสอบและระบุเวลาเสียงในระดับหน่วยเสียงอย่างแม่นยำ พร้อมปรับแต่งโมเดลเสียงเพื่อเพิ่มประสิทธิภาพในการรู้จำเสียงพูด",
      overviewHeadline: "การจัดเตรียมชุดข้อมูลเสียงคุณภาพสูงและการประเมินประสิทธิภาพระบบ Speech-to-Text",
      category: "เทคโนโลยีเสียงพูด",
      domainBadge: "กระบวนการจัดเตรียมข้อมูลสำหรับระบบรู้จำเสียงพูด",
      technicalMetric: "WER < 4.2% · Timecode ระดับหน่วยเสียงในหน่วยมิลลิวินาที · รองรับการแยกแยะผู้พูดหลายคน",
      interactiveSpecs: [
        {
          label: "ความแม่นยำในการระบุเวลา",
          value: "ระบุขอบเขตเสียงระดับพยางค์และคำด้วยความแม่นยำ ±10ms"
        },
        {
          label: "การจำแนกสภาพเสียงรบกวน",
          value: "จำแนกระดับ SNR ในสภาพแวดล้อมเสียงมากกว่า 12 รูปแบบ"
        },
        {
          label: "การแยกแยะผู้พูดหลายคน",
          value: "ระบุคำพูดที่ซ้อนทับกันและตรวจสอบการแยกแยะผู้พูด (Diarization)"
        },
        {
          label: "ความครอบคลุมของคำศัพท์",
          value: "รองรับพจนานุกรมการออกเสียงเฉพาะทางและภาษาพูด"
        }
      ],
      description: "บริการสนับสนุนด้านวิศวกรรมเสียงสำหรับระบบรู้จำเสียงพูดอัตโนมัติ (ASR) แบบครบวงจร ครอบคลุมการถอดเสียงพร้อมระบุเวลาอย่างแม่นยำในระดับหน่วยเสียง การตรวจสอบและแยกแยะผู้พูด การวิเคราะห์รูปแบบการออกเสียงตามสำเนียงท้องถิ่น ตลอดจนการจำแนกสภาพแวดล้อมทางเสียง ทั้งในสตูดิโอบันทึกเสียงและสถานการณ์ใช้งานจริงที่มีเสียงรบกวน",
      scopeOfWork: [
        "ถอดเสียงพูดแบบคำต่อคำ (Verbatim) ทั้งรูปแบบที่คงคำพูดทุกคำและรูปแบบที่ตัดคำฟุ่มเฟือยออก",
        "ระบุและซิงค์เวลาเสียงพูดกับข้อความ (Time-Aligned Alignment) ทั้งระดับคำและระดับหน่วยเสียง",
        "ตรวจสอบและแยกแยะผู้พูดหลายคน (Diarization) พร้อมระบุช่วงเวลาที่มีเสียงพูดซ้อนทับกัน",
        "จัดทำและตรวจสอบพจนานุกรมการออกเสียงเฉพาะทาง (Pronunciation Dictionary)",
        "จำแนกสภาพแวดล้อมที่มีเสียงรบกวนและวิเคราะห์อัตราส่วนสัญญาณต่อเสียงรบกวน (SNR)"
      ],
      illustrativeUseCases: [
        {
          title: "การประเมินระบบโทรศัพท์และการประชุมหลายฝ่าย",
          description: "ประเมินและวิเคราะห์ความแม่นยำของผลลัพธ์ Speech-to-Text จากบทสนทนาในระบบบริการลูกค้า รวมถึงสถานการณ์ที่มีเสียงรบกวนจากสภาพแวดล้อม",
          applicableFields: "โทรคมนาคม · แพลตฟอร์มประชุมออนไลน์ · คอลเซ็นเตอร์"
        },
        {
          title: "การปรับโมเดลเสียงให้รองรับสำเนียงท้องถิ่น",
          description: "วิเคราะห์ความแตกต่างของรูปแบบการออกเสียงในภาษาพูด เพื่อเพิ่มความแม่นยำของระบบ ASR ให้รองรับผู้ใช้งานจากหลากหลายภูมิภาคและกลุ่มประชากร",
          applicableFields: "ระบบเสียงในรถยนต์ · อุปกรณ์สมาร์ตโฮม · ผู้ช่วยเสียงบนมือถือ"
        }
      ],
      clientBenefits: [
        {
          title: "ความแม่นยำในการระบุขอบเขตหน่วยเสียง",
          detail: "ผู้เชี่ยวชาญด้านเสียงตรวจสอบและปรับแก้ขอบเขตของเสียงพูดในตำแหน่งที่ระบบอัตโนมัติมีโอกาสระบุเวลาได้คลาดเคลื่อน"
        },
        {
          title: "ลดอัตราความผิดพลาด WER",
          detail: "จัดเตรียมชุดข้อมูลอ้างอิงที่ผ่านการตรวจสอบอย่างละเอียด เพื่อสนับสนุนการพัฒนาโมเดลและลดอัตราความผิดพลาดในการรู้จำคำพูด"
        },
        {
          title: "รองรับคำศัพท์เฉพาะทาง",
          detail: "ช่วยให้ระบบรู้จำเสียงสามารถระบุคำศัพท์ทางเทคนิค ตัวย่อเฉพาะอุตสาหกรรม และชื่อผลิตภัณฑ์ได้อย่างถูกต้อง"
        }
      ]
    }
  },
  {
    id: "tts",
    slug: "tts",
    title: "TTS (Text-to-Speech)",
    shortSummary:
      "Synthetic voice quality evaluation, MOS benchmark testing, prosody calibration, and pronunciation lexicons for neural voice models.",
    overviewHeadline: "Synthetic Voice Quality Assessment & Lexicon Engineering",
    category: "Speech Technology",
    themeColor: "amber",
    domainBadge: "Neural Voice Evaluation & Calibration",
    technicalMetric: "4.82 MOS Benchmark · Pitch Contour & Prosody · G2P Validation",
    interactiveSpecs: [
      { label: "Subjective Auditing", value: "Native listener Mean Opinion Score (MOS) panels" },
      { label: "Prosody Calibration", value: "Pitch variance, rhythm & conversational warmth" },
      { label: "Phonetic Integrity", value: "Grapheme-to-Phoneme (G2P) error detection" },
      { label: "Cadence & Pacing", value: "Natural breath placement & micro-pause auditing" }
    ],
    image: image3,
    description:
      "End-to-end dataset engineering and subjective quality evaluation for neural voice synthesis. We conduct human subjective listening tests (Mean Opinion Score - MOS), prosody assessments, stress pattern auditing, and pronunciation dictionary curation to ensure expressive, natural-sounding synthetic speech.",
    scopeOfWork: [
      "Subjective Listening Tests & Mean Opinion Score (MOS) Evaluation",
      "Pronunciation Lexicon Creation & Grapheme-to-Phoneme (G2P) Auditing",
      "Prosody, Pitch Variation & Emotion Appropriateness Scoring",
      "Speech Corpus Quality Filtering for Studio Voice Model Training",
      "Synthetic Audio Artifact & Glitch Detection"
    ],
    illustrativeUseCases: [
      {
        title: "Brand Voice Persona Evaluation",
        description:
          "Evaluating synthesized brand voice prototypes across multiple emotional registers to maintain authentic corporate warmth and authority.",
        applicableFields: "Interactive Kiosks · Virtual Brand Avatars · Navigation Systems"
      },
      {
        title: "Long-Form Narration Calibration",
        description:
          "Auditing synthesized audio for listener fatigue, pause placement, breath naturalness, and rhythm consistency in extended text playback.",
        applicableFields: "Digital Publishing · E-Learning Courseware · Accessibility Tools"
      }
    ],
    clientBenefits: [
      {
        title: "Quantifiable Naturalness",
        detail:
          "Rigorous native speaker listening panels provide statistical validation of voice expressiveness and intelligibility."
      },
      {
        title: "Pronunciation Integrity",
        detail:
          "Eliminates jarring inflections and mispronunciations of regional proper nouns or foreign loanwords."
      },
      {
        title: "Demographic Alignment",
        detail:
          "Audited against target regional demographics to ensure genuine local acoustic acceptance."
      }
    ],
    th: {
      title: "บริการสังเคราะห์เสียงพูด TTS (Text-to-Speech)",
      shortSummary: "บริการประเมินคุณภาพเสียงสังเคราะห์ ทดสอบคะแนน MOS ปรับแต่งจังหวะและน้ำเสียง พร้อมจัดทำพจนานุกรมการออกเสียงสำหรับโมเดลสังเคราะห์เสียงด้วยโครงข่ายประสาทเทียม",
      overviewHeadline: "การประเมินคุณภาพเสียงสังเคราะห์และการพัฒนาคลังข้อมูลสำหรับระบบสังเคราะห์เสียงพูด",
      category: "เทคโนโลยีเสียงพูด",
      domainBadge: "การประเมินและปรับแต่งคุณภาพเสียงสังเคราะห์",
      technicalMetric: "เกณฑ์คะแนน 4.82 MOS · การออกเสียงและจังหวะบทสนทนา · การตรวจสอบ G2P",
      interactiveSpecs: [
        {
          label: "การประเมินคุณภาพเสียง",
          value: "ประเมินคะแนน MOS โดยคณะผู้ฟังที่เป็นเจ้าของภาษา"
        },
        {
          label: "การปรับแต่งน้ำเสียงและวรรณยุกต์",
          value: "ประเมินระดับเสียง จังหวะการพูด และความนุ่มนวลของน้ำเสียง"
        },
        {
          label: "ความถูกต้องในการออกเสียง",
          value: "ตรวจสอบข้อผิดพลาดในการแปลงตัวอักษรเป็นหน่วยเสียง (Grapheme-to-Phoneme: G2P)"
        },
        {
          label: "จังหวะการพูดและการหยุดพัก",
          value: "ตรวจสอบตำแหน่งการหยุดหายใจและการเว้นจังหวะให้เป็นธรรมชาติ"
        }
      ],
      description: "บริการจัดเตรียมชุดข้อมูลและประเมินคุณภาพเชิงลึกสำหรับระบบสังเคราะห์เสียงพูดด้วยโครงข่ายประสาทเทียม (Neural Voice) ครอบคลุมการทดสอบและประเมินคุณภาพเสียงโดยผู้ฟัง (Mean Opinion Score - MOS) การตรวจสอบการออกเสียง วรรณยุกต์ การเน้นเสียง และพจนานุกรมการออกเสียง เพื่อพัฒนาเสียงสังเคราะห์ที่มีความเป็นธรรมชาติ ถ่ายทอดอารมณ์ได้เหมาะสม และตอบสนองต่อบริบทการใช้งาน",
      scopeOfWork: [
        "ทดสอบการฟังและประเมินคุณภาพเสียงด้วยคะแนน Mean Opinion Score (MOS)",
        "จัดทำพจนานุกรมการออกเสียงและตรวจสอบกระบวนการแปลงตัวอักษรเป็นเสียง (G2P)",
        "ประเมินความถูกต้องของวรรณยุกต์ ระดับเสียง และการถ่ายทอดอารมณ์",
        "ตรวจสอบคุณภาพชุดข้อมูลเสียงพูดสำหรับใช้ฝึกสอนโมเดลเสียงจากสตูดิโอ",
        "ตรวจจับความผิดปกติของเสียงสังเคราะห์ (Audio Artifacts) และเสียงขาดช่วง"
      ],
      illustrativeUseCases: [
        {
          title: "การประเมินเอกลักษณ์เสียงของแบรนด์",
          description: "ประเมินเสียงสังเคราะห์ต้นแบบของแบรนด์ในหลากหลายรูปแบบการถ่ายทอดอารมณ์ เพื่อรักษาเอกลักษณ์ ความนุ่มนวล และความน่าเชื่อถือของเสียงองค์กร",
          applicableFields: "ตู้คีออสก์แบบโต้ตอบ · อวตารเสมือนของแบรนด์ · ระบบนำทาง"
        },
        {
          title: "การปรับแต่งเสียงบรรยายเนื้อหาขนาดยาว",
          description: "ตรวจสอบคุณภาพเสียงสังเคราะห์สำหรับเนื้อหาที่ยาวต่อเนื่อง โดยคำนึงถึงความสบายในการรับฟัง การเว้นจังหวะหายใจ และความสม่ำเสมอของจังหวะการอ่าน",
          applicableFields: "สิ่งพิมพ์ดิจิทัล · บทเรียนอีเลิร์นนิง · เครื่องมือช่วยเหลือผู้พิการ"
        }
      ],
      clientBenefits: [
        {
          title: "ความเป็นธรรมชาติที่สามารถวัดผลได้",
          detail: "การประเมินโดยคณะผู้ฟังเจ้าของภาษาช่วยให้ได้ผลการทดสอบเชิงสถิติที่ตรวจสอบได้ ทั้งด้านความเป็นธรรมชาติและความชัดเจนของเสียง"
        },
        {
          title: "ความถูกต้องในการออกเสียง",
          detail: "ลดปัญหาการออกเสียงผิด การขึ้นลงของน้ำเสียงที่ไม่เป็นธรรมชาติ และการออกเสียงคำเฉพาะท้องถิ่นหรือคำยืมจากภาษาต่างประเทศที่คลาดเคลื่อน"
        },
        {
          title: "สอดคล้องกับกลุ่มผู้ใช้งานเป้าหมาย",
          detail: "ทดสอบและตรวจสอบคุณภาพเสียงกับกลุ่มผู้ฟังในแต่ละภูมิภาค เพื่อให้เสียงสังเคราะห์เหมาะสมกับภาษาและเป็นที่ยอมรับของผู้ใช้งาน"
        }
      ]
    }
  },
  {
    id: "data-collection",
    slug: "data-collection",
    title: "Data Collection",
    shortSummary:
      "Structured speech, text, audio, and multimodal data collection and annotation pipelines to fuel machine learning and AI development.",
    overviewHeadline: "High-Hygiene Data Collection & Multi-Tier Annotation Pipelines",
    category: "AI Data Solutions",
    themeColor: "teal",
    domainBadge: "Structured AI Ground-Truth Datasets",
    technicalMetric: "99.1% Inter-Annotator Agreement · Clean Provenance · Multi-Modal Schemas",
    interactiveSpecs: [
      { label: "Corpus Acquisition", value: "Field & studio speech, multi-turn dialogues" },
      { label: "Annotation Schemas", value: "NER, intent classification, semantic segmentation" },
      { label: "Agreement Metrics", value: "Cohen's Kappa & multi-tier consensus arbitration" },
      { label: "Safety & Privacy", value: "Verified participant consent & strict PII scrubbing" }
    ],
    image: image4,
    description:
      "Targeted data collection and annotation workflows designed to supply machine learning models with verified ground-truth data. We coordinate field and studio speech corpus collection, conversational dialogue gathering, domain-specific text datasets, and multi-tier labeling under rigorous quality assurance schemas.",
    scopeOfWork: [
      "Custom Speech Audio Collection (Multi-Speaker, Varied Environments & Dialects)",
      "Conversational Dialogue Gathering & Multi-Turn Prompt-Response Pairs",
      "Text Classification, Named Entity Recognition (NER) & Intent Tagging",
      "Computer Vision & Multimodal Dataset Collection & Annotation",
      "Golden Benchmark Dataset Curation & Edge Case Validation"
    ],
    illustrativeUseCases: [
      {
        title: "Acoustic Speech Dataset Collection",
        description:
          "Collecting multi-device audio recordings across native speakers in quiet and real-world noisy conditions for acoustic model training.",
        applicableFields: "Voice Assistants · Automotive Voice Control · Smart Hardware"
      },
      {
        title: "Domain-Specific Text & Intent Tagging",
        description:
          "Gathering and annotating real-world customer inquiries to train intent classification models for enterprise virtual assistants.",
        applicableFields: "Customer Support AI · Enterprise Search · Financial Services"
      }
    ],
    clientBenefits: [
      {
        title: "Strict Demographic & Schema Adherence",
        detail:
          "Datasets are curated according to precise speaker demographics, microphone types, and labeling taxonomies."
      },
      {
        title: "High Inter-Annotator Agreement (IAA)",
        detail:
          "Multi-tier review protocols ensure reproducible, high-confidence annotations across large volumes."
      },
      {
        title: "Intellectual Property Confidentiality",
        detail:
          "Clean-chain data collection protocols with verified participant consent and strict non-disclosure security."
      }
    ],
    th: {
      title: "บริการรวบรวมชุดข้อมูล AI (Data Collection)",
      shortSummary: "บริการรวบรวมและกำกับข้อมูลเสียงพูด ข้อความ และข้อมูลหลายรูปแบบ (Multimodal) อย่างเป็นระบบ เพื่อสนับสนุนการวิจัยและพัฒนาเทคโนโลยีปัญญาประดิษฐ์",
      overviewHeadline: "การรวบรวมชุดข้อมูลคุณภาพสูงและกระบวนการกำกับข้อมูลอย่างเป็นระบบหลายระดับ",
      category: "โซลูชันข้อมูล AI",
      domainBadge: "ชุดข้อมูลอ้างอิงคุณภาพสูงสำหรับ AI (Ground-Truth)",
      technicalMetric: "ความสอดคล้องของผู้ตรวจ 99.1% · ตรวจสอบที่มาของข้อมูลได้ · รองรับสกีมามัลติโมดัล",
      interactiveSpecs: [
        {
          label: "การรวบรวมชุดข้อมูล",
          value: "ข้อมูลเสียงพูดจากภาคสนามและสตูดิโอ รวมถึงบทสนทนาโต้ตอบหลายรอบ"
        },
        {
          label: "รูปแบบการกำกับข้อมูล",
          value: "NER, การจำแนกเจตนา, การแบ่งส่วนข้อมูลตามความหมาย"
        },
        {
          label: "ตัวชี้วัดความสอดคล้อง",
          value: "Cohen's Kappa และกระบวนการหาข้อสรุปร่วมกันจากผู้ตรวจหลายระดับ"
        },
        {
          label: "ความปลอดภัยและการคุ้มครองข้อมูลส่วนบุคคล",
          value: "ได้รับความยินยอมอย่างถูกต้องและปกปิดข้อมูลส่วนบุคคล PII อย่างเข้มงวด"
        }
      ],
      description: "บริการรวบรวมและกำกับข้อมูลที่ออกแบบมาเพื่อจัดเตรียมชุดข้อมูลอ้างอิงที่ผ่านการตรวจสอบและยืนยันความถูกต้อง (Ground-Truth) สำหรับการพัฒนาโมเดล Machine Learning ครอบคลุมการบันทึกเสียงพูดทั้งในภาคสนามและสตูดิโอ การรวบรวมบทสนทนาโต้ตอบ การจัดเตรียมชุดข้อมูลข้อความเฉพาะทาง และการกำกับข้อมูลหลายระดับ ภายใต้มาตรฐานการตรวจสอบและควบคุมคุณภาพอย่างเข้มงวด",
      scopeOfWork: [
        "รวบรวมข้อมูลเสียงพูดตามข้อกำหนดเฉพาะของโครงการ โดยครอบคลุมผู้พูดที่หลากหลาย สภาพแวดล้อม และสำเนียงที่แตกต่างกัน",
        "รวบรวมบทสนทนาและชุดข้อมูลคำสั่ง-คำตอบ (Prompt-Response Pairs) แบบหลายรอบ",
        "จัดหมวดหมู่ข้อความ ตรวจจับและระบุชื่อเฉพาะ (NER) พร้อมกำกับเจตนาของข้อความ (Intent Tagging)",
        "รวบรวมและกำกับชุดข้อมูลด้าน Computer Vision และข้อมูลหลายรูปแบบ (Multimodal)",
        "จัดเตรียมชุดข้อมูลมาตรฐานสำหรับการประเมินผล (Golden Benchmark) และข้อมูลสำหรับทดสอบกรณีขอบเขต (Edge Cases)"
      ],
      illustrativeUseCases: [
        {
          title: "การรวบรวมชุดข้อมูลเสียงสำหรับ AI",
          description: "บันทึกเสียงโดยผู้พูดเจ้าของภาษาจากอุปกรณ์ที่หลากหลาย ทั้งในห้องบันทึกเสียงที่ควบคุมสภาพแวดล้อมและสถานที่ใช้งานจริงที่มีเสียงรบกวน เพื่อใช้ในการฝึกสอนโมเดลเสียง",
          applicableFields: "ผู้ช่วยสั่งงานด้วยเสียง · ระบบสั่งการด้วยเสียงในรถยนต์ · อุปกรณ์อัจฉริยะ"
        },
        {
          title: "การกำกับข้อมูลข้อความและเจตนาตามประเภทธุรกิจ",
          description: "รวบรวมและกำกับคำถามจากผู้ใช้งานจริง เพื่อใช้ฝึกสอนโมเดล AI ให้สามารถจำแนกเจตนาและตอบสนองต่อความต้องการของผู้ใช้งานผ่านระบบผู้ช่วยเสมือนขององค์กร",
          applicableFields: "AI บริการลูกค้า · ระบบค้นหาข้อมูลระดับองค์กร · ภาคการเงิน"
        }
      ],
      clientBenefits: [
        {
          title: "ตรงตามกลุ่มประชากรและโครงสร้างข้อมูลที่กำหนด",
          detail: "คัดเลือกและจัดเตรียมชุดข้อมูลตามกลุ่มประชากรของผู้พูด ประเภทไมโครโฟน และรูปแบบการกำกับข้อมูลอย่างแม่นยำ"
        },
        {
          title: "ความสอดคล้องของผู้ตรวจในระดับสูง (IAA)",
          detail: "กระบวนการตรวจสอบหลายระดับช่วยให้มั่นใจว่าข้อมูลมีความถูกต้อง สม่ำเสมอ และสามารถรักษามาตรฐานคุณภาพได้แม้ในโครงการขนาดใหญ่"
        },
        {
          title: "การคุ้มครองข้อมูลและทรัพย์สินทางปัญญา",
          detail: "ดำเนินการรวบรวมข้อมูลโดยมีเอกสารยินยอมจากผู้เข้าร่วมอย่างถูกต้อง พร้อมรักษาความลับของข้อมูลและปฏิบัติตามข้อกำหนด NDA อย่างเคร่งครัด"
        }
      ]
    }
  },
  {
    id: "video-service",
    slug: "video-service",
    title: "Video Service",
    shortSummary:
      "Comprehensive video editing, post-production, motion graphics, product demo videos, and multilingual subtitling for digital media.",
    overviewHeadline: "High-Engagement Video Production, Post-Editing & Multilingual Subtitling",
    category: "Media Production",
    themeColor: "rose",
    domainBadge: "Digital Media Post-Production & Subtitling",
    technicalMetric: "SMPTE Broadcast Standards · Subtitle Sync ±20ms · 4K 60fps Masters",
    interactiveSpecs: [
      { label: "Post-Production", value: "NLE precision cut, color grading & audio mastering" },
      { label: "Motion Graphics", value: "UI screen capture zoom-ins & animated callouts" },
      { label: "Timed Subtitling", value: "Burn-in & closed-caption exports (SRT, VTT, CEA)" },
      { label: "Multi-Platform Cuts", value: "16:9 widescreen, 9:16 vertical & 1:1 square" }
    ],
    image: image5,
    description:
      "End-to-end digital video production and post-production editing services. We create polished product demos, dynamic motion graphics, localized marketing cutdowns, and synchronized multilingual subtitles for technology companies and creative digital brands.",
    scopeOfWork: [
      "Post-Production Video Assembly, Color Grading & Sound Polish",
      "Motion Graphics, Title Cards, Lower Thirds & Animated Callouts",
      "Software UI Screen Capture Polishing & Product Demo Walkthroughs",
      "Multilingual Subtitle Burn-in & Time-Aligned Captions (SRT/VTT)",
      "Multi-Format Aspect Ratio Optimization (16:9, 9:16, 1:1, 4:5)"
    ],
    illustrativeUseCases: [
      {
        title: "Software Product Demo Walkthrough",
        description:
          "Producing crisp, dynamic walkthrough videos demonstrating application features with zoom-ins, animated callouts, and clean voice sync.",
        applicableFields: "Software Startups · Enterprise SaaS · Product Marketing"
      },
      {
        title: "Localized Multilingual Video Campaigns",
        description:
          "Re-cutting and subtitling brand video campaigns for regional international distribution across digital channels.",
        applicableFields: "Digital Marketing Agencies · Global Brands · E-Learning"
      }
    ],
    clientBenefits: [
      {
        title: "Broadcast-Ready Visual Polish",
        detail:
          "Clean pacing, color grading, and modern motion graphics tailored for maximum engagement."
      },
      {
        title: "Seamless Linguistic Integration",
        detail:
          "Direct collaboration with native translation specialists ensures flawless subtitle timing and phrasing."
      },
      {
        title: "Cross-Platform Export Standards",
        detail:
          "Delivered formatted and compressed for immediate deployment on web, mobile, and social platforms."
      }
    ],
    th: {
      title: "บริการผลิตและตัดต่อวิดีโอ (Video Service)",
      shortSummary: "บริการผลิตและตัดต่อวิดีโอครบวงจร ครอบคลุมงาน Post-Production โมชันกราฟิก วิดีโอสาธิตผลิตภัณฑ์ และการจัดทำคำบรรยายหลายภาษาสำหรับสื่อดิจิทัล",
      overviewHeadline: "บริการผลิตวิดีโอระดับมืออาชีพ ตัดต่อคุณภาพสูง และจัดทำคำบรรยายหลายภาษา",
      category: "การผลิตและตัดต่อสื่อดิจิทัล",
      domainBadge: "การผลิตสื่อดิจิทัลและการจัดทำคำบรรยาย",
      technicalMetric: "มาตรฐานบรอดคาสต์ SMPTE · ซิงค์เวลาคำบรรยาย ±15ms · มาสเตอร์ 4K 60fps",
      interactiveSpecs: [
        {
          label: "การผลิตและปรับแต่งวิดีโอหลังการถ่ายทำ",
          value: "ตัดต่อวิดีโอด้วยระบบ NLE ปรับแต่งสี และมาสเตอร์เสียง"
        },
        {
          label: "โมชันกราฟิก",
          value: "สร้างภาพเคลื่อนไหวเน้นรายละเอียดหน้าจอ UI และกราฟิกชี้ตำแหน่ง"
        },
        {
          label: "การซิงค์คำบรรยาย",
          value: "ฝังคำบรรยายลงในวิดีโอและส่งออกไฟล์คำบรรยาย (SRT, VTT)"
        },
        {
          label: "การปรับสัดส่วนวิดีโอสำหรับหลายแพลตฟอร์ม",
          value: "แนวนอน 16:9 แนวตั้ง 9:16 และสี่เหลี่ยมจัตุรัส 1:1"
        }
      ],
      description: "บริการผลิตและตัดต่อวิดีโอดิจิทัลแบบครบวงจร ครอบคลุมการสร้างวิดีโอสาธิตผลิตภัณฑ์ งานโมชันกราฟิก วิดีโอการตลาดที่ปรับให้เหมาะกับแต่ละภูมิภาค และการจัดทำคำบรรยายหลายภาษาที่ซิงค์กับเสียงพูดอย่างแม่นยำ รองรับความต้องการของบริษัทเทคโนโลยีและแบรนด์ดิจิทัลระดับสากล",
      scopeOfWork: [
        "ตัดต่อวิดีโอ ปรับแต่งสี ปรับคุณภาพเสียง และจัดทำไฟล์วิดีโอฉบับสมบูรณ์",
        "สร้างโมชันกราฟิก ไตเติลการ์ด กราฟิกแสดงชื่อผู้พูด (Lower Thirds) และกราฟิกชี้ตำแหน่ง",
        "บันทึกและปรับแต่งภาพหน้าจอซอฟต์แวร์ UI สำหรับวิดีโอสาธิตผลิตภัณฑ์",
        "จัดทำคำบรรยายหลายภาษา ฝังคำบรรยายลงในวิดีโอ และส่งออกไฟล์คำบรรยายที่ซิงค์เวลาแล้ว (SRT/VTT)",
        "ปรับสัดส่วนภาพให้เหมาะสมกับแพลตฟอร์มโซเชียลมีเดียแต่ละประเภท (16:9, 9:16, 1:1, 4:5)"
      ],
      illustrativeUseCases: [
        {
          title: "วิดีโอสาธิตซอฟต์แวร์และผลิตภัณฑ์ (Demo Walkthrough)",
          description: "ผลิตวิดีโอแนะนำการใช้งานฟังก์ชันต่าง ๆ ของซอฟต์แวร์และแอปพลิเคชัน พร้อมภาพขยายจุดสำคัญ กราฟิกชี้ตำแหน่ง และเสียงบรรยายที่สอดคล้องกับเนื้อหา",
          applicableFields: "สตาร์ทอัพซอฟต์แวร์ · Enterprise SaaS · การตลาดผลิตภัณฑ์"
        },
        {
          title: "การผลิตวิดีโอแคมเปญหลายภาษาสำหรับตลาดต่างประเทศ",
          description: "ผลิตและปรับแต่งวิดีโอประชาสัมพันธ์แบรนด์ พร้อมจัดทำคำบรรยายให้เหมาะสมกับภาษาและกลุ่มเป้าหมายในแต่ละประเทศ เพื่อเผยแพร่ผ่านช่องทางดิจิทัล",
          applicableFields: "เอเจนซีการตลาดดิจิทัล · แบรนด์ระดับโลก · แพลตฟอร์มอีเลิร์นนิง"
        }
      ],
      clientBenefits: [
        {
          title: "คุณภาพระดับมาตรฐานงานบรอดคาสต์ (Broadcast-Ready)",
          detail: "การตัดต่อที่กระชับ การปรับแต่งสีอย่างมืออาชีพ และโมชันกราฟิกที่ทันสมัย ช่วยยกระดับคุณภาพและเพิ่มความน่าสนใจให้กับวิดีโอ"
        },
        {
          title: "ผสานงานด้านภาษาได้อย่างไร้รอยต่อ",
          detail: "ทำงานร่วมกับนักแปลเจ้าของภาษาโดยตรง เพื่อให้ได้คำบรรยายที่ถูกต้อง สละสลวย และซิงค์กับเสียงพูดอย่างแม่นยำ"
        },
        {
          title: "ไฟล์พร้อมใช้งานบนทุกแพลตฟอร์ม",
          detail: "ส่งมอบไฟล์วิดีโอที่ผ่านการปรับรูปแบบและบีบอัดตามข้อกำหนด พร้อมนำไปใช้งานบนเว็บไซต์ แอปพลิเคชัน และโซเชียลมีเดีย"
        }
      ]
    }
  }
];
