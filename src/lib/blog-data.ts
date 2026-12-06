import { specialityPhotos } from "@/lib/stock-photos";

type BlogSection = {
  heading: string;
  paragraphs: readonly string[];
  subheading?: string;
  bullets?: readonly string[];
};

export type BlogPost = {
  slug: string;
  title: string;
  seoTitle: string;
  description: string;
  category: string;
  published: string;
  updated: string;
  image: { src: string; alt: string };
  intro: string;
  sections: readonly BlogSection[];
  relatedInfo: {
    text: string;
    service: "maternity-care" | "general-healthcare" | "outpatient-care";
    label: string;
  };
  faqs: readonly (readonly [string, string])[];
  sources: readonly { label: string; url: string }[];
};

export const blogPosts: readonly BlogPost[] = [
  {
    slug: "pregnancy-care-in-chakan",
    title: "Pregnancy Care in Chakan: Essential Checkups Every Expecting Mother Should Know",
    seoTitle: "Pregnancy Care in Chakan: Antenatal Checkups | Care Speciality Hospital",
    description:
      "Plan pregnancy checkups in Chakan with a guide to antenatal visits, common tests and scans, nutrition, and warning signs that need prompt care.",
    category: "Pregnancy care",
    published: "2026-12-05",
    updated: "2026-12-06",
    image: specialityPhotos.maternity.detail,
    intro:
      "If you are arranging pregnancy care in Chakan, start by booking a pregnancy checkup soon after a positive test. Antenatal care is the care you receive throughout pregnancy. Regular visits give you time to discuss symptoms, understand upcoming tests and make a plan for when you need help. A qualified gynecologist or maternity care professional can adapt the schedule to your health, pregnancy history and any findings along the way.",
    sections: [
      {
        heading: "What regular pregnancy checkups are for",
        paragraphs: [
          "At an early visit, your clinician may ask about your last period, previous pregnancies, medical conditions and the medicines or supplements you take. Share prior complications, such as high blood pressure or diabetes during pregnancy, even if you feel well today. Bring prescriptions, reports and any ultrasound records you already have so the team can make decisions with the full picture.",
          "Later appointments help your care team track changes in your blood pressure and check how the baby is growing. You can use these visits to discuss sleep, nausea, anxiety, work demands or challenges getting to appointments. Before leaving, ask when to return, which results need follow-up and who to call if an urgent concern arises overnight or on a holiday.",
        ],
      },
      {
        heading: "Common antenatal tests and scans",
        paragraphs: [
          "Early blood tests commonly help identify anemia, establish your blood group and Rh status, and screen for certain infections. Urine testing may check for infection or other findings that need follow-up. Your clinician can explain what each test is for, whether you need any preparation, and when to expect a result. Screening for gestational diabetes is usually discussed later in pregnancy, or earlier when your history suggests a higher risk.",
          "The World Health Organization recommends an ultrasound before 24 weeks. Depending on timing, a scan can help establish how far along you are and assess the pregnancy. A clinician may recommend other scans as the pregnancy progresses. Ask which scans are appropriate for you, especially if you are arranging visits with more than one provider.",
        ],
        subheading: "Questions to ask about your visit schedule",
        bullets: [
          "Which tests should I arrange before my next visit?",
          "Who will review the results with me, and when?",
          "How can I share reports if I had a scan or blood test at another clinic?",
          "Where should I go if I need urgent assessment?",
        ],
      },
      {
        heading: "Nutrition and daily habits during pregnancy",
        paragraphs: [
          "Build meals around foods you can eat regularly, including vegetables, fruit, grains, and a source of protein such as dal, beans, eggs cooked thoroughly or pasteurised dairy. Drink water regularly and ask about safer food preparation if you eat outside the home. Talk with your clinician about folic acid, iron and any other supplements you need. Bring the labels of products you already use, including herbal preparations.",
          "If your care team says activity is appropriate, choose movement that fits your routine, such as walking. Ask before making a major change to your exercise or medication. Avoid alcohol and tobacco. If nausea or vomiting makes it difficult to eat or keep fluids down, bring it up promptly so the team can assess how you are doing.",
        ],
      },
      {
        heading: "Pregnancy warning signs that need prompt assessment",
        paragraphs: [
          "Seek urgent medical care for vaginal bleeding, fluid leaking from the vagina, severe or persistent abdominal pain, severe headache with vision changes, chest pain, breathing difficulty or a high fever. If your baby's usual movements have slowed or stopped, contact your maternity team promptly. Do not wait for a routine appointment when these symptoms occur.",
          "When choosing a maternity hospital in Chakan, ask which services are available, who will coordinate your antenatal visits and where to go for urgent care. Keep your records and the care team's contact details together so you or a family member can find them quickly.",
        ],
      },
    ],
    relatedInfo: {
      text: "Ask the hospital about maternity consultations and which reports to bring to your first visit.",
      service: "maternity-care",
      label: "Explore maternity care",
    },
    faqs: [
      [
        "When should I book my first pregnancy checkup?",
        "Contact a maternity care professional soon after confirming the pregnancy to plan your first assessment.",
      ],
      [
        "Will I need the same tests as another expecting mother?",
        "Some screening is routine, while other tests depend on your history, pregnancy stage and earlier results.",
      ],
      [
        "Can I continue medicines I took before pregnancy?",
        "Share everything you take with your clinician. Check with them before starting, stopping or changing a prescribed medicine.",
      ],
      [
        "What if my baby is moving less than usual?",
        "Contact your maternity team promptly for assessment, even if you have a scheduled visit coming up.",
      ],
    ],
    sources: [
      {
        label: "World Health Organization — care during pregnancy",
        url: "https://www.who.int/tools/your-life-your-health/life-phase/pregnancy--birth-and-after-childbirth/getting-the-health-services-you-need-during-pregnancy",
      },
      {
        label: "CDC — urgent maternal warning signs",
        url: "https://www.cdc.gov/hearher/maternal-warning-signs/index.html",
      },
      {
        label: "NHS — healthy eating during pregnancy",
        url: "https://www.nhs.uk/pregnancy/keeping-well/have-a-healthy-diet/",
      },
    ],
  },
  {
    slug: "knee-pain-causes-treatment",
    title: "Knee Pain: Causes, Symptoms and When to Consult an Orthopedic Doctor",
    seoTitle: "Knee Pain Causes and Treatment in Chakan | Care Speciality Hospital",
    description:
      "Learn what may cause knee pain, how clinicians diagnose it, what treatment can involve, and when to consult an orthopedic doctor in Chakan.",
    category: "Orthopaedics",
    published: "2026-12-05",
    updated: "2026-12-06",
    image: specialityPhotos.health.detail,
    intro:
      "Knee pain can start during a game, after a long shift on your feet or gradually on everyday walks. Where it hurts, when it started and what makes it worse can help a clinician decide what to check. If you are considering seeing an orthopedic doctor in Chakan, this guide explains common knee pain causes, symptoms worth reporting and what to expect from an assessment.",
    sections: [
      {
        heading: "Common causes of knee pain",
        paragraphs: [
          "A twist, fall or direct hit can injure tissues that support the knee. For example, the meniscus is cartilage that cushions the joint, while ligaments help keep it stable. Swelling, difficulty straightening the knee or a feeling that it gives way after an injury are useful details for the clinician. Several injuries can feel similar, so a description of the pain alone cannot establish what happened.",
          "Pain may also build without a single injury. Increasing running distance, changing training surfaces or repeating a task at work can place more demand on the knee than it is accustomed to. Other causes include osteoarthritis and inflammatory conditions. A sudden hot, swollen joint deserves particular attention because joint infection is among the possible causes.",
        ],
      },
      {
        heading: "How symptoms may differ by age and activity",
        paragraphs: [
          "In young adults, discomfort around the kneecap may come on with stairs, squats or running. A recent rise in activity is helpful to mention, even if you remember no injury. Older adults may report pain with walking, stiffness after rest or difficulty rising from a chair. Osteoarthritis is one possible explanation, and an assessment can also consider injury and other conditions.",
          "Keep a short record of where the pain is, whether the knee swells, and which tasks have become difficult. Note if pain wakes you, if you have a fever or if the joint locks. If you can, describe what you were doing before symptoms appeared. These observations help your clinician decide whether the problem needs immediate assessment or a planned visit.",
        ],
      },
      {
        heading: "How clinicians diagnose and treat knee pain",
        paragraphs: [
          "An assessment may include checking your movement, strength, swelling and ability to bear weight. Depending on the findings, a clinician may request an X-ray to assess bones or arthritis, or consider an MRI when more detail about soft tissues would change the next step. Some people need further testing to investigate a swollen joint. The examination and your goals guide whether tests are useful.",
          "Knee pain treatment depends on the cause. For some people, temporary changes to activity followed by graduated strengthening and physiotherapy are useful. A clinician can discuss pain relief in light of your medical conditions and other medicines. Persistent symptoms or certain injuries may need a specialist's opinion about injections or surgery. Ask what improvement would look like and how soon to review your progress.",
        ],
        subheading: "Ways to manage everyday load",
        bullets: [
          "Build up the length and intensity of walks or exercise gradually.",
          "Choose supportive footwear for work or activity.",
          "Ask about a strength or low-impact exercise plan that fits your symptoms.",
          "At your appointment, describe any work tasks or sports movements you want to return to.",
        ],
      },
      {
        heading: "When to see an orthopedic doctor or joint pain specialist",
        paragraphs: [
          "Seek urgent assessment if you cannot bear weight or move the knee, if it has changed shape, or if it rapidly swells after an injury. An acutely painful, hot or red knee with fever also needs urgent care. Arrange a planned appointment if pain keeps returning, the knee repeatedly gives way, or normal tasks remain difficult despite adjusting activity.",
          "Bring prior reports and a list of medicines to the visit. Tell your clinician which activity matters most to you, whether that is climbing stairs, returning to work or playing a sport. That goal can guide treatment and help you judge whether the plan is working.",
        ],
      },
    ],
    relatedInfo: {
      text: "Contact the hospital to ask about assessment options and which consultation is appropriate for your symptoms.",
      service: "outpatient-care",
      label: "Explore outpatient care",
    },
    faqs: [
      [
        "Does everyone with knee pain need an MRI?",
        "No. Imaging is selected according to your history and exam, and whether a result would change care.",
      ],
      [
        "Is knee pain an inevitable part of aging?",
        "Several conditions can cause knee pain at any age. An assessment can identify options when it limits your activities.",
      ],
      [
        "Should I exercise if my knee hurts?",
        "It depends on the cause and severity. Get urgent care for warning signs, and ask a clinician about a gradual activity plan for ongoing pain.",
      ],
      [
        "When might physiotherapy help?",
        "It can be part of care for some injuries and osteoarthritis. A clinician can advise when to start and which exercises to use.",
      ],
    ],
    sources: [
      {
        label: "NHS — knee pain and when to seek help",
        url: "https://www.nhs.uk/symptoms/knee-pain/",
      },
      {
        label: "NHS — osteoarthritis treatment and support",
        url: "https://www.nhs.uk/conditions/osteoarthritis/treatment/",
      },
    ],
  },
  {
    slug: "womens-health-problems",
    title: "Common Women's Health Problems: Symptoms, Causes and When to Visit a Gynecologist",
    seoTitle: "Women’s Health Problems & Gynecology in Chakan | Care Speciality Hospital",
    description:
      "Understand irregular periods, PCOS symptoms, pelvic pain and preventive care, with guidance on when to visit a gynecologist in Chakan.",
    category: "Women’s health",
    published: "2026-12-05",
    updated: "2026-12-06",
    image: specialityPhotos.opd.detail,
    intro:
      "Changes in your period, pelvic discomfort or unusual discharge can raise questions about what is normal for you. Many common women's health problems have overlapping symptoms, and their causes can vary with age, medications and pregnancy. If you are looking for a gynecologist in Chakan, knowing which changes to track can make your consultation more useful and help you recognise when to seek care sooner.",
    sections: [
      {
        heading: "Irregular periods and other changes to watch for",
        paragraphs: [
          "An occasional change in your cycle can happen, but repeated long gaps between periods, heavy bleeding or a change that disrupts your routine is worth discussing. Bleeding between periods, after sex or after menopause should be checked. If pregnancy is possible and your period is late, a pregnancy test can be helpful. Mention any contraception, recent changes in weight, stress or medications, because each can affect bleeding patterns.",
          "A clinician may consider hormonal changes, thyroid conditions, fibroids, pregnancy-related causes or polycystic ovary syndrome. The assessment may include a discussion of your cycle, an examination with your consent, blood tests or ultrasound when indicated. Irregular periods treatment is selected after considering the cause and your priorities, such as managing heavy bleeding, reducing discomfort or planning a pregnancy.",
        ],
        subheading: "What to record before your appointment",
        bullets: [
          "When each period started, how long it lasted and how heavy it was.",
          "Any bleeding outside your usual cycle, pelvic pain or changes in discharge.",
          "Current medicines, contraception, pregnancy test results and prior reports.",
          "Any concerns you want to discuss privately, such as pain during sex or a change in bleeding.",
        ],
      },
      {
        heading: "PCOS symptoms and what an assessment can tell you",
        paragraphs: [
          "Polycystic ovary syndrome, often called PCOS, can affect ovulation and androgen levels. Possible features include irregular or infrequent periods, acne, increased facial or body hair, and difficulty conceiving. People can have different combinations of symptoms. A clinician considers patterns over time and other explanations for similar symptoms. An ultrasound finding alone does not establish a diagnosis, and a scan is not always necessary.",
          "If you have PCOS, your care plan may address menstrual health, skin or hair concerns, fertility goals and metabolic health. Ask which follow-up checks are relevant to you and what symptoms should prompt an earlier review. Eating regularly, moving in ways you enjoy and getting adequate sleep can support general health. Your clinician can discuss further treatment based on your symptoms and whether you want to conceive.",
        ],
      },
      {
        heading: "Pelvic pain, discharge and preventive care",
        paragraphs: [
          "Pain that keeps you away from work, school or everyday activities deserves attention. Tell your clinician if it comes on suddenly, if it follows your cycle, or if it occurs with urination or sex. Unusual discharge, itching or a change in smell can have several causes. A clinician can advise whether testing is useful before you try a treatment.",
          "A routine gynecological visit is a chance to discuss contraception, pregnancy planning, menopause and preventive care even when you feel well. Ask about cervical cancer screening and HPV vaccination based on your age and health history. You can also discuss concerns about sexual health or infections in a confidential setting. Your provider can explain what an exam involves and ask for consent before proceeding.",
        ],
      },
      {
        heading: "When to visit a gynecologist",
        paragraphs: [
          "Book an appointment if periods remain irregular, pain repeatedly interrupts your day, or you notice bleeding between periods, after sex or after menopause. Seek urgent care for severe sudden pelvic pain, very heavy bleeding with weakness or faintness, or unusual bleeding with pain after a missed period. The last combination can indicate an ectopic pregnancy and warrants prompt assessment.",
          "If you are unsure which consultation to book, explain your main symptom and how long it has been happening when you contact the hospital. Bring notes and previous reports. They can help you focus on the changes you want to discuss and leave with a clear plan for any tests or follow-up.",
        ],
      },
    ],
    relatedInfo: {
      text: "Ask about outpatient consultations for reproductive health concerns and which records to have ready.",
      service: "outpatient-care",
      label: "Explore outpatient care",
    },
    faqs: [
      [
        "Does an irregular cycle mean I have PCOS?",
        "No. Pregnancy, medications, thyroid conditions and other factors can also change menstrual timing. A clinician can help determine the cause.",
      ],
      [
        "Can I have PCOS without ovarian cysts?",
        "Yes. Diagnosis considers the overall findings, and visible cysts are not required.",
      ],
      [
        "Is bleeding after menopause normal?",
        "Any bleeding after menopause should be assessed, even if it happens once or is light.",
      ],
      [
        "Do I need to wait for a particular day of my cycle to make an appointment?",
        "You can book when you notice a concern. The care team will tell you if a specific test needs to be timed with your cycle.",
      ],
    ],
    sources: [
      {
        label: "World Health Organization — polycystic ovary syndrome",
        url: "https://www.who.int/news-room/fact-sheets/detail/polycystic-ovary-syndrome",
      },
      { label: "NHS — irregular periods", url: "https://www.nhs.uk/symptoms/irregular-periods/" },
      {
        label: "NHS — bleeding between periods or after sex",
        url: "https://www.nhs.uk/symptoms/vaginal-bleeding-between-periods-or-after-sex/",
      },
      {
        label: "World Health Organization — cervical cancer prevention",
        url: "https://www.who.int/news-room/fact-sheets/detail/cervical-cancer/",
      },
    ],
  },
];
