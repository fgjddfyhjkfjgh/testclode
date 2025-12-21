import { getPotentielBadgeClasses } from '@/lib/calculations';

interface PotentielBadgeProps {
  label: string;
  color: string;
}

export default function PotentielBadge({ label, color }: PotentielBadgeProps) {
  const classes = getPotentielBadgeClasses(color);

  return (
    <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold ${classes}`}>
      {label}
    </span>
  );
}
