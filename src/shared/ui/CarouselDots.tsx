interface CarouselDotsProps {
  total: number;
  currentIndex: number;
}

export default function CarouselDots({
  total,
  currentIndex,
}: CarouselDotsProps) {
  return (
    <div className="flex p-4 gap-1 items-center justify-center">
      {Array.from({ length: total }).map((_, idx) => (
        <div
          key={idx}
          className={`w-2 h-2 rounded-full transition-all duration-300
            ${
              idx === currentIndex
                ? "bg-Chateau-Green-400 w-5 rounded-lg"
                : "bg-gray-300"
            }
          `}
        />
      ))}
    </div>
  );
}
