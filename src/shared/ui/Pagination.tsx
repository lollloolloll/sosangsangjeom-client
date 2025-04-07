interface IPaginationProps {
  current: number; 
  total: number;
}

export default function Pagination({ current, total }: IPaginationProps) {
  return (
    <div className="flex items-center px-2 py-1 rounded-full bg-[#1A1A1A4D] bg-opacity-30  text-footnote text-gray-100">
      <span>{current}</span>
      <span className="opacity-50">/{total}</span>
    </div>
  );
}
