// Starter content for the Digital Ready site.
// The site shows this when Firebase isn't configured or can't be reached,
// and the admin panel's "Load starter content" button copies it into Firestore.
// Once content is in Firestore, edit it in admin.html, not here.
window.DR_DEFAULTS = {
  settings: {
    applyUrl: "https://form.typeform.com/to/xSyYRhRM?typeform-source=www.digitalready.org",
    email: "info@digitalready.org",
    phone: "",
    addressLine1: "Future of Work Lab",
    addressLine2: "3377 Washington Street",
    addressLine3: "Jamaica Plain, Boston, MA",
    applyNote: "Spring 2027 pathways run February 1 – May 28 at the Future of Work Lab.",
    term: "Spring 2027",
    termDates: "February 1 – May 28",
    announcement: "",
    announcementLink: ""
  },

  programs: [
    { order: 1, title: "ACE", fullName: "Architecture, Construction & Engineering", color: "#9DBCE0",
      short: "Design and build the places people rely on, from sketch to Autodesk Revit.",
      description: "Architecture, Construction, and Engineering careers bring together creativity, technical knowledge and problem-solving to design, build and improve the places and systems people rely on every day.",
      journey: ["Summer | Summer Exploratory | Start your digital portfolio", "Fall | Fundamentals of Visual Arts | 3 college credits", "Spring | Work-Based Learning I: Autodesk Revit | "],
      course: "ACE Lab: Revit", days: "Tue, Thu", openStudio: "Mon", time: "3:00–6:00 pm",
      partners: "Quincy College, Autodesk, Massachusetts Clean Energy Center" },
    { order: 2, title: "Clean Energy", fullName: "Clean Energy", color: "#5DBE7A",
      short: "Energy efficiency, building performance and renewables, with BPI and NCCER credentials.",
      description: "Clean Energy careers bring together science, technology and problem-solving to improve energy efficiency, building performance and environmental sustainability. It's a growing field, especially as Massachusetts invests in cleaner energy across the Commonwealth.",
      journey: ["Summer | Summer Exploratory | BPI Certificate", "Fall | Electrical Level I + Intro to Green Tech | NCCER + BPI Certificates", "Spring | Digital Principles + Electrical Level I | 4 college credits + NCCER Certificate"],
      course: "Intro to Clean Energy", days: "Tue, Thu", openStudio: "Mon", time: "3:00–6:00 pm",
      partners: "BPI, Franklin Cummings Tech, NCCER, Massachusetts Clean Energy Center" },
    { order: 3, title: "Electrical", fullName: "Electrical", color: "#5DBE7A",
      short: "Wiring, circuits, installation and safety, toward an NCCER certificate.",
      description: "Electrical careers combine technical knowledge, precision and problem-solving to power the homes, businesses and systems people rely on. Learn wiring, circuits, electrical systems, installation, maintenance and safety.",
      journey: ["Spring | Electrical Level I | NCCER Certificate"],
      course: "Electrical Level I", days: "Mon, Wed", openStudio: "", time: "3:00–6:00 pm",
      partners: "NCCER" },
    { order: 4, title: "Biotechnology", fullName: "Biotechnology", color: "#FFA766",
      short: "Lab techniques and genetics, ending with work-based learning at Biogen.",
      description: "Biotechnology careers bring together biology, technology and discovery to improve health, protect the environment and advance agriculture and research. Use lab techniques, genetics and new tools to solve real problems in medicine, forensics, microbiology and beyond.",
      journey: ["Summer | Summer Exploratory | 1 micro-credential", "Fall | Biotechnology I | 4 college credits + 3 micro-credentials", "Spring | Work-Based Learning I @ Biogen | 2 micro-credentials"],
      course: "Biotech", days: "Mon, Wed", openStudio: "", time: "3:00–6:00 pm",
      partners: "Massachusetts Life Sciences Center, BCSI, Quincy College, Biogen" },
    { order: 5, title: "Robotics & Automation", fullName: "Robotics & Automation", color: "#FF5A1F",
      short: "Design, build and program robots, from fundamentals and AI to industrial automation.",
      description: "Robotics and Automation careers combine engineering, programming, electronics and mechanical design. Design, build, program and test robotic and automated systems used in manufacturing, healthcare, transportation and more.",
      journey: ["Fall | Robotics & Automation Fundamentals + AI | ", "Spring | Industrial Robotics, Controls & Smart Automation | ", "Summer | Industry Internship | Optional"],
      course: "Robotics & Automation", days: "Tue, Thu", openStudio: "", time: "3:00–6:00 pm",
      partners: "RECF" },
    { order: 6, title: "Advanced Manufacturing", fullName: "Advanced Manufacturing", color: "#D063D0",
      short: "CAD, 3D printing, laser cutting and CNC, toward a manufacturing certification.",
      description: "Advanced Manufacturing careers combine digital design, technology, creativity and hands-on problem-solving. Use CAD, 3D printing, laser cutting and CNC to design, prototype and produce real products.",
      journey: ["Fall | Digital Design & Fabrication Fundamentals | Fusion 360", "Spring | Advanced Manufacturing II | Manufacturing Certification", "Summer | Industry Internship | Optional"],
      course: "Advanced Manufacturing", days: "Wed, Fri", openStudio: "", time: "3:00–6:00 pm",
      partners: "Autodesk, Massachusetts Clean Energy Center" }
  ],

  news: [
    { order: 1, source: "Engineering News-Record", date: "Aug 1, 2025", title: "Boston Pre-College STEM Program Unveils Maker Space",
      summary: "Digital Ready opens the Future of Work Lab in a former Jamaica Plain brewery.",
      url: "https://www.enr.com/articles/61119-boston-pre-college-stem-program-unveils-maker-space" },
    { order: 2, source: "Children's Services of Roxbury", date: "Jun 7, 2023", title: "$40,000 scholarships for Boston students of color in STEM and health",
      summary: "A partnership with the Boston Public Health Commission and Children's Services of Roxbury.",
      url: "https://csrox.org/?p=6458" },
    { order: 3, source: "Engineering News-Record", date: "Jan 26, 2023", title: "Sarah Cherry Rice: Changemaker Builds Design and Construction Program for Underrepresented Boston Youth",
      summary: "A profile of Digital Ready's founder and executive director.",
      url: "https://enr.com/articles/55801-sarah-cherry-rice-changemaker-builds-design-and-construction-program-for-underrepresented-boston-youth" },
    { order: 4, source: "UMass Amherst News", date: "Dec 10, 2021", title: "Students from Boston Public Schools Explore STEM Futures at UMass Amherst",
      summary: "The first Living Learning Lab cohort visits the Amherst campus.",
      url: "https://www.umass.edu/news/article/students-boston-public-schools-explore-stem-futures-umass-amherst" },
    { order: 5, source: "UMass Amherst News", date: "", title: "UMass, Digital Ready Offer Early College STEM Living Learning Lab for Boston Students",
      summary: "A no-cost head start to a STEM degree for Boston Public Schools graduates.",
      url: "https://www.umass.edu/news/article/umass-digital-ready-offer-early-college-stem-living-learning-lab-boston-students" },
    { order: 6, source: "Autodesk News", date: "Feb 2, 2021", title: "New \"Year 13\" Program Brings Technical Training, College Credits and Job Pathways to Boston Public High School Graduates",
      summary: "The launch of Digital Ready's bridge year between high school, college and industry.",
      url: "https://blogs.autodesk.com/learn-lab/?p=181" },
    { order: 7, source: "Diverse: Issues In Higher Education", date: "Jul 28, 2020", title: "Boston Partnership Connects High School Grads to High-Tech Careers",
      summary: "Digital Ready, Wentworth Institute of Technology and the Barr Foundation launch Year 13.",
      url: "https://www.theeduledger.com/stem/article/15107361/boston-partnership-connects-high-school-grads-to-high-tech-careers" },
    { order: 8, source: "PAYETTE", date: "Blog", title: "Am I ‘digital ready?’",
      summary: "An architect reflects on mentoring a student in Digital Ready's Summer Studios.",
      url: "https://www.payette.com/cool-stuff/digital-ready/" }
  ],

  quotes: [
    { order: 1, text: "Our apprentices are designing real projects alongside architects, engineers and local artists.", name: "Betza Valdez, Digital Ready", via: "via Engineering News-Record" },
    { order: 2, text: "Sarah has brought a high amount of energy and excitement to this collaboration.", name: "Steve Schreiber, UMass Amherst Architecture", via: "via Engineering News-Record" },
    { order: 3, text: "Provides a passageway for students who might not have had one.", name: "Erika Dawson-Head, UMass Amherst", via: "via UMass Amherst News" }
  ],

  stories: [],

  roles: [
    { order: 1, status: "open", title: "Project Manager of Partnerships", type: "Full-time · Open now",
      summary: "Build employer partnerships and run career exploration: industry visits, job shadowing, guest speakers and networking for young adults.",
      url: "https://careerservices.fas.harvard.edu/jobs/digital-ready-project-manager-of-partnerships/" },
    { order: 2, status: "seasonal", title: "Lab Leader", type: "Seasonal",
      summary: "Mentor and support students during studios and college-level courses. Great for current undergrads.", url: "" },
    { order: 3, status: "seasonal", title: "Industry Facilitator", type: "Seasonal",
      summary: "Lead a course such as NCCER Electrical Level 1, Biotechnology I or Computer Science at the Future of Work Lab.", url: "" },
    { order: 4, status: "seasonal", title: "Lab & Studio Manager", type: "Seasonal",
      summary: "Run day-to-day operations of a lab such as Robotics or Biotech, including equipment, safety and industry-aligned projects.", url: "" }
  ],

  partners: [
    { order: 1, name: "Accenture", logo: "logos/accenture.png", url: "" },
    { order: 2, name: "Massachusetts Clean Energy Center", logo: "logos/masscec.png", url: "" },
    { order: 3, name: "Massachusetts Life Sciences Center", logo: "logos/mlsc.png", url: "" },
    { order: 4, name: "Cummings Foundation", logo: "logos/cummings.png", url: "" },
    { order: 5, name: "Mass General Brigham", logo: "logos/mgb.png", url: "" },
    { order: 6, name: "Boston Public Health Commission", logo: "logos/bphc.png", url: "" },
    { order: 7, name: "Commonwealth Corporation", logo: "logos/commcorp.png", url: "" },
    { order: 8, name: "MassHire Metro North Career Center", logo: "logos/masshire.png", url: "" },
    { order: 9, name: "The American City Coalition", logo: "logos/tacc.png", url: "" },
    { order: 10, name: "Partner organization", logo: "logos/partner7.png", url: "" }
  ],

  photos: [
    { order: 1, image: "photos/teleop.jpg", caption: "Teleoperating SO-101 robot arms: the follower copies the leader." },
    { order: 2, image: "photos/arm-build.jpg", caption: "Testing a robot arm build in the Robotics Lab." },
    { order: 3, image: "photos/lab-bench.jpg", caption: "Setting up robot arms at a lab workbench." }
  ]
};
