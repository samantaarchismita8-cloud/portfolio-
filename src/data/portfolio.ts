// Paths beginning with / refer to files in public/. Keep only public information here.
export interface Profile {
  name: string;
  email: string;
  location: string;
  degree: string;
  university: string;
  portrait: string | null;
  resume: string | null;
  kit: string | null;
  intro: string;
  about: string[];
}
export const person: Profile = {
  name: "Archismita Samanta",
  email: "samantaarchismita8@gmail.com",
  location: "West Bengal, India",
  degree: "B.Tech CSE (Data Science)",
  university: "Brainware University",
  portrait: null,
  resume: "/resume/Archismita-Samanta-Resume.pdf",
  kit: "/resume/Archismita-Samanta-Media-Kit.pdf",
  intro:
    "Exploring the world of technology, creating meaningful digital experiences, and collaborating with brands through authentic storytelling.",
  about: [
    "I’m a second-year Computer Science and Engineering student at Brainware University, specialising in Data Science. I’m learning how to break a problem down in C and Python, and how to ask better questions of data with SQL.",
    "On Instagram and YouTube, you’ll find me as Ruth. I film everything from a Dashami get-ready-with-me to the street food I discover in Kolkata. I also work with brands to show how a product fits into a real day.",
    "I love the moment when an idea clicks for someone. It’s what draws me to public speaking, creative design and the way people interact with AI tools.",
  ],
};
export const social = {
  LinkedIn: "https://www.linkedin.com/in/archismita-samanta-a92643309/",
  GitHub: "https://github.com/samantaarchismita8-cloud",
  Instagram: "https://www.instagram.com/bbly_bubble24/",
  YouTube: "https://youtube.com/@ruth_ugc24",
  X: "https://x.com/ArchiSamanta",
};
export const navigation = [
  ["home", "Home"],
  ["about", "About"],
  ["tech", "Tech Journey"],
  ["creator", "Creator Journey"],
  ["projects", "Projects"],
  ["achievements", "Achievements"],
  ["contact", "Contact"],
] as const;
export const roles = [
  person.degree + " Student",
  "Aspiring Tech Professional",
  "Content & UGC Creator",
];
export const collabSubject = "Brand collaboration with Archismita Samanta";
export const stats = {
  checked: "15 December 2026",
  instagram: "1,218",
  youtube: "856",
  views: "13,187",
  videos: 22,
};
export const skills = [
  {
    name: "Programming",
    items: [
      {
        icon: "c",
        name: "C programming",
        level: "Beginner",
        text: "Practising loops, arrays and functions, including a Quick Sort implementation.",
      },
      {
        icon: "python",
        name: "Python",
        level: "Beginner",
        text: "Writing small programs with variables, conditions, loops and lists.",
      },
      {
        icon: "database",
        name: "SQL",
        level: "Learning",
        text: "Exploring how to filter, sort and retrieve records from a table.",
      },
    ],
  },
  {
    name: "Artificial intelligence",
    items: [
      {
        icon: "brain",
        name: "AI fundamentals",
        level: "Fundamentals",
        text: "Exploring how data and patterns help a model make predictions.",
      },
      {
        icon: "spark",
        name: "Generative AI",
        level: "Fundamentals",
        text: "Trying different prompts and checking how the output changes.",
      },
      {
        icon: "agent",
        name: "Agentic AI",
        level: "Fundamentals",
        text: "Learning how AI applications can plan steps and use tools.",
      },
    ],
  },
  {
    name: "Design",
    items: [
      {
        icon: "ux",
        name: "UI/UX design",
        level: "Fundamentals",
        text: "Studying how layout, hierarchy and feedback guide people through an interface.",
      },
      {
        icon: "tools",
        name: "Creative digital tools",
        level: "Familiar with",
        text: "Experimenting with framing, cuts and pacing for short videos.",
      },
      {
        icon: "visual",
        name: "Visual communication",
        level: "Fundamentals",
        text: "Using contrast, colour and typography to make the main idea easier to see.",
      },
    ],
  },
] as const;
export interface Project {
  title: string;
  type: string;
  description: string;
  stack: string[];
  contribution: string;
  repo?: string;
  image?: string;
  demo?: "sort";
}
export const projects: Project[] = [
  {
    title: "Adaptive Sorting Algorithm Selection System Using C",
    type: "Academic mini-project",
    description:
      "A group project exploring the choice of sorting algorithm. My part focused on Quick Sort, which divides an array around a pivot and then sorts the smaller groups.",
    stack: ["C", "Algorithms"],
    contribution: "Quick Sort implementation",
    demo: "sort",
  },
];
export interface Story {
  category: string;
  title: string;
  format: string;
  cover: string;
  url?: string;
  video?: string;
  concept?: boolean;
  description: string;
}
const short = (id: string) => "https://www.youtube.com/shorts/" + id;
export const stories: Story[] = [
  {
    category: "Beauty & Skincare",
    title: "A closer look at body scrub",
    format: "Product spotlight",
    cover: "/creator-content/skin.webp",
    url: short("rNaQJfT8SMk"),
    description: "A short feature on Niramay Medico’s body and face scrub.",
  },
  {
    category: "Makeup",
    title: "Get ready with me for Dashami",
    format: "Get ready with me",
    cover: "/creator-content/makeup.webp",
    url: short("T0oBCTb3Fn8"),
    description: "My getting-ready routine on the last day of Durga Puja.",
  },
  {
    category: "Lifestyle",
    title: "A day in college",
    format: "Mini vlog",
    cover: "/creator-content/life.webp",
    url: short("Ils0mo9AzOI"),
    description:
      "A few moments from student life, cut into a short campus diary.",
  },
  {
    category: "Fashion",
    title: "Lac bangles in Kolkata",
    format: "Accessories",
    cover: "/creator-content/fashion.webp",
    url: short("ydVW1411oOk"),
    description:
      "A look at the colours and details of traditional lac bangles.",
  },
  {
    category: "Food & Cafes",
    title: "Darjeeling-style street food",
    format: "Food diary",
    cover: "/creator-content/food.webp",
    url: short("XEDKTKDt8RE"),
    description: "A Kolkata street food stop at Laphing Food Centre.",
  },
  {
    category: "UGC & Brands",
    title: "From parcel to first try",
    format: "Unboxing concept",
    cover: "/creator-content/gift.webp",
    concept: true,
    description:
      "A campaign idea for a new launch. Start with the sound of the wrapping, cut to the first reveal, then show the product in a morning routine.",
  },
];
export const instagramReel =
  "https://www.instagram.com/bbly_bubble24/reel/DfrHOjhxFGG/";
export const services = [
  "UGC videos",
  "Product reviews",
  "Unboxing videos",
  "Sponsored Reels",
  "Instagram Stories",
  "Brand promotions",
  "Lifestyle campaigns",
  "Food & cafe collaborations",
];
export const partners: { name: string; proof: string; logo?: string }[] = [];
export const beyond = [
  {
    title: "Speaking & presenting",
    icon: "voice",
    text: "When I present, I like to start with a question people recognise and build the explanation around an example.",
  },
  {
    title: "Creative thinking",
    icon: "light",
    text: "A new tool or a tricky concept gives me a reason to experiment. Sometimes the clearest explanation is a short video.",
  },
  {
    title: "Working with people",
    icon: "team",
    text: "I enjoy meeting new people, sharing ideas and agreeing on what each person can deliver. A clear timeline leaves room for changes.",
  },
] as const;
export interface Milestone {
  name: string;
  detail: string;
  type: string;
  url: string;
  year: number;
}
export const achievements: Milestone[] = [
  {
    name: "SAP Inside Track Kolkata",
    detail:
      "I attended the Business AI Edition and heard industry speakers discuss how companies use AI in their work.",
    year: 2026,
    type: "Event attendee",
    url: "https://www.linkedin.com/feed/update/urn:li:activity:7532048937373810690/",
  },
];
export const invitation =
  "I’m always interested in meaningful collaborations, exciting opportunities, creative projects, and connections with people who love building something valuable.";
export const seo = {
  title: person.name + " | Tech Enthusiast, CSE Student & UGC Creator",
  description:
    "Explore the portfolio of " +
    person.name +
    ", a B.Tech CSE (Data Science) student, technology enthusiast, and content creator passionate about AI, programming, creative design, and brand collaborations.",
};
