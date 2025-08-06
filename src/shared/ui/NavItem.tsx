import Home from "@icons/gnb/home.svg";
import Map from "@icons/gnb/map.svg";
import Collaboration from "@icons/gnb/collaboration.svg";
import Alert from "@icons/gnb/alert.svg";
import Profile from "@icons/gnb/profile.svg";
import IconButton from "./button/IconButton";

interface INavItemProps {
  label: "홈" | "지도" | "패키지" | "알림" | "MY";
  onClick: React.MouseEventHandler<HTMLDivElement>;
  isSelected: boolean;
  badgeType?: "dot" | "number";
  badgeCount?: number;
}

const textToIcon: Record<INavItemProps["label"], React.ElementType> = {
  홈: Home,
  지도: Map,
  패키지: Collaboration,
  알림: Alert,
  MY: Profile,
};

export default function NavItem({
  label,
  onClick,
  isSelected,
  badgeType,
  badgeCount,
}: INavItemProps) {
  const Icon = textToIcon[label];

  const colorStyles = isSelected ? "text-gray-900" : "text-gray-600";

  return (
    <div
      className={`flex flex-col w-full items-center justify-center gap-1 pt-2 pb-3 text-callout
        ${colorStyles} hover:bg-gray-200`}
      onClick={onClick}
    >
      <IconButton
        icon={Icon}
        isSelected={isSelected}
        badgeType={badgeType}
        badgeCount={badgeCount}
      />
      {label}
    </div>
  );
}
