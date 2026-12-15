const en = {
  nav: {
    links: [
      ["#practice", "Practice"],
      ["#system", "System"],
      ["#catalog", "Program"],
      ["#reviews", "Reviews"],
      ["#faq", "FAQ"],
    ],
    cta: "Enroll",
    open: "Open menu",
    close: "Close menu",
    label: "Navigation",
  },
  hero: {
    title: [
      { t: "Video", grad: true },
      { t: "surveillance", grad: true },
      { t: "specialist" },
      { t: "in\u00A01\u00A0month." },
    ],
    sub: "Learn to design, install, configure and maintain video surveillance systems and start earning with a new profession.",
    cta: "Apply now",
    program: "Course program",
    chips: [
      "4 MP · H.265+",
      "PoE: video and power over one cable",
      "Clear image at night",
      "Remote access from your smartphone",
    ],
  },
  stats: [
    "weeks of training",
    "lessons in 5 modules",
    "of classes are practice",
    "graduates work in the field",
  ],
  install: {
    eyebrow: "Practice",
    title: "80% of classes are hands-on practice with\u00A0real equipment.",
    steps: [
      ["Mounting box", "We mark the wall and securely fix the mounting box."],
      [
        "Camera installation",
        "We install the camera and seal the connections.",
      ],
      ["Cable routing", "A single PoE cable carries both video and power."],
      [
        "Field of view adjustment",
        "We aim the camera so there are no blind spots in the frame.",
      ],
      [
        "Camera online",
        "The image appears on the recorder and in the smartphone app.",
      ],
    ],
    aria: "Animation: mounting an outdoor Hikvision camera on a building wall",
    labels: {
      box: "Mounting box",
      camera: "Hikvision ColorVu camera",
      cable: "UTP cable · PoE",
      fov: "Coverage with no blind spots",
      poe: "PoE switch",
    },
    feedCam: "CAM 01 · Yard",
    car: "Car",
  },
  system: {
    eyebrow: "How it works",
    title: "The whole system — from\u00A0camera to\u00A0smartphone.",
    sub: "Hover over an item to see it on the diagram and the module where it is covered.",
    aria: "Diagram: cameras are connected to a PoE switch, the switch to a recorder, and the recording is viewed on a monitor and a smartphone",
    cams: ["CAM 1 · 4 MP", "CAM 2 · 4 MP", "CAM 3 · dome", "CAM 4 · 4 MP"],
    sw: "PoE switch",
    swSub: "network and power over one cable",
    nvr: "NVR recorder",
    nvrSub: "video recording and storage",
    monitor: "Operator monitor",
    internet: "internet",
    phone: "Smartphone",
    phoneSub: "remote access",
    legend: [
      {
        title: "IP and analog cameras",
        text: "Choosing the type, resolution and lens, connection and setup.",
        mod: "Modules 2–3",
      },
      {
        title: "Network and PoE power",
        text: "Local network, switches, router and cable lines.",
        mod: "Module 1",
      },
      {
        title: "Recorder",
        text: "Recording, archive storage, vendor software, password reset.",
        mod: "Module 3",
      },
      {
        title: "Viewing and access",
        text: "Output to a monitor and remote viewing from a smartphone.",
        mod: "Module 3",
      },
    ],
  },
  plan: {
    eyebrow: "Module 4 · Design",
    title: "From floor plan to\u00A0a finished layout.",
    text: "You will learn to visit a site, take measurements and place cameras so there are no blind spots. Then select equipment, prepare a cost estimate and hand the system over to the client.",
    checks: [
      "Site survey and measurements",
      "Camera placement and choice of viewing angles",
      "Equipment selection and cost estimate",
      "Contract and system handover to the client",
    ],
    aria: "Sample office plan with camera placement and coverage zones",
    rooms: {
      storage: "Storage",
      office: "Office",
      server: "Server room",
      meeting: "Meeting room",
      corridor: "Corridor",
      reception: "Reception",
      kitchen: "Kitchen",
      entrance: "Entrance",
    },
    dims: { total: "24.0 m", lens1: "2.8 mm", lens2: "6 mm" },
    legend: [
      "Fixed camera",
      "PTZ (pan-tilt) camera",
      "Sample layout, ~350 m² office",
    ],
  },
  program: {
    eyebrow: "Program",
    title: "5 modules. 10 lessons. Nothing extra.",
    sub: "Click a module to see what it includes.",
    lesson: (n) => `Lesson ${n}`,
    modules: [
      {
        n: "01",
        title: "Local network basics",
        meta: "Module 1 · 2 lessons",
        desc: "How a local network works and how to set up a router so the cameras and the recorder work together.",
        lessons: [
          "Computer network basics",
          "Network equipment and router setup",
        ],
      },
      {
        n: "02",
        title: "Analog video surveillance",
        meta: "Module 2 · 2 lessons",
        desc: "How analog systems are built, which cables and power supplies you need, and how to connect everything correctly.",
        lessons: [
          "Principles of analog systems",
          "Cables, power and connection methods",
        ],
      },
      {
        n: "03",
        title: "IP video surveillance",
        meta: "Module 3 · 4 lessons",
        desc: "Connecting and configuring IP cameras, working with vendor software and restoring access to a camera.",
        lessons: [
          "IP camera basics",
          "Connecting and configuring an IP camera",
          "Vendor software and its capabilities",
          "Resetting and recovering IP camera passwords",
        ],
      },
      {
        n: "04",
        title: "Site survey, equipment selection and documentation",
        meta: "Module 4 · 1 lesson",
        desc: "The full cycle of working with a client: site visit, measurements, equipment selection, estimate, contract and handover.",
        lessons: [
          "Site visit and measurements, equipment selection, cost estimate, signing the contract and handing the system over to the client",
        ],
      },
      {
        n: "05",
        title: "Taking part in video surveillance tenders",
        meta: "Module 5 · 1 lesson",
        desc: "How tenders for video surveillance systems work and how to take part in them to win large orders.",
        lessons: ["What a tender is and how to take part in it"],
      },
    ],
    ctaTitle: "Ready to start?",
    ctaText:
      "A manager will tell you about the price, the next intake and the terms of study.",
    cta: "Apply now",
  },
  path: {
    eyebrow: "How the training works",
    title: "Four steps to\u00A0your first orders.",
    steps: [
      [
        "Consultation",
        "A manager learns about your experience and goals and explains the terms and start date.",
      ],
      [
        "Access to lessons",
        "You get the video lessons and join a private community of students.",
      ],
      [
        "Practice and review",
        "You complete homework and get feedback from the instructor.",
      ],
      [
        "Starting your career",
        "You take your first orders with support from Baitech experts.",
      ],
    ],
    formatTitle: "Training format",
    format: [
      "The program takes 4 weeks",
      "Video lessons where theory is immediately backed by practice",
      "Homework with detailed feedback",
      "A private community for discussion and sharing experience",
    ],
    getTitle: "What you will get",
    get: [
      "A systematic understanding of how video surveillance systems work",
      "Hands-on experience with equipment",
      "Knowledge of every stage of building a system",
      "Readiness for professional orders",
    ],
  },
  gallery: {
    eyebrow: "Gallery",
    title: "The equipment you'll work with.",
    lead: "Classes, practice and the equipment our students work with.",
    prev: "Scroll back",
    next: "Scroll forward",
    label: "Gallery photos, scroll sideways",
    viewer: "Photo viewer",
    close: "Close",
    prevPhoto: "Previous photo",
    nextPhoto: "Next photo",
    items: [
      "Hikvision ColorVu camera",
      "HiWatch dome camera",
      "Hikvision panoramic camera with PTZ",
      "Hikvision bullet IP camera",
      "Hikvision video recorder",
    ],
  },
  dealer: {
    eyebrow: "For dealers",
    title: "Why become our dealer",
    text: "Want to become a Baitech dealer? Submit an application in your account and a manager will tell you about the terms.",
    cta: "Become a dealer",
    perks: [
      "We will teach you to make estimates",
      "We will teach you to choose equipment",
      "Special prices on equipment",
      "Access to a community of colleagues",
    ],
  },
  reviews: {
    eyebrow: "Reviews",
    title: "What our graduates say.",
    items: [
      {
        a: "A",
        name: "Azamat",
        role: "Course graduate",
        text: "I'm glad I chose a course taught by real professionals. The instructors are experienced and responsive and help even after the course ends. I paid back the cost of the course while I was still studying.",
      },
      {
        a: "E",
        name: "Eldar",
        role: "Installer",
        text: "I came to fill the gaps in configuring complex recorders and video analytics. No fluff, strictly to the point. I learned techniques that save time on site.",
      },
      {
        a: "K",
        name: "Kairat",
        role: "Course graduate",
        text: "Everything is explained clearly, without unnecessary theory. The practice was especially useful: installation, setup and working with the equipment hands-on.",
      },
      {
        a: "A",
        name: "Alex",
        role: "Course graduate",
        text: "I hesitated for a long time, but I don't regret it at all. The instructors are practitioners who teach only what you really need on site. The instructor stays in touch and helps with advice.",
      },
    ],
    youtube: "A student's story on YouTube",
  },
  faq: {
    eyebrow: "Questions and enrollment",
    title: "Still have questions?",
    items: [
      [
        "Is the course right for me if I have no experience?",
        "Yes. The program starts with computer network basics and gradually moves on to installation, setup and handing the system over to the client. For experienced installers, the course helps put their knowledge in order.",
      ],
      [
        "How long does the training take?",
        "The course takes 4 weeks: 5 modules and 10 lessons.",
      ],
      [
        "What format are the classes in?",
        "Online: video lessons with theory and practice, homework with feedback and a private community of students.",
      ],
      [
        "Is there support after the course?",
        "Yes. The instructors stay in touch with graduates and help with advice on real projects.",
      ],
      [
        "Do you help find clients?",
        "The program includes a block on finding your first clients, promoting your services and taking part in tenders.",
      ],
      [
        "How much does the training cost?",
        "Leave a request or message us on WhatsApp: a manager will tell you about the price, start date and payment terms.",
      ],
    ],
  },
  apply: {
    // Варианты «Ваш опыт» из админки (русский текст → перевод)
    options: {
      "Начинаю с нуля": "Starting from scratch",
      "Есть базовые знания": "I have basic knowledge",
      "Работаю монтажником": "I work as an installer",
      "Есть своя компания / бригада": "I have my own company / team",
    },
    title: "Enroll in the course",
    text: "Fill in the form and an Academy manager will contact you on WhatsApp within one business day.",
    name: "Name",
    namePh: "Your name",
    phone: "Phone or WhatsApp",
    level: "Your experience",
    levels: [
      "Starting from scratch",
      "Already doing installation",
      "Training for company staff",
    ],
    submit: "Send request",
    sending: "Sending…",
    sentTitle: "Request sent!",
    sentText: "Thank you! A manager will contact you within one business day.",
    errSend:
      "Couldn't send your request. Please try again or message us on WhatsApp.",
    errTooMany:
      "Too many requests. Please try again in 10 minutes or message us on WhatsApp.",
    waFallback: "Message us on WhatsApp",
    again: "Send another request",
    errNameLetters: "The name must contain letters",
    errWait: "Please wait {min} min before sending another request.",
    errDuplicate:
      "A request with this number has already been sent — a manager will contact you soon.",
    errDaily:
      "You have already sent several requests today. A manager will contact you, or message us on WhatsApp.",
    consent: [
      "By clicking the button, you agree to the ",
      "privacy policy",
      ".",
    ],
    errName: "Enter your name",
    errPhone: "Enter your phone number",
    errPhoneShort: "Check the number — some digits are missing",
    wa: {
      intro:
        "Hello! I would like to enroll in the “Video Surveillance Specialist” course.",
      name: "Name",
      phone: "Phone",
      level: "Experience",
    },
    call: "Or call:",
  },
};

export default en;
