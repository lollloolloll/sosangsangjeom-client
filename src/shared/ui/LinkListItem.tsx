import Link from "next/link";
import IconArrow from "@icons/24/more.svg";

interface ILinkListItemProps {
  href: string;
  title: string;
}

export default function LinkListItem({ href, title }: ILinkListItemProps) {
  return (
    <Link
      href={href}
      className="flex flex-row justify-between items-center px-4 py-3 border-b border-gray-300"
    >
      <span className="text-body text-gray-700">{title}</span>
      <IconArrow />
    </Link>
  );
}
