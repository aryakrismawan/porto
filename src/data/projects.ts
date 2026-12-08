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
    subtitle: "AI Outbound Agent for Home-Loan (KPR) Lead Qualification",
    category: "AI Agent",
    description:
      "An AI outbound campaign console that qualifies Indonesian home-loan leads, extracting financial details from calls with evidence-checked LLM output.",
    image: kprAgentShot,
    imageFit: "cover",
    tech: [
      "LLM",
      "Structured Extraction",
      "Hallucination Guard",
      "Rule-based Parser",
      "Intent Detection",
      "Web Dashboard",
    ],
    liveUrl: "https://arya.socialyze.me/login",
    embeddable: false,
    overview:
      "KPR Agent99 runs AI outbound calls that qualify home-loan (KPR) leads in Indonesian. The agent detects the customer's intent and extracts financial fields such as monthly installments and interest rates, including colloquial forms like \"sekitar 4,5 juta\" or \"8 koma 5 persen\". For each field, the LLM returns a normalized value plus a verbatim quote, and a guard keeps the value only if that quote appears in the customer's own words. Unverified values become null, are logged, and are confirmed in a human follow-up. If the whole LLM call fails (API error, refusal, truncated output, or invalid JSON), a deterministic rules extractor takes over.",
    keyInsight: [
      "Evidence over trust: every extracted number must cite the customer's own words, and quotes from the agent's turns are excluded so the model can't cite its own question.",
      "In financial qualification, a missing number is safer than a wrong one, so dropped fields stay empty for human confirmation instead of being guessed.",
      "Targeted probes found that the guard checks the quote, not the number, so the next step is to parse the quote and require it to match the value (±1% for money, ±0.05 points for rates).",
    ],
    outcome: [
      "Lead qualification from natural Indonesian conversation, with each financial value traceable to the customer's words.",
      "Keeps working when the LLM fails, thanks to the deterministic rules fallback.",
      "Tested across 21 conversation scenarios, which caught and fixed intent errors such as a mid-call \"tidak tertarik\" not being honored.",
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
