import { Button, Thumbnail } from "@/shared";
import BadgeVerified from "@icons/badge-verified.svg";
import CollaboRibbon from "@icons/16/collaboRibbon.svg";
import StoreIcon from "@icons/16/shop.svg";

interface IDetailGroupStoreItem {
  thumbnailUrl: string | null;
  title: string;
  region: string | null;
  storeGroupCount: number;
  collaboCount: number;
  onStoreGroupClick: () => void;
  onCollaboClick: () => void;
}

export default function DetailGroupStoreItem({
  thumbnailUrl,
  title,
  region,
  storeGroupCount,
  collaboCount,
  onStoreGroupClick,
  onCollaboClick,
}: IDetailGroupStoreItem) {
  return (
    <div>
      <div className="w-full flex items-center gap-4 py-4 border-b border-gray-300 bg-white cursor-pointer">
        <Thumbnail
          src={thumbnailUrl}
          alt={title}
          aspectRatio="1/1"
          className="w-[4.5rem] h-[4.5rem]"
        />

        <div className="w-full flex flex-col gap-1">
          <p className="text-body font-bold text-gray-900">{title}</p>
          <div className="w-full flex justify-between">
            <div className="flex items-center gap-[0.125rem]">
              <p className="text-subheadline text-gray-700">{region}</p>
              <BadgeVerified />
            </div>
          </div>
        </div>
      </div>
      <div className="flex w-full gap-4 pt-4">
        <div className="flex-1">
          <Button
            onClick={onStoreGroupClick}
            size="lg"
            variant="icon"
            icon={StoreIcon}
            iconPosition="left"
            className="w-full justify-center"
          >
            {storeGroupCount.toString()}
          </Button>
        </div>
        <div className="flex-1">
          <Button
            onClick={onCollaboClick}
            size="lg"
            variant="icon"
            icon={CollaboRibbon}
            iconPosition="left"
            className="w-full justify-center"
          >
            {collaboCount.toString()}
          </Button>
        </div>
      </div>
    </div>
  );
}
