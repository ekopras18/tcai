export interface TestimonialItem {
  id: string;
  serviceId: "asr" | "translate" | "tts" | "data-collection" | "video-service";
  serviceLabel: string;
  clientOrganization: string;
  clientIndustry: string;
  partnerType: string;
  author: {
    name: string;
    role: string;
    location: string;
  };
  quote: string;
  challenge: string;
  solution: string;
  keyMetric: {
    value: string;
    label: string;
    detail: string;
  };
  additionalMetrics: {
    label: string;
    value: string;
  }[];
  themeColor: "indigo" | "violet" | "amber" | "teal" | "rose";
  th?: {
    serviceLabel: string;
    partnerType: string;
    clientIndustry: string;
    authorRole: string;
    quote: string;
    challenge: string;
    solution: string;
    keyMetric: {
      value: string;
      label: string;
      detail: string;
    };
    additionalMetrics: {
      label: string;
      value: string;
    }[];
  };
}

export const TESTIMONIALS_DATA: TestimonialItem[] = [
  {
    id: "testimonial-asr",
    serviceId: "asr",
    serviceLabel: "Automated Speech Recognition (ASR)",
    clientOrganization: "VoxPulse Telephony AI",
    clientIndustry: "Cloud Contact Centers & Conversational IVR",
    partnerType: "Speech AI Architecture Partner",
    author: {
      name: "Marcus Vance",
      role: "VP of Acoustic Engineering",
      location: "Singapore & Jakarta"
    },
    quote:
      "TCAI delivered clean, phonetically timestamped audio corpora across dense regional dialects that directly reduced our production WER by 32%. Their acoustic team understands telephony bandwidth cutoffs, 8kHz downsampling, and spontaneous conversational fillers better than any generic vendor we have worked with.",
    challenge:
      "High Word Error Rate (WER > 24%) on conversational Indonesian and mixed-code dialects over low-bitrate VoIP lines.",
    solution:
      "Provisioned 1,200+ hours of time-aligned acoustic corpora with custom lexical normalizations, hesitation tokens, and dual-channel speech separation.",
    keyMetric: {
      value: "-32%",
      label: "Production WER Reduction",
      detail: "Drop in Word Error Rate across mixed regional accents"
    },
    additionalMetrics: [
      { label: "Corpus Volume", value: "1,200+ hrs" },
      { label: "Timestamp Precision", value: "<15ms drift" },
      { label: "Lexical Normalization", value: "100% audited" }
    ],
    themeColor: "violet",
    th: {
      serviceLabel: "บริการรู้จำเสียงพูด ASR (Speech Recognition)",
      partnerType: "พันธมิตรด้านเทคโนโลยี Speech AI",
      clientIndustry: "ศูนย์บริการลูกค้าบนระบบคลาวด์และระบบ IVR",
      authorRole: "รองประธานฝ่ายวิศวกรรมเสียง",
      quote: "TCAI ส่งมอบชุดข้อมูลเสียงพร้อม Timecode ระดับหน่วยเสียง (Phonetic) ที่มีความแม่นยำสูง ครอบคลุมสำเนียงท้องถิ่นที่หลากหลาย ซึ่งช่วยลดอัตราความผิดพลาดในการรู้จำคำพูด (WER) ของระบบที่ใช้งานจริงลงได้ถึง 32% ทีมงานด้านเสียงของ TCAI ยังมีความเชี่ยวชาญในการจัดการข้อจำกัดด้านคุณภาพเสียงจากระบบโทรศัพท์และการลดเสียงรบกวนได้อย่างยอดเยี่ยม",
      challenge: "ระบบรู้จำเสียงพูดมีอัตราความผิดพลาดของคำ (WER) สูงกว่า 24% โดยเฉพาะการสนทนาที่มีสำเนียงท้องถิ่น การใช้หลายภาษาปะปนกัน และการสื่อสารผ่านระบบ VoIP ที่มีคุณภาพสัญญาณต่ำ",
      solution: "จัดเตรียมชุดข้อมูลเสียงสำหรับฝึกสอน AI ที่ซิงค์เวลากว่า 1,200 ชั่วโมง พร้อมปรับมาตรฐานคำศัพท์และแยกช่องสัญญาณเสียงระหว่างผู้สนทนาทั้งสองฝ่าย",
      keyMetric: {
        value: "-32%",
        label: "ลดอัตราความผิดพลาดในการรู้จำคำพูด (WER)",
        detail: "ลดอัตราความผิดพลาดของคำพูดได้อย่างชัดเจนในกลุ่มสำเนียงท้องถิ่น"
      },
      additionalMetrics: [
        {
          label: "ปริมาณชุดข้อมูลเสียง",
          value: "1,200+ ชม."
        },
        {
          label: "ความคลาดเคลื่อนของ Timecode",
          value: "<15ms drift"
        },
        {
          label: "การตรวจสอบมาตรฐานคำศัพท์",
          value: "100%"
        }
      ]
    }
  },
  {
    id: "testimonial-translate",
    serviceId: "translate",
    serviceLabel: "Human Translation & Localization",
    clientOrganization: "OmniLingua Enterprise Cloud",
    clientIndustry: "Cross-Border B2B SaaS & Developer Infrastructure",
    partnerType: "Global Localization Partner",
    author: {
      name: "Dr. Elena Rostova",
      role: "Head of Internationalization (i18n)",
      location: "San Francisco & Berlin"
    },
    quote:
      "Localizing our technical documentation and developer consoles across 14 Asian language pairs required absolute register discipline. TCAI's native linguists maintained a 99.4% termbase consistency while respecting stringent UI string constraints. They integrate natively with our XLIFF pipelines.",
    challenge:
      "Inconsistent API documentation and truncated UI button strings across Southeast Asian and East Asian language variants.",
    solution:
      "Synchronized custom Translation Memories (TM), strict character-budget constraints, and native two-stage TEP (Translate, Edit, Proofread) review protocols.",
    keyMetric: {
      value: "99.4%",
      label: "Termbase Consistency",
      detail: "Audited against central glossary across 14 locale branches"
    },
    additionalMetrics: [
      { label: "Language Pairs", value: "14 Locales" },
      { label: "String Length Compliance", value: "100%" },
      { label: "Pipeline Turnaround", value: "48h Sprint SLA" }
    ],
    themeColor: "indigo",
    th: {
        serviceLabel: "บริการแปลภาษาและปรับเนื้อหาให้เหมาะกับท้องถิ่น (Translate)",
        partnerType: "พันธมิตรด้านการแปลภาษาและปรับเนื้อหาสำหรับตลาดสากล",
        clientIndustry: "ธุรกิจ B2B SaaS ระหว่างประเทศและแพลตฟอร์มสำหรับนักพัฒนา",
        authorRole: "หัวหน้าฝ่ายการปรับเนื้อหาสำหรับตลาดสากล (i18n)",
        quote: "การแปลเอกสารทางเทคนิคและหน้าจอสำหรับนักพัฒนาของเราใน 14 คู่ภาษาเอเชีย จำเป็นต้องอาศัยความถูกต้องและความสม่ำเสมอของคำศัพท์เฉพาะทางเป็นอย่างมาก นักภาษาศาสตร์ของ TCAI สามารถรักษาความสม่ำเสมอของคำศัพท์ได้สูงถึง 99.4% พร้อมปรับความยาวข้อความบน UI ให้เหมาะสมกับพื้นที่ที่กำหนดได้อย่างแม่นยำ",
        challenge: "เอกสาร API มีการใช้คำศัพท์ไม่สอดคล้องกัน และข้อความบนปุ่ม UI มีความยาวเกินพื้นที่ที่กำหนดเมื่อปรับเป็นภาษาต่าง ๆ ในภูมิภาคเอเชีย",
        solution: "นำฐานข้อมูลความจำการแปล (TM) มาใช้ร่วมกับการควบคุมความยาวข้อความตามข้อจำกัดของ UI พร้อมดำเนินกระบวนการ TEP (แปล ตรวจแก้ และพิสูจน์อักษร) โดยผู้เชี่ยวชาญเจ้าของภาษา",
        keyMetric: {
          value: "99.4%",
          label: "ความสม่ำเสมอของคำศัพท์",
          detail: "ตรวจสอบความถูกต้องเทียบกับอภิธานศัพท์กลางใน 14 คู่ภาษา"
        },
        additionalMetrics: [
          {
            label: "คู่ภาษาที่รองรับ",
            value: "14 ภาษา"
          },
          {
            label: "ความเหมาะสมของความยาวข้อความ UI",
            value: "100%"
          },
          {
            label: "ระยะเวลาส่งมอบงาน",
            value: "รอบสปรินต์ 48 ชม."
          }
        ]
      }
  },
  {
    id: "testimonial-tts",
    serviceId: "tts",
    serviceLabel: "Text-to-Speech (TTS) Voice Synthesis",
    clientOrganization: "AuraVoice Interactive",
    clientIndustry: "Conversational Automotive & Smart Home Assistants",
    partnerType: "Synthetic Voice AI Client",
    author: {
      name: "Kenji Takahashi",
      role: "Lead Speech Synthesis Researcher",
      location: "Tokyo & Bangkok"
    },
    quote:
      "Building expressive, conversational neural voices requires pristine phoneme coverage and natural prosodic cadence. TCAI supplied custom SSML prompt tuning, studio-grade 48kHz acoustic captures, and phoneme-balanced scripts that yielded an exceptional 4.84 Mean Opinion Score (MOS) in user trials.",
    challenge:
      "Synthetic voices sounding robotic and fatigued during lengthy interactive in-car navigation dialogues.",
    solution:
      "Acoustic script design featuring emotional modulation, breath markers, dynamic pitch contouring, and strict 24-bit/48kHz soundproof studio mastering.",
    keyMetric: {
      value: "4.84 / 5.0",
      label: "Mean Opinion Score (MOS)",
      detail: "Double-blind subjective naturalness rating in user testing"
    },
    additionalMetrics: [
      { label: "Acoustic Sample Rate", value: "48kHz / 24-bit" },
      { label: "Phoneme Balance", value: "Full IPA Coverage" },
      { label: "Prosody Latency", value: "<120ms streaming" }
    ],
    themeColor: "amber",
    th: {
        serviceLabel: "บริการสังเคราะห์เสียงพูด TTS (Voice Synthesis)",
        partnerType: "พันธมิตรด้านเทคโนโลยีเสียงสังเคราะห์ AI",
        clientIndustry: "ระบบสั่งงานด้วยเสียงในรถยนต์และอุปกรณ์สมาร์ตโฮม",
        authorRole: "หัวหน้าทีมวิจัยด้านการสังเคราะห์เสียงพูด",
        quote: "การพัฒนาเสียงสังเคราะห์ที่ฟังดูเป็นธรรมชาติและสามารถถ่ายทอดอารมณ์ได้อย่างเหมาะสม จำเป็นต้องอาศัยข้อมูลเสียงที่มีคุณภาพสูง ทั้งในด้านการออกเสียง จังหวะการพูด และน้ำเสียง TCAI ช่วยปรับแต่งพรอมต์ SSML และจัดเตรียมไฟล์บันทึกเสียงจากสตูดิโอคุณภาพสูงที่ 48kHz จนได้คะแนนความเป็นธรรมชาติของเสียง (MOS) สูงถึง 4.84 จากการทดสอบกับผู้ใช้งานจริง",
        challenge: "เสียงสังเคราะห์ขาดความเป็นธรรมชาติ มีลักษณะคล้ายเสียงหุ่นยนต์ และทำให้ผู้ฟังรู้สึกล้าเมื่อต้องใช้งานระบบสนทนาเป็นเวลานาน",
        solution: "ออกแบบสคริปต์เสียงโดยคำนึงถึงการถ่ายทอดอารมณ์ การหยุดพักหายใจ การปรับระดับเสียงและจังหวะการพูดให้เป็นธรรมชาติ พร้อมจัดทำไฟล์เสียงคุณภาพสูงระดับ 24-bit/48kHz จากสตูดิโอบันทึกเสียง",
        keyMetric: {
          value: "4.84 / 5.0",
          label: "คะแนนความเป็นธรรมชาติของเสียง (MOS)",
          detail: "ประเมินความเป็นธรรมชาติของเสียงแบบ Double-blind จากการทดสอบกับผู้ใช้งาน"
        },
        additionalMetrics: [
          {
            label: "คุณภาพไฟล์เสียง",
            value: "48kHz / 24-bit"
          },
          {
            label: "ความครอบคลุมด้านการออกเสียง",
            value: "IPA ครบถ้วน"
          },
          {
            label: "ความหน่วงในการส่งสัญญาณเสียง",
            value: "<120ms"
          }
        ]
      }
  },
  {
    id: "testimonial-data-collection",
    serviceId: "data-collection",
    serviceLabel: "AI Data Collection & Annotation",
    clientOrganization: "CogniSphere AI Labs",
    clientIndustry: "Foundational LLM & Multimodal AI Research",
    partnerType: "Generative AI Training Partner",
    author: {
      name: "Soraya Damayanti, Ph.D.",
      role: "Director of Multilingual AI Datasets",
      location: "Jakarta & Melbourne"
    },
    quote:
      "For our regional foundational model pre-training, raw web scrape data was simply too noisy. TCAI managed ethically sourced, multi-demographic data collection across 30+ provinces with 99.2% Inter-Annotator Agreement (IAA) and rigorous PII anonymization. They are our go-to data pipeline partner.",
    challenge:
      "Severe demographic bias and hallucination-inducing toxicity in untrusted public web crawls for regional languages.",
    solution:
      "Recruited and verified 4,000+ native speakers for balanced multi-turn dialogue collection, intent labeling, and full ISO-compliant PII de-identification.",
    keyMetric: {
      value: "99.2%",
      label: "Inter-Annotator Agreement",
      detail: "Cohen's Kappa score across dual-annotated evaluation sets"
    },
    additionalMetrics: [
      { label: "Contributor Reach", value: "4,000+ Participants" },
      { label: "PII Scrubbing", value: "100% Anonymized" },
      { label: "Validation Batches", value: "Daily QA Loops" }
    ],
    themeColor: "teal",
    th: {
        serviceLabel: "บริการรวบรวมและกำกับชุดข้อมูล AI (Data Collection)",
        partnerType: "พันธมิตรด้านการจัดเตรียมข้อมูลสำหรับฝึกสอน Generative AI",
        clientIndustry: "การวิจัยและพัฒนาโมเดลภาษาขนาดใหญ่ (LLM) และ Multimodal AI",
        authorRole: "ผู้อำนวยการฝ่ายชุดข้อมูล AI หลายภาษา",
        quote: "การพัฒนาโมเดลพื้นฐาน AI สำหรับตลาดในภูมิภาคจำเป็นต้องอาศัยชุดข้อมูลที่มีคุณภาพและครอบคลุมความหลากหลายของประชากร ข้อมูลที่รวบรวมจากเว็บไซต์สาธารณะเพียงอย่างเดียวอาจมีข้อจำกัดด้านคุณภาพและความถูกต้อง TCAI จึงเข้ามาบริหารจัดการการรวบรวมข้อมูลจากกลุ่มตัวอย่างในกว่า 30 จังหวัด พร้อมควบคุมคุณภาพการกำกับข้อมูลให้มีความสอดคล้องสูงถึง 99.2% และให้ความสำคัญกับการปกป้องข้อมูลส่วนบุคคลอย่างรัดกุม",
        challenge: "ข้อมูลที่รวบรวมจากเว็บไซต์สาธารณะอาจมีอคติ ข้อมูลที่ไม่เหมาะสม และข้อจำกัดด้านความหลากหลาย ซึ่งอาจส่งผลให้โมเดล AI สร้างคำตอบที่คลาดเคลื่อนหรือไม่มีความน่าเชื่อถือ",
        solution: "คัดเลือกเจ้าของภาษามากกว่า 4,000 คน เพื่อรวบรวมข้อมูลบทสนทนา จัดหมวดหมู่และกำกับเจตนาของผู้พูด (Intent) พร้อมตรวจสอบและปกปิดข้อมูลส่วนบุคคล (PII) ตามมาตรฐานที่กำหนด",
        keyMetric: {
          value: "99.2%",
          label: "ความสอดคล้องในการกำกับข้อมูล (IAA)",
          detail: "ประเมินด้วยคะแนน Cohen's Kappa จากชุดข้อมูลที่ผ่านการตรวจสอบโดยผู้ตรวจสองคน"
        },
        additionalMetrics: [
          {
            label: "จำนวนผู้เข้าร่วมโครงการ",
            value: "4,000+ คน"
          },
          {
            label: "การปกปิดข้อมูลส่วนบุคคล (PII)",
            value: "100%"
          },
          {
            label: "รอบการตรวจสอบคุณภาพ",
            value: "ตรวจสอบทุกวัน"
          }
        ]
      }
  },
  {
    id: "testimonial-video-service",
    serviceId: "video-service",
    serviceLabel: "Video Service & Multilingual Media",
    clientOrganization: "KinetiQ Global Media",
    clientIndustry: "Educational Streaming & Interactive Corporate Media",
    partnerType: "Multilingual Media Studio Partner",
    author: {
      name: "Hannah Lindqvist",
      role: "Executive Producer of Multilingual Content",
      location: "Stockholm & Singapore"
    },
    quote:
      "TCAI handled localization, subtitling, and dynamic visual asset updates for our complete technical course catalog. Their frame-accurate subtitle burn-in and vocal-matched voiceover dubbing stayed within ±15ms sync drift across 4K master files without a single delivery delay.",
    challenge:
      "Managing complex frame-accurate subtitle alignment and localized on-screen typography across 200+ hours of high-resolution video.",
    solution:
      "Combined timecoded SRT/VTT mastering, on-screen text replacement (motion graphics localized in After Effects), and broadcast-spec audio loudness normalization (-24 LKFS).",
    keyMetric: {
      value: "±15ms",
      label: "Subtitle Sync Drift",
      detail: "Broadcast frame-accurate timing across all 4K localized masters"
    },
    additionalMetrics: [
      { label: "Catalog Volume", value: "200+ Video Hrs" },
      { label: "Audio Loudness", value: "-24 LKFS Broadcast" },
      { label: "On-Screen Graphic Sync", value: "100% Pixel Aligned" }
    ],
    themeColor: "rose",
    th: {
        serviceLabel: "บริการผลิตและจัดการสื่อวิดีโอหลายภาษา (Video Service)",
        partnerType: "พันธมิตรด้านการผลิตสื่อและบริการสตรีมมิงระดับสากล",
        clientIndustry: "แพลตฟอร์มการศึกษาออนไลน์ สื่อสตรีมมิง และสื่อองค์กรแบบโต้ตอบ",
        authorRole: "ผู้อำนวยการฝ่ายผลิตเนื้อหาหลายภาษา",
        quote: "TCAI ดูแลกระบวนการแปลภาษา จัดทำคำบรรยาย และปรับแก้ข้อความกราฟิกบนหน้าจอสำหรับหลักสูตรทางเทคนิคทั้งหมดของเราได้อย่างครบวงจร ทั้งการซิงค์คำบรรยายให้ตรงกับเสียงพูดและการจัดวางข้อความบนหน้าจอมีความแม่นยำสูง โดยมีค่าความคลาดเคลื่อนเพียง ±15ms ในไฟล์วิดีโอระดับ 4K และสามารถส่งมอบงานได้ตรงตามกำหนดเวลาอย่างสม่ำเสมอ",
        challenge: "การจัดการคำบรรยายที่ต้องซิงค์ให้ตรงกับเสียงพูดอย่างแม่นยำ รวมถึงการแก้ไขข้อความและกราฟิกบนหน้าจอในวิดีโอความละเอียดสูงที่มีเนื้อหารวมมากกว่า 200 ชั่วโมง",
        solution: "จัดทำไฟล์คำบรรยายมาตรฐาน SRT/VTT พร้อมปรับเวลาให้ตรงกับเสียงพูด แก้ไขข้อความบนหน้าจอด้วยโมชันกราฟิกผ่าน After Effects และปรับระดับความดังของเสียงตามมาตรฐานงานกระจายเสียง (-24 LKFS)",
        keyMetric: {
          value: "±15ms",
          label: "ความคลาดเคลื่อนของเวลาคำบรรยาย",
          detail: "ความแม่นยำในการซิงค์คำบรรยายกับเสียงพูดในไฟล์วิดีโอระดับ 4K"
        },
        additionalMetrics: [
          {
            label: "ปริมาณเนื้อหาวิดีโอ",
            value: "200+ ชม."
          },
          {
            label: "มาตรฐานระดับเสียง",
            value: "-24 LKFS Broadcast"
          },
          {
            label: "ความแม่นยำในการจัดวางกราฟิกบนหน้าจอ",
            value: "100%"
          }
        ]
      }
  }
];
