import rmbImage from "@/assets/rmb.png";
import megsLogo from "@/assets/logo hitam.png";
import kprAgentShot from "@/assets/kpr-agent99.png";
import lkyAiShot from "@/assets/lky-ai.png";

export interface ProjectItem {
  id: number;
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  description: string;
  image: string;
  imageFit?: "cover" | "contain";
  tech: string[];
  liveUrl: string;
  /** false when the site blocks iframes (X-Frame-Options / frame-ancestors) */
  embeddable?: boolean;
  githubUrl?: string;
  overview: string;
  keyInsight: string[];
  outcome: string[];
}

export const projectsData: ProjectItem[] = [
  {
    id: 3,
    slug: "kpr-agent99",
    title: "KPR Agent99",
    subtitle: "AI Outbound Campaign Console",
    category: "AI Web App",
    description:
      "A web console for creating, running, and monitoring AI-driven outbound campaigns.",
    image: kprAgentShot,
    imageFit: "cover",
    tech: ["AI Agents", "LLM", "Web Dashboard", "Authentication"],
    liveUrl: "https://arya.socialyze.me/login",
    embeddable: false,
    overview:
      "KPR Agent99 is a campaign console where AI agents handle outbound outreach. Teams sign in, set up campaigns, and track their progress from a single dashboard.",
    keyInsight: [
      "Outbound work is repetitive, so most of it can be delegated to AI agents while people keep control of the campaign.",
      "A one-click demo account lets visitors explore the console without signing up.",
      "Secure, account-based access keeps each team's campaign data separate.",
    ],
    outcome: [
      "One place to launch and monitor AI outbound campaigns.",
      "Less manual effort spent on outreach.",
      "Live, publicly accessible deployment with a demo login.",
    ],
  },
  {
    id: 4,
    slug: "lky-ai",
    title: "LKY·AI",
    subtitle: "Lee Kuan Yew AI: An Interactive Historical Persona",
    category: "AI · RAG",
    description:
      "A streaming chat app that answers in Lee Kuan Yew's voice, grounded in 73 cited documents through a custom hybrid RAG pipeline.",
    image: lkyAiShot,
    imageFit: "cover",
    tech: [
      "Next.js 15",
      "React 19",
      "TypeScript",
      "Tailwind CSS",
      "FastAPI",
      "Python",
      "ChromaDB",
      "BM25",
      "SQLite",
      "Cloudflare",
    ],
    liveUrl: "https://lky-ai-arya.socialyze.me/",
    embeddable: false,
    overview:
      "LKY·AI is a historical persona chat built on a custom RAG pipeline, without LangChain or LlamaIndex. A Next.js frontend streams answers from a FastAPI backend over Server-Sent Events. Each question goes through query analysis and hybrid retrieval (ChromaDB vectors + BM25, merged with Reciprocal Rank Fusion) over 1,086 chunks from 45 primary transcripts (National Archives of Singapore) and 28 Wikipedia articles. After generation, grounding checks validate citations, verify quotations word for word, and flag post-2015 claims. The model layer is provider-agnostic: Anthropic, OpenAI-compatible, or an extractive fallback with no model.",
    keyInsight: [
      "Hybrid search beat keyword and semantic search alone, reaching Recall@6 of 0.72 with at least one relevant document in the top 6 for every labelled question.",
      "A cross-encoder reranker raised MRR only slightly but added about 2.6 s per query on CPU, so it stays off.",
      "Removing his name before scoring evidence raised in-scope vs out-of-scope accuracy from 93.3% to 95.6%, because his name alone matched his biography.",
    ],
    outcome: [
      "Answers stream with clickable [n] citations, a sources panel, and a grounding report under each reply.",
      "Evaluated on 48 hand-written questions across 10 categories, backed by 37 automated backend tests and a headless-browser test.",
      "Secure deployment: server-side API keys, per-IP rate limiting, and admin-only, validated document uploads.",
    ],
  },
  {
    id: 1,
    slug: "ramahmurahberkah",
    title: "RMB - Ramah Murah Berkah",
    subtitle: "Indonesian Online Store in South Korea",
    category: "E-Commerce",
    description:
      "An online store and product catalog serving the Indonesian community in South Korea.",
    image: rmbImage,
    imageFit: "contain",
    tech: ["React", "TypeScript", "Tailwind CSS", "Vite", "Cloudflare"],
    liveUrl: "https://ramahmurahberkah.com",
    overview:
      "Ramah Murah Berkah (RMB) helps Indonesians living in South Korea buy products from home online, from traditional spices and instant food to daily essentials.",
    keyInsight: [
      "Most customers shop on their phones during work breaks, so the path from product to checkout had to be as short as possible.",
      "Traffic between Korea and Indonesia required a small JavaScript bundle and edge caching to keep the catalog fast.",
      "Clear product categories and visuals built customer trust in ordering online.",
    ],
    outcome: [
      "Faster, easier ordering for the Indonesian community in South Korea.",
      "Average page load under 1.5 seconds on Cloudflare's edge network.",
      "Consistent experience on mobile and desktop.",
    ],
  },
  {
    id: 2,
    slug: "megs-web",
    title: "MEGS Web",
    subtitle: "Interactive Web App & Digital Showcase",
    category: "Web Application",
    description:
      "A fast, modern web app showcasing products and services, hosted on Cloudflare Pages.",
    image: megsLogo,
    imageFit: "contain",
    tech: ["React", "TypeScript", "Tailwind CSS", "Vite", "Cloudflare Pages"],
    liveUrl: "https://megs-web.pages.dev/",
    overview:
      "MEGS Web presents products and services through a fast, interactive interface built with React, TypeScript, and Tailwind CSS.",
    keyInsight: [
      "A dark glassmorphism style needed careful contrast to stay readable.",
      "Modular, type-safe components keep the code easy to maintain and extend.",
      "Deploying on Cloudflare Pages gives a consistently low Time to First Byte worldwide.",
    ],
    outcome: [
      "Lighthouse performance and accessibility scores of 95+.",
      "Smooth 60fps transitions.",
      "Clean, well-structured code ready for new features.",
    ],
  },
];
