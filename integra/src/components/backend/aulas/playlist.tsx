import Image from "next/image";

type PlaylistCardProps = {
  image: string;
  title: string;
  subtitle: string;
  count: number;
};

export function PlaylistCard({
  image,
  title,
  subtitle,
  count,
}: PlaylistCardProps) {
  return (
    <div className="flex gap-3  overflow-hidden w-60 bg-white rounded-lg shadow-md">
      <div className="relative w-28 h-24 flex-shrink-0 bg-white rounded-lg shadow-md overflow-hidden">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover "
          sizes="112px"
        />
        <div className="absolute bottom-0 w-full bg-black/70 text-white text-xs h-5 flex items-center justify-center gap-1">
          <svg
            width="13"
            height="12"
            viewBox="0 0 13 12"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M2 3C2 2.17158 2.67158 1.5 3.5 1.5H7.5C8.32845 1.5 9 2.17158 9 3V7C9 7.82845 8.32845 8.5 7.5 8.5H3.5C2.67158 8.5 2 7.82845 2 7V3Z"
              stroke="white"
              stroke-width="0.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              d="M11 3.5V9C11 9.82845 10.3285 10.5 9.5 10.5H4"
              stroke="white"
              stroke-width="0.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              d="M5 6V4L6.57145 5L5 6Z"
              fill="black"
              stroke="white"
              stroke-width="0.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
          {count} +
        </div>
      </div>
      <div className="flex flex-col justify-center ">
        <span className="font-semibold text-sm">{title}</span>
        <span className="text-xs text-gray-500 flex items-center gap-1">
          {subtitle}
        </span>
      </div>
    </div>
  );
}
