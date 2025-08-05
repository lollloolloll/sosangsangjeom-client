import SearchIcon from "@icons/24/search.svg";
// import ChatIcon from "@icons/24/chat.svg";
import BackIcon from "@icons/24/back.svg";
import ShareIcon from "@icons/24/share.svg";
import HeartIcon from "@icons/24/heart.svg";
import WriteIcon from "@icons/24/write.svg";
import SettingIcon from "@icons/24/setting.svg";
import Hamburger from "@icons/24/hamburger.svg";
import Logo from "@icons/gnb/collaboration_color.svg";
import ChipList from "@/widgets/chipList/ui/ChipList";
import { IconButton, SearchInput } from "@/shared";

interface BaseHeaderProps {
  variant:
    | "default"
    | "floating"
    | "back"
    | "search"
    | "storeDetail"
    | "chat"
    | "my"
    | "chatDetail"
    | "alert"
    | "agreementDetail";
}

interface DefaultHeaderProps extends BaseHeaderProps {
  variant: "default";
  title: string;
  className?: string;
  onSearchClick: () => void;
  onChatClick: () => void;
}

interface FloatingHeaderProps extends BaseHeaderProps {
  variant: "floating";
  location: string;
  className?: string;
  onSortClick: (chip: string | undefined) => void;
}

interface BackHeaderProps extends BaseHeaderProps {
  variant: "back";
  className?: string;
  currentStep?: string;
  onBackClick: () => void;
}

interface SearchHeaderProps extends BaseHeaderProps {
  variant: "search";
  searchValue: string;
  placeholder?: string;
  isGray?: boolean;
  className?: string;
  onChangeSearch: (value: string) => void;
  onCloseClick: () => void;
  onKeyDown?: React.KeyboardEventHandler<HTMLInputElement>;
}

interface StoreDetailHeaderProps extends BaseHeaderProps {
  variant: "storeDetail";
  className?: string;
  storeName?: string;
  onBackClick: () => void;
  onHeartClick: () => void;
  onShareClick: () => void;
}

interface ChatHeaderProps extends BaseHeaderProps {
  variant: "chat";
  className?: string;
  onBackClick: () => void;
  onSearchClick: () => void;
}

interface MyHeaderProps extends BaseHeaderProps {
  variant: "my";
  className?: string;
  onWriteClick: () => void;
  onSettingClick: () => void;
}

interface ChatDetailHeaderProps extends BaseHeaderProps {
  variant: "chatDetail";
  title: string;
  className?: string;
  onBackClick: () => void;
  onHamburgerClick: () => void;
}
interface AlertHeaderProps extends BaseHeaderProps {
  variant: "alert";
  title: string;
  className?: string;
  onSettingClick: () => void;
}
interface AgreementDetailHeaderProps extends BaseHeaderProps {
  variant: "agreementDetail";
  className?: string;
  storeName?: string;
  isLiked?: boolean;
  onBackClick: () => void;
  onHeartClick: () => void;
  onShareClick: () => void;
}

type IHeaderProps =
  | DefaultHeaderProps
  | FloatingHeaderProps
  | BackHeaderProps
  | SearchHeaderProps
  | StoreDetailHeaderProps
  | ChatHeaderProps
  | StoreDetailHeaderProps
  | MyHeaderProps
  | ChatDetailHeaderProps
  | AlertHeaderProps
  | AgreementDetailHeaderProps;

export default function Header(props: IHeaderProps) {
  switch (props.variant) {
    case "default":
      return (
        <div
          className={`w-full min-h-14 flex justify-between items-center ${props.className}`}
        >
          <div className="flex flex-row gap-1">
            <Logo />
            <p className="font-nps text-title text-Chateau-Green-400">
              {props.title}
            </p>
          </div>
          <div className="flex items-center">
            <IconButton icon={SearchIcon} onClick={props.onSearchClick} />
            {/* <IconButton icon={ChatIcon} onClick={props.onChatClick} /> */}
          </div>
        </div>
      );

    case "floating":
      return (
        <div
          className={`w-full min-h-14 flex justify-between items-center ${props.className}`}
        >
          <div className="flex flex-row gap-1">
            <Logo />
            <p className="font-nps text-title text-Chateau-Green-400">
              {props.location}
            </p>
          </div>
          <ChipList
            dropdown={["최신순", "인기순"]}
            chipList={[]}
            onChipClick={(chip, e) => {
              e?.stopPropagation();
              props.onSortClick(chip);
            }}
            onDropdownItemClick={(item) => {
              console.log("드롭다운에서 선택됨:", item);
            }}
          />
        </div>
      );

    case "back":
      return (
        <div className={`w-full min-h-14 flex items-center ${props.className}`}>
          <div className="flex-1">
            <IconButton icon={BackIcon} onClick={props.onBackClick} />
          </div>
          <div className="flex-1 text-center">
            <p className="text-headline text-gray-700">{props.currentStep}</p>
          </div>
          <div className="flex-1" />
        </div>
      );

    case "search":
      return (
        <div
          className={`w-full min-h-14 flex justify-between items-center py-2 ${props.className}`}
        >
          <SearchInput
            value={props.searchValue}
            onChange={(value: string) => props.onChangeSearch(value)}
            placeholder={props.placeholder || "검색"}
            isGray={props.isGray}
            onKeyDown={props.onKeyDown}
          />
          <button
            className="min-w-[48px] min-h-[48px] px-3 py-2 text-body text-gray-700 whitespace-nowrap"
            onClick={props.onCloseClick}
          >
            닫기
          </button>
        </div>
      );

    case "storeDetail":
      return (
        <div
          className={`grid grid-cols-3 items-center w-full min-h-14 ${props.className}`}
          style={
            !props.storeName
              ? {
                  background:
                    "linear-gradient(180deg, rgba(0, 0, 0, 0.55) 0%, rgba(0, 0, 0, 0.00) 100%)",
                }
              : undefined
          }
        >
          <div className="flex justify-start">
            <IconButton
              icon={BackIcon}
              onClick={props.onBackClick}
              iconColor={props.storeName ? "text-gray-500" : "text-gray-100"}
            />
          </div>

          <p className="text-center text-headline text-gray-700 truncate w-full">
            {props.storeName}
          </p>

          <div className="flex justify-end gap-2">
            <IconButton
              icon={HeartIcon}
              onClick={props.onHeartClick}
              iconColor={props.storeName ? "text-gray-500" : "text-gray-100"}
            />
            <IconButton
              icon={ShareIcon}
              onClick={props.onShareClick}
              iconColor={props.storeName ? "text-gray-500" : "text-gray-100"}
            />
          </div>
        </div>
      );

    case "chat":
      return (
        <div
          className={`w-full min-h-14 flex justify-between items-center ${props.className}`}
        >
          <div className="flex w-auto h-auto ">
            <IconButton icon={BackIcon} onClick={props.onBackClick} />
          </div>
          <p className="text-headline text-gray-700">채팅</p>
          <div className="flex w-auto h-auto ">
            <IconButton icon={SearchIcon} onClick={props.onSearchClick} />
          </div>
        </div>
      );

    case "my":
      return (
        <div
          className={`w-full min-h-14 flex justify-between items-center ${props.className}`}
        >
          <div className="flex flex-row gap-1">
            <Logo />
            <p className="font-nps text-title text-Chateau-Green-400">
              마이페이지
            </p>
          </div>
          <div className="flex items-center">
            <IconButton icon={WriteIcon} onClick={props.onWriteClick} />
            <IconButton icon={SettingIcon} onClick={props.onSettingClick} />
          </div>
        </div>
      );

    case "chatDetail":
      return (
        <div
          className={`w-full min-h-14 flex justify-between items-center ${props.className}`}
        >
          <div className="flex w-auto h-auto">
            <IconButton icon={BackIcon} onClick={props.onBackClick} />
          </div>
          <p className="text-headline text-gray-700">{props.title}</p>
          <div className="flex w-auto h-auto">
            <IconButton icon={Hamburger} onClick={props.onHamburgerClick} />
          </div>
        </div>
      );
    case "alert":
      return (
        <div className="w-full min-h-14 flex items-center justify-between">
          <div className="flex items-center gap-1">
            <Logo />
            <p className="font-nps text-[20px] font-bold leading-[32px] text-Chateau-Green-400 tracking-[-0.3px]">
              알림
            </p>
          </div>
          <div>
            <IconButton icon={SettingIcon} onClick={props.onSettingClick} />
          </div>
        </div>
      );
    case "agreementDetail": {
      const isLiked = props.isLiked;
      const isScrolled = !!props.storeName;

      const heartColor = isLiked
        ? "text-red-500 fill-red-500"
        : isScrolled
        ? "text-gray-500" // 좋아요 안 눌렀고, 스크롤 했을 때: 비어있는 회색 하트
        : "text-gray-100"; // 좋아요 안 눌렀고, 스크롤 안 했을 때: 비어있는 흰색 하트

      // ★ 3. 공유 아이콘에 적용할 스타일 클래스를 계산합니다.
      const shareColor = isScrolled ? "text-gray-500" : "text-gray-100";

      return (
        <div
          className={`grid grid-cols-3 items-center w-full min-h-14 ${props.className}`}
          style={
            !isScrolled
              ? {
                  background:
                    "linear-gradient(180deg, rgba(0, 0, 0, 0.55) 0%, rgba(0, 0, 0, 0.00) 100%)",
                }
              : undefined
          }
        >
          {/* 뒤로가기 버튼도 계산된 색상을 사용할 수 있습니다. */}
          <div className="flex justify-start">
            <IconButton
              icon={BackIcon}
              onClick={props.onBackClick}
              iconColor={shareColor} // shareColor 재사용
            />
          </div>

          <p className="text-center text-headline text-gray-700 truncate w-full">
            {props.storeName}
          </p>

          <div className="flex justify-end gap-2">
            <IconButton
              icon={HeartIcon}
              onClick={props.onHeartClick}
              iconColor={heartColor} // 계산된 하트 색상 적용
            />
            <IconButton
              icon={ShareIcon}
              onClick={props.onShareClick}
              iconColor={shareColor} // 계산된 공유 색상 적용
            />
          </div>
        </div>
      );
    }

    default:
      return null;
  }
}
