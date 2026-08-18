export type EventItem = {
  id: number;
  type: "Hackathon" | "Competition";
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
};

export const events: EventItem[] = [
  { id: 1, type: "Hackathon", title: "TECHFEST 2026", subtitle: "National AI Hackathon", description: "Build innovative solutions using AI, machine learning, and emerging technologies.", tags: ["AI/ML","Web3","Cloud","Open Innovation"] },
  { id: 2, type: "Competition", title: "CLOUD MATRIX 2026", subtitle: "DevOps & Cloud Sprint", description: "Architect scalable cloud solutions and solve real-time automated infrastructure bugs.", tags: ["Cloud","DevOps","Kubernetes"] },
  { id: 3, type: "Hackathon", title: "BLOCKCHAIN SUMMIT", subtitle: "Web3 Innovators Hack", description: "Deploy secure smart contracts and decentralised apps on cutting-edge EVM networks.", tags: ["Web3","Solidity","DeFi"] },
];