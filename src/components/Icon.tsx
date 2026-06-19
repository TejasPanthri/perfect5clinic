import React from 'react';
import {
  Sparkles,
  Sun,
  ShieldAlert,
  HeartHandshake,
  Layers,
  Zap,
  Activity,
  Droplet,
  TrendingUp,
  CheckCircle,
  Fingerprint,
  Award,
  Shield,
  User,
  Wind,
  Stars,
  UserCheck,
  Cpu,
  Bookmark,
  ShieldCheck,
  Smile,
  Star,
  Check,
  Calendar,
  ChevronRight,
  X,
  Menu,
  Clock,
  MapPin,
  Phone,
  Mail,
  ArrowRight,
  ChevronDown,
  Info,
  Sparkle
} from 'lucide-react';

interface IconProps extends React.SVGProps<SVGSVGElement> {
  name: string;
  className?: string;
  size?: number | string;
}

const iconMap: Record<string, React.ComponentType<any>> = {
  Sparkles,
  Sun,
  ShieldAlert,
  HeartHandshake,
  Layers,
  Zap,
  Activity,
  Droplet,
  TrendingUp,
  CheckCircle,
  Fingerprint,
  Award,
  Shield,
  User,
  Wind,
  Stars,
  UserCheck,
  Cpu,
  Bookmark,
  ShieldCheck,
  Smile,
  Star,
  Check,
  Calendar,
  ChevronRight,
  X,
  Menu,
  Clock,
  MapPin,
  Phone,
  Mail,
  ArrowRight,
  ChevronDown,
  Info,
  Sparkle
};

export const Icon: React.FC<IconProps> = ({ name, className = '', size = 20, ...props }) => {
  const IconComponent = iconMap[name] || Sparkles; // Fallback to Sparkles
  return <IconComponent className={className} size={size} {...props} />;
};
