import Image from "next/image";
import Link from "next/link";

interface CourseCardProps {
  image: string;
  title: string;
  description: string;
  buttonText: string;
  buttonLink: string;
}

export function CourseCard({ image, title, description, buttonText, buttonLink }: CourseCardProps) {
  return (
    <article className="flex flex-col bg-[#111111] border border-gray-800 rounded-lg overflow-hidden hover:border-gray-600 transition-colors">
      <div className="relative w-full aspect-[5/3] bg-gray-900">
        <Image src={image} alt={title} fill className="object-cover" />
      </div>
      <div className="flex flex-col flex-1 p-6">
        <h3 className="text-xl font-semibold text-white mb-3 leading-snug">{title}</h3>
        <p className="text-gray-400 text-sm leading-relaxed mb-6 flex-1">{description}</p>
        <Link
          href={buttonLink}
          className="inline-flex items-center justify-center w-full px-4 py-2.5 bg-red-600 text-white text-sm font-medium rounded hover:bg-red-700 transition-colors"
        >
          {buttonText}
        </Link>
      </div>
    </article>
  );
}
