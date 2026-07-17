import papeer from "../assets/images/papeer.png";
import byn from "../assets/images/byn-project.png";
import parinama from "../assets/images/parinama.png";
import akdream from "../assets/images/akdream.png";
import liftProject from "../assets/images/lift-project.png";
import portfolio from "../assets/images/anji-portfolio.png";
// import vkDigital from "../assets/images/vkd-digi.png"; // hidden project
import careers from "../assets/images/careers-bsit.png";
import Bakery from "../assets/images/bakery-website.png";

export const projects = [
  {
    title: "PAPEER — Local Commerce Platform",
    description:
      "A platform connecting local shops by giving every store a free website and a unique QR scanner — customers simply scan a shop's code to browse and place orders instantly. Built to support all categories including grocery, supermarket, and restaurants, with more on the way.",
    image: papeer,
    tech: ["Next.js", "Node.js", "Tailwind CSS", "PostgreSQL", "Prisma"],
    live: "https://www.papeer.in/",
    type: "Platform",
  },

  {
    title: "BYN Global Website",
    description:
      "A corporate website built for BYN Global to present services, brand identity, and business offerings with a clean, professional, and responsive design focused on credibility and clarity.",
    image: byn,
    tech: ["React", "Tailwind CSS", "SEO Optimization"],
    live: "https://bynglobal.org/",
    type: "Web",
  },

  {
    title: "Parinama Ayurveda",
    description:
      "An Ayurvedic wellness e-commerce site for Parinama Ayurveda showcasing herbal products with certifications, a product catalog, and an engaging, mobile-first storefront designed to build trust and drive sales.",
    image: parinama,
    tech: ["React", "Tailwind CSS", "E-Commerce"],
    live: "https://parinamaayurveda.com/",
    type: "E-Commerce",
  },

  {
    title: "AK Dream Vista",
    description:
      "A real-estate marketplace connecting buyers and sellers directly, with property search by ID, status, and type, plus listings for buying, selling, construction, and elevator services in a clean, responsive UI.",
    image: akdream,
    tech: ["React", "Node.js", "Tailwind CSS"],
    live: "https://akdreamvista.com/",
    type: "Real Estate",
  },

  {
    title: "Lift Management System",
    description:
      "A professional lift management platform showcasing elevator services, products, and maintenance offerings, supported by an admin-managed backend for content and service updates.",
    image: liftProject,
    tech: ["React", "FastAPI", "Python", "Tailwind CSS"],
    live: "https://stirring-lebkuchen-4b1b3a.netlify.app/",
    type: "Web",
  },

  // Hidden (kept for later) — VK Digital Solutions Website
  // {
  //   title: "VK Digital Solutions Website",
  //   description:
  //     "A corporate website for a digital services company featuring service listings, contact management, and a responsive UI designed to convert visitors into leads.",
  //   image: vkDigital,
  //   tech: ["React", "Node.js", "MongoDB"],
  //   live: "https://vkdigisolutions.com/",
  //   type: "Web",
  // },

  {
    title: "Careers Management System",
    description:
      "A recruitment management platform enabling candidates to apply for jobs and administrators to manage applications, resumes, and hiring workflows efficiently.",
    image: careers,
    tech: ["PHP", "MySQL", "Bootstrap"],
    live: "https://careers.bsitsoftware.com/",
    type: "Web",
  },
  {
    title: "Bakery Business Website",
    description:
      "A modern bakery website designed to showcase products, daily specials, and brand identity with an inviting UI, smooth navigation, and mobile-first responsiveness.",
    image: Bakery,
    tech: ["React", "Tailwind CSS", "Responsive Design"],
    live: "https://rama-anji.github.io/bakery-website/",
    type: "Web",
  },
  {
    title: "Personal Portfolio Website",
    description:
      "A modern personal portfolio showcasing projects, skills, and experience with a clean UI, responsive design, and performance-focused implementation.",
    image: portfolio,
    tech: ["React", "Tailwind CSS"],
    live: "https://rama-anji.github.io/Anjaneyulu-Ravi-portfoliowebsite/",
    type: "Web",
  },
];
