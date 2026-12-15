import {
  Briefcase,
  Building2,
  CheckCircle2,
  Eye,
  Flag,
  Globe,
  GraduationCap,
  HeartHandshake,
  Leaf,
  Mail,
  MapPin,
  Network,
  Phone,
  ShieldCheck,
  Users,
  type LucideProps,
} from "lucide-react";
import type { IconName } from "@/types/rmks";

const ICON_MAP: Record<IconName, React.ComponentType<LucideProps>> = {
  account_balance: Building2,
  school: GraduationCap,
  volunteer_activism: HeartHandshake,
  work: Briefcase,
  flag: Flag,
  visibility: Eye,
  diversity_3: Users,
  hub: Network,
  verified: CheckCircle2,
  shield_with_heart: ShieldCheck,
  eco: Leaf,
  location_on: MapPin,
  call: Phone,
  mail: Mail,
  language: Globe,
};

interface IconProps extends LucideProps {
  name: IconName;
}

export function Icon({ name, ...props }: IconProps) {
  const Component = ICON_MAP[name];
  return <Component aria-hidden="true" {...props} />;
}
