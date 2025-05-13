"use client";

import Header from "@/widgets/header/ui/Header";

export default function Home() {
  return (
    <div className="pl-4 pr-2">
      <Header
        variant="default"
        title="소상상점"
        onSearchClick={() => {}}
        onChatClick={() => {}}
      />
    </div>
  );
}
