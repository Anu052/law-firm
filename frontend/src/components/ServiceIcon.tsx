import {
  Briefcase,
  Building2,
  Car,
  FileText,
  HardHat,
  Landmark,
  Scale,
  ShieldCheck,
  Users,
  type LucideProps,
} from 'lucide-react';
import type { LegalService } from '../data/services';

interface ServiceIconProps extends LucideProps {
  name: LegalService['iconName'];
}

export function ServiceIcon({ name, ...props }: ServiceIconProps) {
  switch (name) {
    case 'Building2':
      return <Building2 {...props} />;
    case 'Scale':
      return <Scale {...props} />;
    case 'Users':
      return <Users {...props} />;
    case 'Briefcase':
      return <Briefcase {...props} />;
    case 'ShieldCheck':
      return <ShieldCheck {...props} />;
    case 'FileText':
      return <FileText {...props} />;
    case 'Landmark':
      return <Landmark {...props} />;
    case 'HardHat':
      return <HardHat {...props} />;
    case 'Car':
      return <Car {...props} />;
    default:
      return <Scale {...props} />;
  }
}
