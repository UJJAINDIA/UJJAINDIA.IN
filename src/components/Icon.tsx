import {
  Code, Globe, Smartphone, Brain, Cloud, Database, Layers, Users, IdCard, Wallet, Workflow, Plug,
  ShoppingCart, Boxes, PenTool, Compass, Shield, Sparkles, HeartPulse, GraduationCap, Landmark,
  Building2, Factory, Truck, Plane, BedDouble, Utensils, Sprout, Car, Umbrella, HardHat, Pill, Gem,
  Package, Flower2, Film, RadioTower, Flag, HandHeart, Zap, Dumbbell, Briefcase, Receipt,
  CalendarCheck, ChartColumn, Bot, Puzzle, Cpu, Clock, Headset, Handshake, type LucideProps,
} from "lucide-react";

const map = {
  code: Code, globe: Globe, smartphone: Smartphone, brain: Brain, cloud: Cloud, database: Database,
  layers: Layers, users: Users, badge: IdCard, wallet: Wallet, workflow: Workflow, plug: Plug,
  cart: ShoppingCart, boxes: Boxes, pen: PenTool, compass: Compass, shield: Shield, sparkles: Sparkles,
  heart: HeartPulse, graduation: GraduationCap, landmark: Landmark, building: Building2, factory: Factory,
  truck: Truck, plane: Plane, bed: BedDouble, utensils: Utensils, sprout: Sprout, car: Car,
  umbrella: Umbrella, hardhat: HardHat, pill: Pill, gem: Gem, package: Package, flower: Flower2,
  film: Film, radio: RadioTower, flag: Flag, hand: HandHeart, zap: Zap, dumbbell: Dumbbell,
  briefcase: Briefcase, receipt: Receipt, calendar: CalendarCheck, chart: ChartColumn, bot: Bot,
  puzzle: Puzzle, cpu: Cpu, clock: Clock, headset: Headset, handshake: Handshake,
} as const;

export type IconName = keyof typeof map;

export function Icon({ name, ...props }: { name: IconName } & LucideProps) {
  const C = map[name];
  return <C aria-hidden="true" strokeWidth={1.6} {...props} />;
}

/** Extruded "3D" icon tile used on service, solution and industry cards. */
export function Icon3D({ name, size = "md" }: { name: IconName; size?: "sm" | "md" | "lg" }) {
  const px = size === "lg" ? 30 : size === "sm" ? 18 : 24;
  return (
    <span className={`icon3d icon3d--${size}`} aria-hidden="true">
      <span className="icon3d__face">
        <Icon name={name} size={px} />
      </span>
    </span>
  );
}
