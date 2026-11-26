import Link from "next/link";

interface SectionHeaderProps {
  title: string;
  linkText?: string;
  link?: string;
}

export function SectionHeader({ title, linkText, link }: SectionHeaderProps) {
  return (
    <div className="flex items-baseline justify-between gap-4 mb-2">
      <h2 className="text-3xl md:text-4xl font-bold tracking-tight">{title}</h2>
      {linkText && link && (
        <Link href={link} className="text-red-500 hover:text-red-400 text-sm font-medium whitespace-nowrap">
          {linkText} →
        </Link>
      )}
    </div>
  );
}
