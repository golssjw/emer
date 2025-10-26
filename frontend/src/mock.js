// Mock data for Lazarus Exchange

export const mockStats = {
  tvl: "$156,847,293",
  volume24h: "$42,318,567",
  totalUsers: "127,845",
  totalStaked: "387,942,156 $LZRS"
};

export const mockTokenomics = {
  totalSupply: "1,000,000,000",
  allocation: [
    { label: "Community", percentage: 40, color: "#00FFD1" },
    { label: "Liquidity Pool", percentage: 20, color: "#6FD2C0" },
    { label: "Development & Team", percentage: 15, color: "rgba(255, 255, 255, 0.8)" },
    { label: "Marketing & Partnerships", percentage: 15, color: "rgba(255, 255, 255, 0.5)" },
    { label: "Treasury/Reserve", percentage: 10, color: "rgba(255, 255, 255, 0.3)" }
  ]
};

export const mockRoadmap = [
  { quarter: "Q4 2025", milestone: "Fair Launch of $LZRS on four.meme", status: "current" },
  { quarter: "Q1 2026", milestone: "Launch of trading and staking features", status: "upcoming" },
  { quarter: "Q2 2026", milestone: "Cross-chain integration and governance rollout", status: "upcoming" },
  { quarter: "Q3 2026", milestone: "Ecosystem expansion with strategic partnerships", status: "upcoming" }
];

export const mockWalletData = {
  connected: false,
  address: null,
  balance: "0",
  claimableAmount: "0"
};

export const mockTestimonials = [
  {
    name: "Alex M.",
    role: "DeFi Trader",
    content: "Lazarus Exchange offers the transparency and security I've been looking for. The UI is clean and intuitive."
  },
  {
    name: "Sarah K.",
    role: "Yield Farmer",
    content: "Best staking rewards in the space. The fair launch model gives everyone an equal opportunity."
  },
  {
    name: "David L.",
    role: "Crypto Investor",
    content: "Finally, a DeFi platform that puts community first. Excited for the future of $LZRS."
  }
];

export const mockEcosystemFeatures = [
  {
    title: "Decentralized Exchange (DEX)",
    description: "Fast, low-cost trading with AMM (Automated Market Maker) functionality. Trade any token pair with minimal slippage.",
    icon: "exchange"
  },
  {
    title: "Yield Farming",
    description: "Earn $LZRS by providing liquidity to pools. Multiple farming opportunities with competitive APY rates.",
    icon: "farming"
  },
  {
    title: "Staking",
    description: "Lock $LZRS to earn rewards and participate in governance. Flexible staking periods with attractive returns.",
    icon: "staking"
  },
  {
    title: "Governance",
    description: "$LZRS holders can vote on protocol upgrades and proposals. Shape the future of Lazarus Exchange.",
    icon: "governance"
  },
  {
    title: "Cross-Chain Integration",
    description: "Plans for interoperability with major blockchains including Ethereum, BNB Chain, and Solana.",
    icon: "crosschain"
  },
  {
    title: "Security First",
    description: "Audited smart contracts and bug bounty programs ensure your assets are always protected.",
    icon: "security"
  }
];

export const mockFAQs = [
  {
    question: "How do I claim my $LZRS tokens?",
    answer: "Connect your wallet, verify your eligibility, and click the claim button. Tokens will be transferred to your wallet instantly."
  },
  {
    question: "What wallets are supported?",
    answer: "We support MetaMask, WalletConnect, Coinbase Wallet, and all major Web3 wallets."
  },
  {
    question: "When is the fair launch?",
    answer: "$LZRS will launch on four.meme in Q4 2025. Follow our social channels for exact dates."
  },
  {
    question: "Are there any vesting periods?",
    answer: "Community allocations have no vesting. Team and development tokens are vested over 2 years for long-term alignment."
  }
];