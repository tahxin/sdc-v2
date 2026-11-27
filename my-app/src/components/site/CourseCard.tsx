import Image from "next/image";

type CardItem = {
  title: string;
  description: string;
  image: string;
  label?: string;
};

export function CourseCard({ course }: { course: CardItem }) {
  return (
    <article className="group">
      <div className="relative aspect-[52/54] w-full overflow-hidden bg-[#141414]">
        <Image
          src={course.image}
          alt={course.title}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
      </div>
      {course.label ? <p className="mt-4 text-[11px] font-medium text-white/60">{course.label}</p> : null}
      <h3 className="mt-1 text-[19px] font-semibold leading-[1.25] tracking-tight text-white">{course.title}</h3>
      <p className="mt-2 text-[13px] leading-[1.55] text-white/55">{course.description}</p>
    </article>
  );
}