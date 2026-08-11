/** Shared Tailwind class recipes used across page sections. */

export const glassCard = "bg-card/50 backdrop-blur-sm border-border/50";

export const glassCardHover =
  `${glassCard} hover:border-primary/20 transition-all duration-300`;

export const glassCardHoverLift = `${glassCardHover} hover:shadow-lg`;

export const primaryGradientButton =
  "bg-gradient-primary hover:shadow-glow-primary transition-all duration-300";

export const iconTile = "p-3 rounded-lg bg-secondary/20 hover:bg-secondary/30";

const statusColors: Record<string, string> = {
  Production: "bg-green-500/10 text-green-400 border-green-500/20",
  Mainnet: "bg-green-500/10 text-green-400 border-green-500/20",
  Active: "bg-blue-500/10 text-blue-400 border-blue-500/20",
  Beta: "bg-blue-500/10 text-blue-400 border-blue-500/20",
  Testnet: "bg-yellow-500/10 text-yellow-400 border-yellow-500/20",
  Development: "bg-yellow-500/10 text-yellow-400 border-yellow-500/20",
};

export const statusColor = (status: string) =>
  statusColors[status] ?? "bg-gray-500/10 text-gray-400 border-gray-500/20";
