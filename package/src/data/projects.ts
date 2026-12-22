import rentMyThingsThumbnail from "@/assets/rent-my-things.png";

export type Project = {
  title: string;
  tagline: string;
  description: string;
  aiDescription?: string;
  image?: string;
  tags: string[];
  live?: string;
  repo: string;
  caseStudy: { problem: string; approach: string; outcome: string };
  gradient: string;
  emoji: string;
};

export const projects: Project[] = [
  {
    title: "RentMyThings",
    tagline: "Full-stack rental marketplace",
    description:
      "A rental marketplace for discovering available items and managing listings, rental requests, and payments. The React frontend connects to a Spring Boot REST API backed by MySQL, with authentication and renter, owner, and admin workflows.",
    image: rentMyThingsThumbnail,
    tags: ["Java", "Spring Boot", "React", "MySQL", "REST API", "JWT", "Razorpay"],
    live: "https://rent-my-things.vercel.app/",
    repo: "https://github.com/b3bavin/RentMyThings",
    emoji: "🛍️",
    gradient: "linear-gradient(135deg,#f97316,#c2410c)",
    caseStudy: {
      problem:
        "Finding and renting useful items calls for a simple way to browse listings and manage the rental process.",
      approach:
        "Built a React marketplace connected to a Spring Boot REST API, using MySQL for persistence and adding authentication, item and category management, renter and owner workflows, and payment support.",
      outcome:
        "Brings item discovery, rental activity, and payment workflows together in one full-stack application.",
    },
  },
  {
    title: "Expense Tracker",
    tagline: "Desktop finance visualization",
    description: "Categorize spending, compute insights, and render charts that make financial habits instantly clear.",
    tags: ["Python", "Tkinter", "NumPy", "Matplotlib", "Pandas"],
    live: "#",
    repo: "https://github.com/b3bavin",
    emoji: "💸",
    gradient: "linear-gradient(135deg,#7c3aed,#4338ca)",
    caseStudy: {
      problem: "Personal spending was opaque — hard to see where money leaked each month.",
      approach: "Built a native desktop app in Python/Tkinter with NumPy analytics and Matplotlib charts (pie, bar, trend).",
      outcome: "A single place to log expenses, tag categories, and get instant visual insight into monthly habits.",
    },
  },
];
