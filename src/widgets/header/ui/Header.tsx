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
import { useRouter } from "next/navigation";

type AppRouterInstance = ReturnType<typeof useRouter>;

interface BaseHeaderProps {
  variant:
    | "default"
    | "floating"
    | "back"
    | "search"
    | "storeDetail"
    | "postDetail"
    | "chat"
    | "my"
    | "chatDetail"
    | "alert"
    | "agreementDetail"
    | "editMyPage";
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
  isLiked?: boolean;
  onBackClick: () => void;
  onHeartClick: () => void;
  onShareClick: () => void;
}

interface PostDetailHeaderProps extends BaseHeaderProps {
  variant: "postDetail";
  className?: string;
  title: string;
  onBackClick: () => void;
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
interface EditMyPageHeaderProps extends BaseHeaderProps {
  variant: "editMyPage";
  className?: string;
  currentStep?: string;
  onBackClick: () => void;
  actionText: string;
  onActionClick: () => void;
  isActionDisabled: boolean;
}

type IHeaderProps =
  | DefaultHeaderProps
  | FloatingHeaderProps
  | BackHeaderProps
  | SearchHeaderProps
  | StoreDetailHeaderProps
  | PostDetailHeaderProps
  | ChatHeaderProps
  | MyHeaderProps
  | ChatDetailHeaderProps
  | AlertHeaderProps
  | AgreementDetailHeaderProps
  | EditMyPageHeaderProps;

export default function Header(props: IHeaderProps) {
  let router: AppRouterInstance | null = null;

  try {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    router = useRouter();
  } catch {
    // Storybook 환경에서는 router가 없을 수 있음
    console.log("Router not available in Storybook environment");
  }

  const handleClickLogo = () => {
    if (router) {
      router.push("/");
    } else {
      // Storybook 환경에서는 콘솔에 로그 출력
      console.log("Would navigate to: /");
    }
  };
  switch (props.variant) {
    case "default":
      return (
        <div
          className={`w-full min-h-14 flex justify-between items-center ${props.className}`}
        >
          <button
            className="flex flex-row gap-1 hover:cursor-pointer"
            onClick={handleClickLogo}
          >
            <Logo />
            <p className="font-nps text-title text-Chateau-Green-400">
              {props.title}
            </p>
          </button>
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
          <button
            className="flex flex-row gap-1 hover:cursor-pointer"
            onClick={handleClickLogo}
          >
            <Logo />
            {/* <p className="font-nps text-title text-Chateau-Green-400">
              {props.location}
            </p> */}
          </button>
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

    case "postDetail":
      return (
        <div
          className={`w-full min-h-14 flex items-center bg-white/70 backdrop-blur-sm px-4 ${props.className}`}
        >
          <div className="flex-1">
            <IconButton icon={BackIcon} onClick={props.onBackClick} />
          </div>
          <div className="flex-1 text-center">
            <p className="text-headline font-bold text-gray-700 truncate">
              {props.title}
            </p>
          </div>
          <div className="flex-1" />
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
              iconColor={
                props.isLiked ? "text-Wild-Watermelon-500" : "text-gray-100"
              }
            />
            {/* <IconButton
              icon={ShareIcon}
              onClick={props.onShareClick}
              iconColor={props.storeName ? "text-gray-500" : "text-gray-100"}
            /> */}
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
          <button
            className="flex flex-row gap-1 hover:cursor-pointer"
            onClick={handleClickLogo}
          >
            <Logo />
            <p className="font-nps text-title text-Chateau-Green-400">
              마이페이지
            </p>
          </button>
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
          <button
            className="flex items-center gap-1 hover:cursor-pointer"
            onClick={handleClickLogo}
          >
            <Logo />
            <p className="font-nps text-[20px] font-bold leading-[32px] text-Chateau-Green-400 tracking-[-0.3px]">
              알림
            </p>
          </button>
          <div>
            <IconButton icon={SettingIcon} onClick={props.onSettingClick} />
          </div>
        </div>
      );
    case "agreementDetail": {
      // ★ 1. 스크롤 관련 변수와 로직을 모두 제거합니다.
      const isLiked = props.isLiked;

      // ★ 2. 하트 아이콘의 색상을 isLiked 상태에만 의존하도록 단순화합니다.
      const heartColor = isLiked
        ? "text-Wild-Watermelon-500 fill-Wild-Watermelon-500" // 좋아요 눌렀을 때
        : "text-white"; // 좋아요 안 눌렀을 때 (항상 흰색)

      // ★ 3. 다른 아이콘들의 색상도 흰색으로 고정합니다.
      const iconColor = "text-white";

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
              iconColor={iconColor} // 고정된 색상 사용
            />
          </div>

          <p className="text-center text-headline text-gray-700 truncate w-full">
            {/* 이제 항상 고정된 제목을 보여줍니다. */}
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
              iconColor={iconColor} // 고정된 색상 사용
            />
          </div>
        </div>
      );
    }
    case "editMyPage":
      return (
        <div className={`w-full min-h-14 flex items-center ${props.className}`}>
          <div className="flex-1">
            <IconButton icon={BackIcon} onClick={props.onBackClick} />
          </div>
          <div className="flex-1 text-center">
            <p className="text-headline text-gray-700">{props.currentStep}</p>
          </div>
          <div className="flex-1 text-right text-Chateau-Green-400">
            <button
              className="text-body font-medium"
              onClick={props.onActionClick}
              disabled={props.isActionDisabled}
            >
              {props.actionText}
            </button>
          </div>
        </div>
      );

    default:
      return null;
  }
}
