import { Building2, Droplets, Home, Layers, Sofa, Sparkles, Store, Users } from "lucide-react";

const ICONS = { sparkles: Sparkles, home: Home, sofa: Sofa, layers: Layers, building: Building2, droplets: Droplets, store: Store, users: Users };

export default function ServiceIcon({ name, className = "h-5 w-5" }) {
  const Icon = ICONS[name] || Sparkles;
  return <Icon className={className} aria-hidden="true" strokeWidth={1.8} />;
}
