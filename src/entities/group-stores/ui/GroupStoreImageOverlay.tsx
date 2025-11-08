import { Thumbnail } from "@/shared";
import { ForwardedRef, forwardRef } from "react";
import collaboration_thumb from "@/assets/images/collaboration_thumb.png";

interface Props {
  images: string[];
  name: string;
  description: string;
  memberCount: number;
}

const GroupStoreImageOverlay = forwardRef(
  (
    { images, name, description, memberCount }: Props,
    ref: ForwardedRef<HTMLDivElement>
  ) => {
    const imageUrl = images.length > 0 && images[0] ? images[0] : collaboration_thumb.src;

    return (
      <div className="w-full mx-auto relative overflow-hidden h-96 bg-black">
        <Thumbnail
          src={imageUrl}
          alt={`${name} 대표 이미지`}
          className="w-full h-full object-cover"
        />

        <div
          className="absolute inset-0 z-10"
          style={{
            background:
              "linear-gradient(180deg, rgba(0, 0, 0, 0) 20%, rgba(0, 0, 0, 0.55) 100%)",
          }}
        />

        <div
          ref={ref}
          className="absolute bottom-0 left-0 right-0 z-20 flex flex-col gap-4 p-6 w-full"
        >
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-1">
              <p className="text-xs font-medium text-white">
                해당 상점가의 꾸밈말
              </p>
            </div>
            <div className="flex items-center gap-1">
              <p className="text-2xl font-medium text-white">{name}</p>
            </div>
          </div>
          <p className="text-sm text-white">{description}</p>
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-gray-400 rounded-full"></div>
            <p className="text-xs font-medium text-white opacity-80">
              + {memberCount}명의 상인분들이 함께하고 있어요
            </p>
          </div>
        </div>
      </div>
    );
  }
);

GroupStoreImageOverlay.displayName = "GroupStoreImageOverlay";

export default GroupStoreImageOverlay;
