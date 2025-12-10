import { cn } from "@/lib/utils";

interface TravelIconProps {
  type: "luggage" | "car" | "palm" | "compass" | "globe" | "plane" | "camera" | "map";
  className?: string;
}

export const TravelIcon = ({ type, className }: TravelIconProps) => {
  const icons = {
    luggage: (
      <svg viewBox="0 0 100 100" className={cn("w-20 h-20", className)}>
        <rect x="25" y="25" width="50" height="60" rx="5" className="fill-blue-travel" />
        <rect x="35" y="15" width="30" height="15" rx="3" className="fill-blue-travel" />
        <rect x="30" y="35" width="40" height="3" className="fill-blue-light" />
        <rect x="30" y="45" width="40" height="3" className="fill-blue-light" />
        <circle cx="35" cy="85" r="5" className="fill-foreground" />
        <circle cx="65" cy="85" r="5" className="fill-foreground" />
        <rect x="45" y="20" width="10" height="5" rx="2" className="fill-foreground" />
      </svg>
    ),
    car: (
      <svg viewBox="0 0 100 100" className={cn("w-20 h-20", className)}>
        <ellipse cx="50" cy="60" rx="35" ry="20" className="fill-blue-travel" />
        <rect x="25" y="40" width="50" height="25" rx="12" className="fill-blue-travel" />
        <rect x="30" y="45" width="18" height="12" rx="3" className="fill-blue-light" />
        <rect x="52" y="45" width="18" height="12" rx="3" className="fill-blue-light" />
        <circle cx="30" cy="70" r="8" className="fill-foreground" />
        <circle cx="70" cy="70" r="8" className="fill-foreground" />
        <circle cx="30" cy="70" r="4" className="fill-muted" />
        <circle cx="70" cy="70" r="4" className="fill-muted" />
      </svg>
    ),
    palm: (
      <svg viewBox="0 0 100 100" className={cn("w-20 h-20", className)}>
        <rect x="45" y="40" width="10" height="55" className="fill-primary" />
        <ellipse cx="50" cy="35" rx="30" ry="15" className="fill-blue-travel" />
        <ellipse cx="35" cy="25" rx="20" ry="10" className="fill-blue-travel" transform="rotate(-30 35 25)" />
        <ellipse cx="65" cy="25" rx="20" ry="10" className="fill-blue-travel" transform="rotate(30 65 25)" />
        <ellipse cx="50" cy="20" rx="15" ry="8" className="fill-blue-travel" />
      </svg>
    ),
    compass: (
      <svg viewBox="0 0 100 100" className={cn("w-20 h-20", className)}>
        <circle cx="50" cy="50" r="40" className="fill-primary" strokeWidth="3" />
        <circle cx="50" cy="50" r="35" className="fill-card" />
        <polygon points="50,20 55,50 50,55 45,50" className="fill-primary" />
        <polygon points="50,80 55,50 50,45 45,50" className="fill-blue-travel" />
        <circle cx="50" cy="50" r="5" className="fill-foreground" />
        <text x="50" y="18" textAnchor="middle" className="fill-primary text-xs font-bold">N</text>
        <text x="50" y="90" textAnchor="middle" className="fill-blue-travel text-xs font-bold">S</text>
        <text x="12" y="54" textAnchor="middle" className="fill-muted-foreground text-xs font-bold">W</text>
        <text x="88" y="54" textAnchor="middle" className="fill-muted-foreground text-xs font-bold">E</text>
      </svg>
    ),
    globe: (
      <svg viewBox="0 0 100 100" className={cn("w-20 h-20", className)}>
        <circle cx="50" cy="50" r="40" className="fill-primary" />
        <ellipse cx="50" cy="50" rx="40" ry="40" className="fill-none stroke-pink-light" strokeWidth="2" />
        <ellipse cx="50" cy="50" rx="20" ry="40" className="fill-none stroke-pink-light" strokeWidth="2" />
        <line x1="10" y1="50" x2="90" y2="50" className="stroke-pink-light" strokeWidth="2" />
        <ellipse cx="50" cy="30" rx="35" ry="10" className="fill-none stroke-pink-light" strokeWidth="2" />
        <ellipse cx="50" cy="70" rx="35" ry="10" className="fill-none stroke-pink-light" strokeWidth="2" />
      </svg>
    ),
    plane: (
      <svg viewBox="0 0 100 100" className={cn("w-20 h-20", className)}>
        <path d="M50 10 L55 40 L85 50 L55 55 L60 85 L50 70 L40 85 L45 55 L15 50 L45 40 Z" className="fill-blue-travel" />
        <circle cx="50" cy="30" r="3" className="fill-card" />
      </svg>
    ),
    camera: (
      <svg viewBox="0 0 100 100" className={cn("w-20 h-20", className)}>
        <rect x="15" y="30" width="70" height="50" rx="8" className="fill-foreground" />
        <rect x="35" y="20" width="30" height="15" rx="3" className="fill-foreground" />
        <circle cx="50" cy="55" r="18" className="fill-blue-travel" />
        <circle cx="50" cy="55" r="12" className="fill-card" />
        <circle cx="50" cy="55" r="6" className="fill-blue-travel" />
        <circle cx="75" cy="38" r="4" className="fill-primary" />
      </svg>
    ),
    map: (
      <svg viewBox="0 0 100 100" className={cn("w-20 h-20", className)}>
        <polygon points="10,20 35,15 65,25 90,20 90,80 65,85 35,75 10,80" className="fill-cream" />
        <line x1="35" y1="15" x2="35" y2="75" className="stroke-primary" strokeWidth="2" />
        <line x1="65" y1="25" x2="65" y2="85" className="stroke-primary" strokeWidth="2" />
        <circle cx="50" cy="40" r="8" className="fill-primary" />
        <circle cx="50" cy="40" r="3" className="fill-card" />
        <path d="M25 45 Q30 50 28 60" className="stroke-blue-travel fill-none" strokeWidth="2" />
        <path d="M70 50 Q78 55 75 65" className="stroke-blue-travel fill-none" strokeWidth="2" />
      </svg>
    ),
  };

  return icons[type] || null;
};
