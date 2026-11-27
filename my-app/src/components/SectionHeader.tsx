import Link from "next/link";

export function SectionHeader({
  title,
  linkText,
  link,
}: {
  title: string;
  linkText?: string;
  link?: string;
}) {
  return (
    <div className="flex items-baseline justify-between gap-4">
      <h2 className="text-3xl font-semibold tracking-tight">{title}</h2>
      {linkText && link ? (
        <Link href={link} className="text-sm underline underline-offset-4">
          {linkText}
        </Link>
      ) : null}
    </div>
  );
}
