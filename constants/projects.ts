export const projects = [
  {
    id: "deskly",
    title: "Deskly — Desktop Companion (Electron to Rust/Tauri Rewrite)",
    url: "https://github.com/deskly-app/deskly",
    description:
      "A cross-platform desktop application for VIT student management, rewritten from Electron (Next.js/TypeScript) to Rust and Tauri. This rewrite reduced the application bundle size from 160MB to a mere 4MB, significantly optimizing startup time, CPU usage, and memory footprints.",
    tags: [
      "Rust",
      "Tauri",
      "Electron",
      "Next.js",
      "TypeScript",
      "Performance",
    ],
  },
  {
    id: "logrix",
    title: "Logrix — Ultra-Fast, Kubernetes-Native EVM Indexer in Rust",
    url: "https://github.com/Vishal-770/Logrix",
    description:
      "An ultra-fast, Kubernetes-native EVM blockchain event indexer built in Rust. Features vectorized PostgreSQL ingestion (>20,000 events/sec), reorg-safe atomic rollbacks, dual hot/cold tiering with zstd S3 archival, and TypeScript SDK handler authoring via sandboxed WebAssembly.",
    tags: [
      "Rust",
      "EVM",
      "Blockchain Indexer",
      "Kubernetes",
      "PostgreSQL",
      "WebAssembly",
      "TypeScript SDK",
    ],
  },
  {
    id: "envtrap",
    title: "envtrap — Runtime Environment Secret Protection CLI & NPM Package",
    url: "https://github.com/envtrap/envtrap-package",
    description:
      "A runtime environment secret protection tool and CLI for Node.js. It monitors how environment secrets are accessed and used while the application is running, actively blocking exfiltration attempts through outbound HTTPS traffic, DNS queries, subprocesses, and log streams. Available on npm as 'envtrap'.",
    tags: [
      "Node.js",
      "NPM Package",
      "CLI Tool",
      "Security",
      "Developer Tooling",
      "Cybersecurity",
    ],
  },
  {
    id: "whatsapp-audio-stickers",
    title: "Reel to Sticker — WhatsApp Sound Stickers from Instagram Reels",
    url: "https://github.com/Vishal-770/whatsapp-audio-stickers",
    description:
      "A Chromium extension that turns 1–10 seconds of an Instagram Reel or video post into an animated WhatsApp sticker with sound. Features interactive waveform trimming, client-side 512×512 WebP and mono Ogg Opus export, and direct sending to WhatsApp Web with zero backend dependencies.",
    tags: [
      "Chromium Extension",
      "JavaScript",
      "WebP",
      "Ogg Opus",
      "WhatsApp Web",
      "Media Processing",
    ],
  },
  {
    id: "arca",
    title: "Arca Protocol — USDC-native Membership Infrastructure",
    url: "https://github.com/Vishal-770/arca",
    description:
      "Production-grade, USDC-native membership infrastructure for Web3. Features USDC-as-gas on Arc blockchain, native Circle CCTP bridging, and programmable wallets for automated subscriptions. Built with Next.js 15, Circle SDK, and Privy.",
    tags: [
      "Arc Blockchain",
      "Circle CCTP",
      "USDC",
      "Next.js 15",
      "Web3 Payments",
      "Solidity",
    ],
  },
  {
    id: "azoth-protocol",
    title: "Azoth Protocol — Privacy-first Confidential Governance",
    url: "https://github.com/Vishal-770/AZOTH-DAO",
    description:
      "Complete confidential governance system built with Inco's Trusted Execution Environment (TEE). Features encrypted voting, confidential balances (cUSDC/cGOV), and zero-signature UX via session keys. Integrates TEE-based AI agents for privacy-preserving proposal analysis.",
    tags: [
      "Inco TEE",
      "Privacy",
      "Governance",
      "DAO",
      "Next.js 16",
      "Solidity",
      "AI Agents",
    ],
  },
  {
    id: "meme-sentinels",
    title: "Meme Sentinels — AI-powered DeFi Intelligence",
    url: "https://github.com/Vishal-770/EthOnline",
    description:
      "AI-driven memecoin intelligence: multi-agent token discovery, on-chain scoring via Envio Hypersync, social sentiment, wallet tracking, and secured AI-assisted trading with Hedera HCS audit logs.",
    tags: [
      "Next.js",
      "AI Agents",
      "Envio Hypersync",
      "Hedera",
      "Viem",
      "Wagmi",
      "DeFi",
    ],
  },
  {
    id: "link-layer",
    title: "LinkLayer — Enterprise-Grade URL Infrastructure",
    url: "https://github.com/Vishal-770/Link-Layer",
    description:
      "High-performance link management platform featuring sub-millisecond redirections (Redis), military-grade security (Google Safe Browsing), interactive geo-analytics maps, and deep visitor fingerprinting. Built with Next.js 15, Better Auth, and Tailwind CSS 4.",
    tags: [
      "Next.js 15",
      "MongoDB",
      "Redis",
      "Better Auth",
      "Cybersecurity",
      "Analytics",
      "Tailwind CSS 4",
    ],
  },
  {
    id: "flow402",
    title: "Flow402 — x402 API Marketplace",
    url: "https://github.com/Vishal-770/Flow402",
    description:
      "A marketplace where users can list their APIs and earn ERC-20 tokens via the x402 protocol. Features automated payments, usage tracking, and seamless Web3 integrations. Built with Next.js, NestJS, Redis, PostgreSQL, and Thirdweb.",
    tags: [
      "x402",
      "Next.js",
      "NestJS",
      "Redis",
      "PostgreSQL",
      "Thirdweb",
      "Web3",
    ],
  },
  {
    id: "circulate",
    title: "Circulate — The Universal Bridge",
    url: "https://github.com/Vishal-770/Circulate",
    description:
      "High-performance cross-chain bridge for seamless USDC transfers across 15+ testnet ecosystems. Built with Circle Bridge Kit v2 and CCTP, featuring Privy Smart Wallets (ERC-4337) for atomic transaction batching and real-time bridge tracking.",
    tags: [
      "Cross-chain",
      "Circle CCTP",
      "ERC-4337",
      "Privy",
      "Viem",
      "Next.js 15",
    ],
  },
  {
    id: "zyn-protocol",
    title: "Zyn Protocol — Privacy-first Stealth Payments",
    url: "https://github.com/Vishal-770/Zyn-Protocol",
    description:
      "A minimalist, high-privacy stealth payment system for ENS using 'Zero-Link' architecture. Decouples identity and financial data via stateless smart contracts and client-side cryptography. EIP-5564 compliant with CCIP-Read resolution.",
    tags: [
      "ENS",
      "Privacy",
      "Solidity",
      "Cryptography",
      "EIP-5564",
      "CCIP-Read",
      "Next.js",
    ],
  },
  {
    id: "twoline",
    title: "TwoLine — AI Medical Partner (Frontend Design)",
    url: "https://github.com/Vishal-770/TwoLine",
    description:
      "A high-end frontend healthcare landing page designed with Next.js 15. Features premium animations (Framer Motion), smooth scrolling (Lenis), and a polished UI showcasing AI medical tools and EHR integrations.",
    tags: [
      "Frontend Design",
      "Next.js 15",
      "TypeScript",
      "Framer Motion",
      "Lenis",
      "Tailwind CSS v4",
    ],
  },
  {
    id: "feature-quest",
    title: "Feature Quest — Team Management & Competition Platform",
    url: "https://github.com/Vishal-770/Feature-Quest",
    description:
      "Comprehensive team management and competition platform featuring secure authentication (Better Auth), administrative controls, competitive leaderboards, and real-time updates. Built with Next.js 16, React 19, MongoDB, and React Query.",
    tags: [
      "Next.js 16",
      "React 19",
      "MongoDB",
      "Better Auth",
      "React Query",
      "Team Management",
    ],
  },
  {
    id: "blockraise",
    title: "BlockRaise DApp — Web3 Crowdfunding",
    url: "https://github.com/Vishal-770/CrowdFundingDapp",
    description:
      "Decentralized crowdfunding platform (Ethereum Sepolia). Creators launch campaigns, backers contribute on-chain; built with Next.js, Thirdweb, Solidity and Hardhat.",
    tags: [
      "Next.js",
      "Solidity",
      "Thirdweb",
      "Hardhat",
      "Framer Motion",
      "Tailwind CSS",
    ],
  },
  {
    id: "nft-marketplace",
    title: "NFT Marketplace — Full Web3 Platform",
    url: "https://nft-marketplace-wheat-xi.vercel.app",
    description:
      "Full-stack NFT marketplace and rental platform: mint, buy, sell, rent NFTs with IPFS storage, royalties (ERC-2981), and rental mechanics. Built with Next.js, Solidity, Hardhat, Pinata/IPFS and Thirdweb integrations.",
    tags: ["Next.js", "Solidity", "Hardhat", "IPFS", "Thirdweb", "Three.js"],
  },
  {
    id: "cusoai",
    title: "Cusoai — AI-Powered Customer Support Triage",
    url: "https://github.com/Vishal-770/Cusoai",
    description:
      "Intelligent customer support platform with a 6-component ML pipeline (FastText, VADER, MiniLM, FAISS, Gemini). Features multimodal input (text, image, voice), RAG-grounded replies, and automated urgency scoring. Processes tickets in under 2 seconds.",
    tags: [
      "FastAPI",
      "Next.js 16",
      "Python",
      "Gemini",
      "RAG",
      "Machine Learning",
      "Multimodal",
    ],
  },
];
