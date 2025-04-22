import SearchIcon from "@icons/24/search.svg";
import ChatIcon from "@icons/24/chat.svg";
import MenuIcon from "@icons/24/menu.svg";
import BackIcon from "@icons/24/back.svg";
import { IconButton, Chip, SearchInput } from "@/shared";

interface BaseHeaderProps {
  variant: "default" | "floating" | "back" | "search";
}

interface DefaultHeaderProps extends BaseHeaderProps {
  variant: "default";
  title: string;
  onSearchClick: () => void;
  onChatClick: () => void;
  onMenuClick: () => void;
}

interface FloatingHeaderProps extends BaseHeaderProps {
  variant: "floating";
  location: string;
  onSortClick: React.MouseEventHandler<HTMLButtonElement>;
}

interface BackHeaderProps extends BaseHeaderProps {
  variant: "back";
  onBackClick: () => void;
}

interface SearchHeaderProps extends BaseHeaderProps {
  variant: "search";
  searchValue: string;
  onChangeSearch: (value: string) => void;
  onCloseClick: () => void;
}

type IHeaderProps =
  | DefaultHeaderProps
  | FloatingHeaderProps
  | BackHeaderProps
  | SearchHeaderProps;

export default function Header(props: IHeaderProps) {
  switch (props.variant) {
    case "default":
      return (
        <div className="w-full min-h-14 flex justify-between items-center">
          <p className="font-nps text-title text-Chateau-Green-400">
            {props.title}
          </p>
          <div className="flex items-center">
            <IconButton icon={SearchIcon} onClick={props.onSearchClick} />
            <IconButton icon={ChatIcon} onClick={props.onChatClick} />
            <IconButton icon={MenuIcon} onClick={props.onMenuClick} />
          </div>
        </div>
      );

    case "floating":
      return (
        <div className="w-full min-h-14 flex justify-between items-center">
          <p className="text-title text-Chateau-Green-400">{props.location}</p>
          <Chip onClick={props.onSortClick} dropdown isSelected>
            추천순
          </Chip>
        </div>
      );

    case "back":
      return (
        <div className="w-full min-h-14 flex items-center">
          <IconButton icon={BackIcon} onClick={props.onBackClick} />
        </div>
      );

    case "search":
      return (
        <div className="w-full min-h-14 flex justify-between items-center py-2">
          <SearchInput
            value={props.searchValue}
            onChange={(value: string) => props.onChangeSearch(value)}
            placeholder="검색"
          />
          <button
            className="min-w-[48px] min-h-[48px] px-3 py-2 text-body text-gray-700 whitespace-nowrap"
            onClick={props.onCloseClick}
          >
            닫기
          </button>
        </div>
      );

    default:
      return null;
  }
}
