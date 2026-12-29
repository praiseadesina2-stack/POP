import {
  Flame,
  BookOpen,
  Megaphone,
  Users,
  HandHeart,
  Footprints,
  Trophy,
  Sparkles,
} from 'lucide-react';

const ICONS = {
  flame: Flame,
  book: BookOpen,
  megaphone: Megaphone,
  users: Users,
  heart: HandHeart,
  footprints: Footprints,
  trophy: Trophy,
  sparkles: Sparkles,
};

export default function Icon({ name, size = 16, strokeWidth = 1.75, ...props }) {
  const Cmp = ICONS[name] || Flame;
  return <Cmp size={size} strokeWidth={strokeWidth} aria-hidden="true" {...props} />;
}

