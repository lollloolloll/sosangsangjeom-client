"use client";

import Collaboration from "@icons/gnb/collaboration.svg";
import Alert from "@icons/gnb/alert.svg";
import Profile from "@icons/gnb/profile.svg";

export default function CollaborationPage() {
  return (
    <nav className="flex
        w-[22.5rem]
        h-[3.5rem]
        pl-4
        pr-2
        justify-between
        items-center
        shrink-0">
      <div className="left-content flex items-center gap-2">
        <div>
          <Collaboration className="text-green-600" />
        </div>
        <div>
          <p className="text-[1.25rem]          /* 20px = 1.25rem */
           leading-[2rem]        /* 32px = 2rem */
           tracking-[-0.01875rem] /* -0.3px */
           font-bold
           text-[color:var(--Chateau-Green-400,#3CB371)]
           text-center
           font-[NPS font]
           [font-variant-numeric:lining-nums_proportional-nums]
           [font-feature-settings:'dlig'_on,'liga'_off,'clig'_off]">
            우리동네 협업업
          </p>
        </div>
      </div>
      
      {/* 임시로 만든 아이콘... */}
      <div className="right-content flex items-center gap-2">
        <Alert className="text-red-600 w-6 h-6" />
        <Profile className="text-blue-600 w-6 h-6" />
      </div>
    </nav>
  );
}
