export interface Hackathon {
  id: string;
  name: string;
  year: number;
  track: string;
  team: string;
  project: string;
  place: string;
  description: string;
  contributors: string[];
  link?: string;
  showcase?: string;
  certificateLinks?: string[];
  prize?: string;
  npm?: string;
}

const hackathons: Hackathon[] = [
  {
    id: "eth-online-2026",
    name: "ETHONLINE 2026",
    year: 2026,
    track: "Circle CCTP, USDC, Cross-Chain Payments",
    team: "",
    project: "Arca",
    place: "",
    description:
      "Production-grade, USDC-native cross-chain membership and subscription infrastructure for Web3. Features USDC-as-gas on Arc blockchain, native Circle CCTP bridging, Circle Programmable Wallets, and EIP-712 recurring payments with sub-second finality.",
    link: "https://github.com/Vishal-770/arca",
    showcase: "https://ethglobal.com/showcase/arca-kw3zh",
    contributors: ["Vishal Prabhu"],
    certificateLinks: [
      "https://drive.google.com/file/d/1lfY9mnHe-CtwlGfJZwC760JHSB0kLPHX/view?usp=sharing",
    ],
  },
  {
    id: "ethglobal-mumbai-2026",
    name: "ETHGlobal Mumbai 2026",
    year: 2026,
    track: "Post-Quantum, Privacy, Zero-Knowledge",
    team: "",
    project: "Topi",
    place: "",
    description:
      "Post-quantum private payments on Ethereum built on EIP-8141 frame transactions without elliptic curves or pairings. Combines Spartan-WHIR zero-knowledge spend proofs with leanVM recursion, leanSPHINCS hash-based signatures, an X-Wing KEM-Sphinx mixnet, an ERC-8421 privacy mempool, and a Lean 4 formal verification model.",
    link: "https://github.com/Naveen-6087/topi",
    showcase: "https://ethglobal.com/showcase/topi-sz3a9",
    contributors: ["Vishal Prabhu", "Naveen V"],
    certificateLinks: [
      "https://drive.google.com/file/d/147r1SeAa39SqcLShgUh6OtMG64DfvXBa/view?usp=sharing",
    ],
  },
  {
    id: "agentic-markets-2026",
    name: "ETHGlobal Agentic Markets",
    year: 2026,
    track: "AI Agents, Account Abstraction, MPC",
    team: "",
    project: "Writarc",
    place: "",
    description:
      "Writarc is a governed workflow orchestration platform for AI agents that separates off-chain reasoning from on-chain financial authority. Features a visual DAG studio and deterministic compiler (19 node types), an MCP bridge (@writarc/agent-connector) for Claude Code and Codex, and Bloxchain governance with WorkflowVault spending caps, EIP-712 approvals, and 2-of-2 DKLs23 MPC threshold signing on Base Sepolia.",
    link: "https://github.com/Vishal-770/writarc",
    showcase: "https://ethglobal.com/showcase/writarc-ztv4g",
    npm: "https://www.npmjs.com/package/@writarc/agent-connector",
    contributors: ["Vishal Prabhu"],
    certificateLinks: [
      "https://drive.google.com/file/d/1HhKhok-aXrZrooUMtNM4dcyC450fSYDW/view?usp=sharing",
    ],
  },
  {
    id: "arc-night-2026",
    name: "Arc Night",
    year: 2026,
    track: "Security, Developer Tooling",
    team: "Microsoft Innovations Club VITC",
    project: "envtrap",
    place: "3rd Place",
    prize: "Third Prize",
    description:
      "An npm package and CLI tool for Node.js applications that tracks environment secrets at runtime and prevents them from being leaked through logs, network requests, DNS queries, or subprocesses. It monitors how secrets move through a running process and blocks exfiltration dynamically.",
    link: "https://github.com/envtrap/envtrap-package",
    npm: "https://www.npmjs.com/package/envtrap",
    contributors: ["Vishal Prabhu", "Kopathy K", "SHAILESH K S"],
    certificateLinks: [
      "https://drive.google.com/file/d/1J8OrsSOIAuxw-p4j4x0BcoD6GWY_hfD8/view?usp=sharing",
    ],
  },
  {
    id: "open-agents-2026",
    name: "Open Agents 2026",
    year: 2026,
    track: "Privacy & Identity",
    team: "",
    project: "Zyn Protocol",
    place: "",
    description:
      "Zyn Protocol is a minimalist, high-privacy stealth payment system for ENS. It implements a 'Zero-Link' architecture where identity and financial data are completely decoupled through stateless smart contracts and client-side cryptography. Features include stateless registration, official ENS integration, CCIP-Read resolution, and EIP-5564 compliance.",
    link: "https://github.com/Vishal-770/Zyn-Protocol",
    showcase: "https://ethglobal.com/showcase/zyn-qqj0p",
    contributors: ["Vishal Prabhu"],
    certificateLinks: [
      "https://drive.google.com/file/d/1a5OSjC2n3R0iUl0ji1IJYEYohEzT6BKS/view?usp=drive_link",
    ],
  },
  {
    id: "defy26-2026",
    name: "DeFy26",
    year: 2026,
    track: "Open Innovation",
    team: "Trust me Bro",
    project: "Azoth DAO",
    place: "1st Place",
    description:
      "Azoth DAO is a privacy-first, agentic DAO powered by Inco and Nillion. Features confidential tokens, private voting, hidden proposal amounts, and AI-powered proposal analysis using nilAI and secure metadata storage via nilDB.",
    link: "https://azothdao.vercel.app",
    contributors: [
      "Kunal Singh Dadhwal",
      "Vishal Prabhu",
      "Prazwal Ratti",
      "Frank Xavio",
      "Naveen V",
    ],
    certificateLinks: [
      "https://drive.google.com/file/d/168MzrGiw96s2IS1fi-YZOljwDL1qcdqo/view?usp=drive_link",
      "https://drive.google.com/file/d/1V9lwxN8r-SEyjEEdaSpkUzPs1xue7m1l/view?usp=drive_link",
    ],
    prize: "$400 Inco bounty",
  },
  {
    id: "neutraldao-2025",
    name: "NeutralDAO Hackathon",
    year: 2025,
    track: "Blockchain",
    team: "Git Pusher",
    project: "FlexNFT",
    place: "Second Prize",
    description:
      "FlexNFT is an NFT rental marketplace that enables temporary leasing of NFTs through on-chain rental agreements and time-limited access, increasing accessibility and flexibility of digital ownership.",
    link: "https://github.com/Vishal-770/nft-marketplace",
    contributors: ["Vishal Prabhu", "", ""],
    certificateLinks: [
      "https://drive.google.com/file/d/1rPuz8d6OTLTVOgf3blyrWVU9P5fUrFeg/view?usp=drive_link",
    ],
  },
  {
    id: "eth-online-2025",
    name: "ETHONLINE 2025",
    year: 2025,
    track: "Envio, Hedera",
    team: "",
    project: "Meme Sentinels",
    place: "Top 15%",
    description:
      "Multi-agent DeFi platform with fast Envio indexing, memecoin trading using Hedera Agentkit and A2A.",

    link: "https://github.com/Vishal-770/EthOnline",
    showcase: "https://ethglobal.com/showcase/meme-sentinel-0icnu",
    contributors: ["Vishal Prabhu", "1", "2"],
    certificateLinks: [
      "https://drive.google.com/file/d/1ekwpiaCccbVtVYEByOd8Zapfus76_y_7/view?usp=drive_link",
    ],
  },
  {
    id: "glytch-2025",
    name: "Glytch 2025",
    year: 2025,
    track: "Web3",
    team: "Git Pushers",
    project: "HACKX",
    certificateLinks: [
      "https://drive.google.com/file/d/18xgSfmJ4Q8p4oYmfrJD1FsFfkijktAAK/view?usp=drive_link",
    ],
    place: "Top 8",
    description:
      "HACKX is a decentralized platform that automates hackathon organization: transparent judging, GitHub verification for submissions, on-chain proof of participation and achievement NFTs, and smart contracts for automated reward distribution.",
    link: "https://github.com/GIT-Pushers/Devs",
    contributors: ["Vishal Prabhu", "1", "2", "3", "4", "5"],
  },
  {
    id: "Hackmoney2026-2026",
    name: "Hackmoney 2026",
    year: 2026,
    track: "DeFi",
    team: "",
    project: "Abyss Protocol",
    place: "",
    description:
      "Abyss Protocol is a comprehensive decentralized finance (DeFi) trading platform built on the Sui blockchain, featuring real-time market analytics, advanced trading tools, multi-chain intelligence, and privacy-preserving intent-based trading. The platform integrates with DeepBook V3, Mysten Seal, and NEAR Protocol to deliver a complete trading experience.",
    link: "https://github.com/Vishal-770/sui-tma",
    showcase: "https://ethglobal.com/showcase/abyss-protocol-rz97h",
    contributors: [" ", " ", " ", " "],
    certificateLinks: [
      "https://drive.google.com/file/d/1VhAi2K7OGZvBML-SCIvMthSuHKLRdy0R/view?usp=drive_link",
    ],
  },
];

export default hackathons;
