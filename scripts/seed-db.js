import { initializeApp } from "firebase/app";
import { getFirestore, doc, setDoc } from "firebase/firestore";

const firebaseConfig = {
  apiKey: process.env.VITE_FIREBASE_API_KEY,
  authDomain: process.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: process.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.VITE_FIREBASE_APP_ID,
};

if (!firebaseConfig.apiKey || !firebaseConfig.projectId || firebaseConfig.projectId.includes("your-firebase")) {
  process.stderr.write("Error: Please set your active VITE_FIREBASE variables in the .env file before running seed.\n");
  process.exit(1);
}

process.stdout.write(`Initializing Firebase for Project ID: ${firebaseConfig.projectId}\n`);

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

const defaultPortfolios = [
  {
    id: "portfolio-1",
    rank: 1,
    title: "Wedding Stage & Mandap Setup",
    description: "Stage layout featuring floral arches, warm ambient illumination, and seating arrangements for a wedding in {{NEEDS_REAL: wedding venue/city}}.",
    img: "/assets/portfolio_wedding.png",
    category: "Bespoke Weddings",
    tags: ["Bespoke Weddings", "Stage Decor"]
  },
  {
    id: "portfolio-2",
    rank: 2,
    title: "Corporate Stage & Display Setup",
    description: "Structured stage design with wide LED backdrop and spotlighting for an annual enterprise launch in {{NEEDS_REAL: event city}}.",
    img: "/assets/portfolio_corporate.png",
    category: "Corporate Events",
    tags: ["Corporate Events", "Stage Production"]
  },
  {
    id: "portfolio-3",
    rank: 3,
    title: "Residential Living Space",
    description: "Living room interior featuring dark oak wall paneling, custom brushed brass trims, and concealed lighting in {{NEEDS_REAL: residential location}}.",
    img: "/assets/portfolio_interior_living.png",
    category: "Residential Interiors",
    tags: ["Residential Interiors", "Living Room"]
  },
  {
    id: "portfolio-4",
    rank: 4,
    title: "Commercial Terrace & Reception",
    description: "Commercial showroom and terrace layout using natural stone tiling and weatherproof wood finishes in {{NEEDS_REAL: commercial location}}.",
    img: "/assets/hero_bg.png",
    category: "Commercial Interiors",
    tags: ["Commercial Interiors", "Showroom"]
  },
  {
    id: "portfolio-5",
    rank: 5,
    title: "Studio Workspace & Meeting Room",
    description: "Architectural workspace showcasing textured concrete wall surfaces, oak slat partitions, and glass enclosures in {{NEEDS_REAL: office location}}.",
    img: "/assets/about_bg.png",
    category: "Commercial Interiors",
    tags: ["Commercial Interiors", "Workspace"]
  },
  {
    id: "portfolio-6",
    rank: 6,
    title: "Master Bedroom Suite",
    description: "Residential bedroom suite with custom wardrobe joinery and warm accent light profiles in {{NEEDS_REAL: residence city}}.",
    img: "/assets/portfolio_interior_living.png",
    category: "Residential Interiors",
    tags: ["Residential Interiors", "Bedroom"]
  }
];

const defaultTestimonials = [
  {
    id: "testimonial-1",
    rank: 1,
    name: "{{NEEDS_REAL: Client Name}}",
    description: "{{NEEDS_REAL: Verified client feedback on residential interior project}}",
    workingtitle: "{{NEEDS_REAL: Client Title / Residence Location}}",
    tags: ["rating-5", "CR"],
    portfolioId: "portfolio-3"
  },
  {
    id: "testimonial-2",
    rank: 2,
    name: "{{NEEDS_REAL: Client Name}}",
    description: "{{NEEDS_REAL: Verified client feedback on corporate event staging}}",
    workingtitle: "{{NEEDS_REAL: Client Title / Company Name}}",
    tags: ["rating-5", "CC"],
    portfolioId: "portfolio-2"
  },
  {
    id: "testimonial-3",
    rank: 3,
    name: "{{NEEDS_REAL: Client Name}}",
    description: "{{NEEDS_REAL: Verified client feedback on wedding design and execution}}",
    workingtitle: "{{NEEDS_REAL: Client Title / Event City}}",
    tags: ["rating-5", "CW"],
    portfolioId: "portfolio-1"
  }
];

async function seed() {
  try {
    process.stdout.write("Starting Firestore seed...\n");
    
    process.stdout.write("Seeding portfolios collection...\n");
    for (const p of defaultPortfolios) {
      await setDoc(doc(db, "portfolios", p.id), {
        rank: p.rank,
        title: p.title,
        description: p.description,
        img: p.img,
        category: p.category,
        tags: p.tags
      });
      process.stdout.write(`  + Seeded Portfolio: "${p.title}"\n`);
    }

    process.stdout.write("Seeding testimonials collection...\n");
    for (const t of defaultTestimonials) {
      await setDoc(doc(db, "testimonials", t.id), {
        rank: t.rank,
        name: t.name,
        description: t.description,
        workingtitle: t.workingtitle,
        tags: t.tags,
        portfolioId: t.portfolioId
      });
      process.stdout.write(`  + Seeded Testimonial: "${t.name}"\n`);
    }

    process.stdout.write("\nDatabase seeded successfully!\n");
    process.exit(0);
  } catch (err) {
    process.stderr.write(`Seeding failed: ${err.message}\n`);
    process.exit(1);
  }
}

seed();
