"use client";

import Collaboration from "@icons/gnb/collaboration.svg";
import Alert from "@icons/gnb/alert.svg";
import Profile from "@icons/gnb/profile.svg";

export default function CollaborationPage() {
  return (
    <nav className="flex w-full h-[3.5rem] pl-4 pr-2 justify-between items-center shrink-0">
      <div className="left-content flex items-center">
        <Collaboration className="text-green-600 mr-1" />
        <p className="w-[8.9375rem]    /* 143px */
           h-[2rem]           /* 32px */
           text-[1.25rem]     /* 20px */
           leading-[2rem]     /* 32px */
           font-bold
           text-center
           align-middle
           tracking-[-0.01875rem] /* -0.3px */
           font-[NPS_font]
           [font-variant-numeric:lining-nums_proportional-nums]
           text-Chateau-Green-400"
           >우리동네 협업</p>
      </div>
      
      {/* 임시로 만든 아이콘... */}
      <div className="right-content flex items-center gap-2">
        <Alert className="text-red-600 w-6 h-6" />
        <Profile className="text-blue-600 w-6 h-6" />
      </div>
    </nav>


  );
}
