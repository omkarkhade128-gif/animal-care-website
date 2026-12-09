export const navGroups = [
  { label: "Adoption", path: "/animal_adoption" },
  {
    label: "Animal ownership",
    items: [
      {
        title: "Health",
        path: "/health",
        image: "photo-1543466835-00a7907e9de1",
      },
      {
        title: "Animal care",
        path: "/animal_care",
        image: "photo-1548199973-03cce0bbc87b",
      },
      {
        title: "Animal Health Monitoring System",
        path: "/animal_health_monitoring",
        image: "photo-1516734212186-a967f81ad0d7",
      },
      {
        title: "Register your animal",
        path: "/register_your_animal",
        image: "photo-1517849845537-4d257902454a",
      },
    ],
  },
  {
    label: "Activities",
    items: [
      {
        title: "Events",
        path: "/events",
        image: "photo-1548199973-03cce0bbc87b",
      },
      {
        title: "Pet caretaker",
        path: "/pet_caretaker",
        image: "photo-1544568100-847a948585b9",
      },
    ],
  },
  {
    label: "Animal Shelter",
    items: [
      {
        title: "Rescue an animal",
        path: "/rescue_animal",
        image: "photo-1548199973-03cce0bbc87b",
      },
      {
        title: "Charity help",
        path: "/charity_help",
        image: "photo-1450778869180-41d0601e046e",
      },
    ],
  },
  {
    label: "Discover",
    items: [
      {
        title: "About us",
        path: "/about",
        image: "photo-1450778869180-41d0601e046e",
      },
      {
        title: "Volunteer",
        path: "/gallery",
        image: "photo-1517849845537-4d257902454a",
      },
      {
        title: "Help Centers",
        path: "/contact",
        image: "photo-1541599540903-216a46ca1dc0",
      },
    ],
  },
  {
    label: "Shop",
    items: [
      {
        title: "Food",
        path: "/food",
        image: "photo-1589924691995-400dc9ecc119",
      },
      {
        title: "Accessories",
        path: "/accessories",
        image: "photo-1583337130417-3346a1be7dee",
      },
      {
        title: "Animal tracker device",
        path: "/animal_tracker_device",
        image: "photo-1551717743-49959800b1f6",
      },
    ],
  },
];


const defaultCardInfo = [
  {
    id: "01",
    title: "Explore useful information",
    description:
      "Discover helpful resources and practical guidance for your needs.",
  },
  {
    id: "02",
    title: "Make a simple plan",
    description:
      "Follow practical steps that fit your home, schedule and requirements.",
  },
  {
    id: "03",
    title: "Get expert support",
    description:
      "Contact qualified professionals or trusted organisations whenever needed.",
  },
];

export const pageContent = {
  animal_adoption: {
    pageName: "Animal adoption",
    subtitle: "Find a companion. Change a life.",
    smallText: "Here to help",
    heading: "Find a companion. Change a life.",
    description:
      "Adopting an animal is the beginning of a wonderful relationship. Explore responsible adoption, prepare your home, and find the right match for your family.",
    buttonText: "Start your adoption journey",

    animalAdoptionData: [
      {
        id: 1,
        path: "../img/img1.jpg",
        title: "Doc, 4 Months",
        description:
          "Doc is smart, active and curious. Vaccinated with ARV + 9 in 1.",
        gender: "Male",
      },
      {
        id: 2,
        path: "../img/img2.jpg",
        title: "Max, 6 Months",
        description:
          "Max is friendly, playful and loves spending time with people.",
        gender: "Male",
      },
      {
        id: 3,
        path: "../img/img3.jpg",
        title: "Rocky, 5 Months",
        description:
          "Rocky is energetic, friendly and always ready to explore.",
        gender: "Male",
      },
    ],
  },

  health: {
    pageName: "Health",
    subtitle: "Health & wellbeing",
    smallText: "Here to help",
    heading: "Support your animal's health and wellbeing",
    description:
      "Regular veterinary care, preventive treatments and a balanced lifestyle can help your animal live a long, happy life.",
    buttonText: "Browse health resources",

    cardInfo: [
      {
        id: "01",
        title: "Regular health checkups",
        description:
          "Schedule veterinary examinations to monitor your pet's overall health and detect potential problems early.",
      },
      {
        id: "02",
        title: "Vaccination and prevention",
        description:
          "Keep vaccinations, parasite prevention and routine treatments up to date.",
      },
      {
        id: "03",
        title: "Healthy lifestyle",
        description:
          "Support your companion with balanced nutrition, exercise and proper rest.",
      },
    ],
  },

  animal_ownership: {
    pageName: "Animal ownership",
    subtitle: "A lifetime of care and companionship",
    smallText: "Here to help",
    heading: "Learn responsible ownership",
    description:
      "Plan for daily exercise, nutrition, training, enrichment and preventive healthcare throughout your animal's life.",
    buttonText: "Explore ownership guides",

    cardInfo: [
      {
        id: "01",
        title: "Understand your responsibilities",
        description:
          "Learn about your pet's daily needs, safety, comfort and long-term care requirements.",
      },
      {
        id: "02",
        title: "Training and socialisation",
        description:
          "Build good habits through positive training, socialisation and regular interaction.",
      },
      {
        id: "03",
        title: "Plan for the future",
        description:
          "Prepare for veterinary expenses, regular care, emergencies and lifelong responsibilities.",
      },
    ],
  },

  animal_care: {
    pageName: "Animal care",
    subtitle: "Small acts of care make a big difference",
    smallText: "Here to help",
    heading: "Give your companion the best care",
    description:
      "Discover practical guidance on grooming, feeding, exercise, hygiene and everyday animal wellbeing.",
    buttonText: "Explore care guides",

    cardInfo: [
      {
        id: "01",
        title: "Grooming and hygiene",
        description:
          "Maintain healthy skin, clean ears, trimmed nails and a well-groomed coat.",
      },
      {
        id: "02",
        title: "Daily exercise and play",
        description:
          "Keep your pet active with suitable walks, games and mental enrichment.",
      },
      {
        id: "03",
        title: "Comfortable living",
        description:
          "Provide clean bedding, fresh water, a safe environment and comfortable resting spaces.",
      },
    ],
  },

  animal_health_monitoring: {
    pageName: "Animal health monitoring",
    subtitle: "Notice changes. Support better health.",
    smallText: "Here to help",
    heading: "Monitor your animal's health and wellbeing",
    description:
      "Track appetite, activity, weight, medication and veterinary appointments to support better care.",
    buttonText: "Create a health routine",

    cardInfo: [
      {
        id: "01",
        title: "Track daily activities",
        description:
          "Monitor eating habits, water intake, exercise, sleep and changes in behaviour.",
      },
      {
        id: "02",
        title: "Manage medications",
        description:
          "Maintain medication schedules, vaccination records and veterinary instructions.",
      },
      {
        id: "03",
        title: "Monitor health progress",
        description:
          "Record weight, symptoms and health observations to discuss with your veterinarian.",
      },
    ],
  },

  register_your_animal: {
    pageName: "Register your animal",
    subtitle: "Keep your pet's details organised",
    smallText: "Here to help",
    heading: "Maintain your companion's identification details",
    description:
      "Organise your pet's name, identification, medical and contact details. This demo does not submit to an official registry.",
    buttonText: "Register details",

    cardInfo: [
      {
        id: "01",
        title: "Add pet information",
        description:
          "Record your pet's name, species, breed, age, gender and identifying details.",
      },
      {
        id: "02",
        title: "Save medical records",
        description:
          "Organise vaccination details, medical history and important veterinary records.",
      },
      {
        id: "03",
        title: "Update contact details",
        description:
          "Keep owner information, emergency contacts and identification details current.",
      },
    ],
  },

  events: {
    pageName: "Events",
    subtitle: "Come together for animals",
    smallText: "Here to help",
    heading: "Come together with your community",
    description:
      "Discover workshops, fundraisers, adoption days and educational events supporting animal welfare.",
    buttonText: "Find events",

    cardInfo: [
      {
        id: "01",
        title: "Adoption events",
        description:
          "Meet animals looking for loving homes and learn about responsible adoption.",
      },
      {
        id: "02",
        title: "Community workshops",
        description:
          "Join educational sessions about pet care, training, nutrition and animal welfare.",
      },
      {
        id: "03",
        title: "Fundraising activities",
        description:
          "Participate in community events that support animal shelters and rescue organisations.",
      },
    ],
  },

  pet_caretaker: {
    pageName: "Pet caretaker",
    subtitle: "Trusted care when you are away",
    smallText: "Here to help",
    heading: "Plan ahead for pet sitting and daily care",
    description:
      "Share feeding routines, emergency contacts and veterinary information with your chosen caretaker.",
    buttonText: "Find a pet caretaker",

    cardInfo: [
      {
        id: "01",
        title: "Find a trusted caretaker",
        description:
          "Choose a responsible and experienced person who understands your pet's needs.",
      },
      {
        id: "02",
        title: "Share daily routines",
        description:
          "Provide clear feeding schedules, walking routines, medication instructions and preferences.",
      },
      {
        id: "03",
        title: "Prepare emergency details",
        description:
          "Share veterinary contacts, emergency instructions and important health information.",
      },
    ],
  },

  rescue_animal: {
    pageName: "Rescue an animal",
    subtitle: "Every animal deserves safety",
    smallText: "Here to help",
    heading: "Find rescue guidance",
    description:
      "If an animal is lost, injured or in danger, contact your local animal welfare organisation or veterinary service.",
    buttonText: "Explore rescue resources",

    cardInfo: [
      {
        id: "01",
        title: "Report an animal in danger",
        description:
          "Contact a local animal rescue organisation or appropriate authority when an animal needs urgent help.",
      },
      {
        id: "02",
        title: "Provide safe assistance",
        description:
          "Keep a safe distance from frightened or injured animals and avoid unsafe handling.",
      },
      {
        id: "03",
        title: "Support recovery",
        description:
          "Help rescued animals access veterinary treatment, temporary shelter and rehabilitation.",
      },
    ],
  },

  charity_help: {
    pageName: "Charity help",
    subtitle: "Support care, rescue and recovery",
    smallText: "Here to help",
    heading: "Support local animal welfare organisations",
    description:
      "Donations, supplies, fostering and volunteering can help organisations provide food, shelter and veterinary support.",
    buttonText: "Support a charity",

    cardInfo: [
      {
        id: "01",
        title: "Donate essential supplies",
        description:
          "Contribute pet food, bedding, medicines and other essential supplies requested by shelters.",
      },
      {
        id: "02",
        title: "Support animal shelters",
        description:
          "Help organisations provide safe accommodation, veterinary care and rehabilitation.",
      },
      {
        id: "03",
        title: "Become a foster parent",
        description:
          "Offer temporary care and a safe environment to animals waiting for permanent homes.",
      },
    ],
  },

  help_centers: {
    pageName: "Help centres",
    subtitle: "Find practical support",
    smallText: "Here to help",
    heading: "Find practical support for your companion",
    description:
      "Get guidance on animal welfare, responsible ownership, veterinary care and local rescue services.",
    buttonText: "Find support",

    cardInfo: [
      {
        id: "01",
        title: "Veterinary assistance",
        description:
          "Find guidance on veterinary consultations, preventive care and animal health services.",
      },
      {
        id: "02",
        title: "Animal welfare support",
        description:
          "Connect with organisations that help animals through rescue, shelter and rehabilitation.",
      },
      {
        id: "03",
        title: "Owner guidance",
        description:
          "Get practical information about pet care, adoption, nutrition and responsible ownership.",
      },
    ],
  },

  volunteer: {
    pageName: "Volunteer",
    subtitle: "Give your time. Make tails wag.",
    smallText: "Here to help",
    heading: "Support animal welfare through volunteering",
    description:
      "Help with animal enrichment, community education, fundraising, transport and adoption events.",
    buttonText: "Become a volunteer",

    cardInfo: [
      {
        id: "01",
        title: "Volunteer at shelters",
        description:
          "Help with feeding, cleaning, grooming and providing attention to animals in need.",
      },
      {
        id: "02",
        title: "Support rescue activities",
        description:
          "Assist with transportation, adoption campaigns and community animal welfare programmes.",
      },
      {
        id: "03",
        title: "Spread awareness",
        description:
          "Participate in educational programmes and encourage responsible animal ownership.",
      },
    ],
  },

  our_shelters: {
    pageName: "Our shelters",
    subtitle: "Safe spaces for a fresh start",
    smallText: "Here to help",
    heading: "Explore local shelters",
    description:
      "Learn about shelter welfare standards, adoption processes and ways to support animals waiting for homes.",
    buttonText: "Find a shelter",

    cardInfo: [
      {
        id: "01",
        title: "Safe accommodation",
        description:
          "Discover shelters providing clean, secure and comfortable spaces for animals.",
      },
      {
        id: "02",
        title: "Animal rehabilitation",
        description:
          "Learn how shelters support rescued animals with veterinary treatment and rehabilitation.",
      },
      {
        id: "03",
        title: "Adoption opportunities",
        description:
          "Meet animals waiting for loving families and learn about shelter adoption procedures.",
      },
    ],
  },

  gallery: {
    pageName: "Gallery",
    subtitle: "Good days, happy tails",
    smallText: "Here to help",
    heading: "Celebrate animal companionship",
    description:
      "Browse photos and stories of animals and their owners. Share experiences and celebrate the bond between humans and animals.",
    buttonText: "View gallery",

    cardInfo: [
      {
        id: "01",
        title: "Happy pet moments",
        description:
          "Explore memorable moments, playful activities and everyday experiences with animals.",
      },
      {
        id: "02",
        title: "Rescue success stories",
        description:
          "Discover inspiring stories of rescued animals finding safety and loving homes.",
      },
      {
        id: "03",
        title: "Community memories",
        description:
          "Celebrate adoption events, volunteering activities and animal welfare initiatives.",
      },
    ],
  },

  food: {
    pageName: "Pet food & Diet",
    subtitle: "Nutritional meals & healthy treats",
    smallText: "Here to help",
    heading: "Support your companion's nutrition",
    description:
      "Choose food suited to your animal's species, age, size and health needs. Consult a veterinary professional before major diet changes.",
    buttonText: "Explore food",

    cardInfo: [
      {
        id: "01",
        title: "Healthy daily nutrition",
        description:
          "Explore balanced food options that support your pet's nutritional requirements.",
      },
      {
        id: "02",
        title: "Food for every life stage",
        description:
          "Choose suitable nutrition for puppies, adult pets and senior companions.",
      },
      {
        id: "03",
        title: "Healthy treats and feeding",
        description:
          "Learn about portion sizes, feeding schedules and suitable treats for your pet.",
      },
    ],
  },

  accessories: {
    pageName: "Accessories",
    subtitle: "Everyday essentials for happy pets",
    smallText: "Here to help",
    heading: "Find the right accessories for your companion",
    description:
      "Discover essentials for walking, resting, grooming, feeding and enrichment.",
    buttonText: "Explore accessories",

    cardInfo: [
      {
        id: "01",
        title: "Walking essentials",
        description:
          "Discover collars, harnesses, leashes and other essentials for safe outdoor activities.",
      },
      {
        id: "02",
        title: "Grooming and hygiene",
        description:
          "Find brushes, grooming tools, shampoos and hygiene products for everyday care.",
      },
      {
        id: "03",
        title: "Comfort and play",
        description:
          "Explore comfortable beds, toys, feeding bowls and enrichment accessories.",
      },
    ],
  },

  animal_tracker_device: {
    pageName: "Animal tracker devices",
    subtitle: "Help your companion find their way home",
    smallText: "Here to help",
    heading: "Explore pet tracking devices",
    description:
      "Discover identification tags and suitable tracking devices. Keep contact details updated and check device battery and fit regularly.",
    buttonText: "Learn more",

    cardInfo: [
      {
        id: "01",
        title: "GPS tracking devices",
        description:
          "Explore tracking devices that can help monitor your pet's location.",
      },
      {
        id: "02",
        title: "Identification tags",
        description:
          "Use durable identification tags with updated owner contact information.",
      },
      {
        id: "03",
        title: "Tracking and safety",
        description:
          "Learn how to maintain your device, check battery levels and improve outdoor safety.",
      },
    ],
  },

  about: {
    pageName: "About us",
    subtitle: "Better lives for animals, together",
    smallText:
      "We believe every animal deserves kindness, safety and thoughtful care.",
    heading: "Our mission",
    description:
      "Our community website brings together helpful resources for owners, adopters and volunteers.",
    buttonText: "Learn more",

    cardInfo: [
      {
        id: "01",
        title: "Our mission",
        description:
          "Promote responsible animal ownership, adoption and compassionate animal care.",
      },
      {
        id: "02",
        title: "Our community",
        description:
          "Bring together pet owners, volunteers, adopters and animal welfare organisations.",
      },
      {
        id: "03",
        title: "Our commitment",
        description:
          "Encourage kindness, safety, education and better lives for animals.",
      },
    ],
  },

  contact: {
    pageName: "Contact us",
    subtitle: "We'd love to hear from you",
    smallText: "Here to help",
    heading: "Send a message",
    description:
      "Get in touch with us for questions, feedback and general enquiries.",
    buttonText: "Contact us",

    cardInfo: [
      {
        id: "01",
        title: "General enquiries",
        description:
          "Contact our team for website information, questions and general assistance.",
      },
      {
        id: "02",
        title: "Technical support",
        description:
          "Get assistance with website features, account access and technical issues.",
      },
      {
        id: "03",
        title: "Share feedback",
        description:
          "Send suggestions and feedback to help improve our community website.",
      },
    ],
  },

  privacy: {
    pageName: "Privacy policy",
    subtitle: "Your privacy matters",
    smallText: "Here to help",
    heading: "Read our approach",
    description:
      "Learn how personal information may be collected, used, stored and protected when using this website.",
    buttonText: "Read privacy policy",
  },

  cookies: {
    pageName: "Cookie policy",
    subtitle: "Clear information about cookies",
    smallText: "Here to help",
    heading: "Cookie information",
    description:
      "Understand how cookies and similar technologies may be used on this website.",
    buttonText: "Read cookie policy",
  },

  terms: {
    pageName: "Terms and conditions",
    subtitle: "Using this website",
    smallText: "Here to help",
    heading: "Read terms",
    description:
      "Review the terms and conditions for using this website and its services.",
    buttonText: "Read terms",
  },

  accessibility: {
    pageName: "Accessibility",
    subtitle: "A website for everyone",
    smallText: "Here to help",
    heading: "Accessibility support",
    description:
      "We aim to make this website clear and usable across screen sizes and with keyboard navigation.",
    buttonText: "Accessibility information",

    cardInfo: [
      {
        id: "01",
        title: "Accessible navigation",
        description:
          "Explore clear navigation and consistent layouts across website pages.",
      },
      {
        id: "02",
        title: "Keyboard accessibility",
        description:
          "Use keyboard-friendly controls and navigation wherever supported.",
      },
      {
        id: "03",
        title: "Readable content",
        description:
          "We aim to provide readable text, useful descriptions and responsive layouts.",
      },
    ],
  },

  child_protection: {
    pageName: "Child protection",
    subtitle: "Safe participation for young people",
    smallText: "Here to help",
    heading: "Safety guidance",
    description:
      "Children should participate in animal-related activities with appropriate adult supervision.",
    buttonText: "Read safety guidance",
  },

  safeguarding: {
    pageName: "Safeguarding",
    subtitle: "Respect, safety and dignity",
    smallText: "Here to help",
    heading: "Safeguarding guidance",
    description:
      "Animal welfare and human safety are central to our community. Follow established safeguarding procedures.",
    buttonText: "Learn more",
  },

  login_signup: {
    pageName: "Sign in / Sign up",
    subtitle: "Welcome back",
    smallText: "Here to help",
    heading: "Sign in",
    description:
      "Sign in or create an account to access your pet-related services.",
    buttonText: "Sign in",
  },

  basket: {
    pageName: "Your basket",
    subtitle: "Your basket is ready for something useful",
    smallText: "Here to help",
    heading: "Your basket is ready for something useful",
    description:
      "Review your selected products before continuing shopping. Checkout and payment processing are not connected.",
    buttonText: "Continue shopping",
  },
};

export default pageContent;

export const images = [
  "photo-1548199973-03cce0bbc87b",
  "photo-1517849845537-4d257902454a",
  "photo-1450778869180-41d0601e046e",
  "photo-1544568100-847a948585b9",
];
