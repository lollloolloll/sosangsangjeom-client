

import Image from 'next/image';
import React from 'react';

export interface ParticipantAvatarsProps {
  thumbnailUrls: string[];
  totalCount: number;
  maxVisible?: number;
}

export const ParticipantAvatars = ({
  thumbnailUrls,
  totalCount,
  maxVisible = 3,
}: ParticipantAvatarsProps) => {
  const visibleThumbnails = thumbnailUrls.slice(0, maxVisible);

  return (
    <div className="flex items-center gap-1 text-sm text-gray-600">
      {thumbnailUrls.length > 0 && (
        <div className="flex -space-x-2 mr-1">
          {visibleThumbnails.map((url, index) => (
            <Image
              key={`participant-thumb-${index}`}
              src={url}
              alt={`참여자 ${index + 1}`}
              className="w-6 h-6 rounded-full object-cover border-2 border-white"
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                target.classList.add('bg-gray-300');
                target.src = '';
              }}
            />
          ))}
          {thumbnailUrls.length > maxVisible && (
            <div className="w-6 h-6 rounded-full bg-gray-200 border-2 border-white flex items-center justify-center text-xs font-semibold text-gray-600 z-10">
              +{thumbnailUrls.length - maxVisible}
            </div>
          )}
        </div>
      )}
      <span>+{totalCount}명</span>
    </div>
  );
};
