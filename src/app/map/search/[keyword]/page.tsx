// "use client";

// import { useParams, useRouter } from "next/navigation";
// import { useEffect } from "react";
// import { SearchEmptyView } from "@/views/search";
// import BannerList from "@/widgets/banner/ui/BannerList";
// import Header from "@/widgets/header/ui/Header";
// import {
//   DetailedCollaborationItem,
//   useInfiniteCollaborationRequests,
// } from "@/entities/collaboration";
// import { searchStore, useRecentSearches } from "@/entities/search";
// import { Button, Chip } from "@/shared";

export default function SearchResultPage() {
  // const router = useRouter();
  // const { keyword } = useParams() as { keyword: string };
  // const decodedKeyword = decodeURIComponent(keyword);
  // const searchTerm = searchStore((s) => s.searchTerm);
  // const setSearchTerm = searchStore((s) => s.setSearchTerm);
  // const { addSearch } = useRecentSearches();
  // const { data, isLoading, triggerRef, isEmpty } =
  //   useInfiniteCollaborationRequests(decodedKeyword);
  // const handleKeyDown: React.KeyboardEventHandler<HTMLInputElement> = (e) => {
  //   if (e.key === "Enter") {
  //     if (!searchTerm.trim()) return;
  //     addSearch(searchTerm); // 최근 검색어에 추가
  //     router.push(`/map/search/${encodeURIComponent(searchTerm)}`);
  //   }
  // };
  // useEffect(() => {
  //   setSearchTerm(decodedKeyword);
  // }, [decodedKeyword, setSearchTerm]);
  // // 상단 3개, 나머지 분리
  // const topItems = data.slice(0, 3);
  // const restItems = data.slice(3);
  // return (
  //   <div>
  //     <Header
  //       variant="search"
  //       searchValue={searchTerm}
  //       placeholder="상점명, 지역으로 검색하세요"
  //       isGray={true}
  //       className="bg-gray-100 px-4 pt-2"
  //       onKeyDown={handleKeyDown}
  //       onChangeSearch={(e) => {
  //         setSearchTerm(e);
  //       }}
  //       onCloseClick={() => {
  //         router.push("/map");
  //       }}
  //     />
  //     <div className="h-screen px-4 pb-36">
  //       {isLoading ? (
  //         <div className="py-10 text-center text-gray-500">
  //           검색 중입니다...
  //         </div>
  //       ) : isEmpty ? (
  //         <>
  //           <SearchEmptyView
  //             keyword={decodedKeyword}
  //             suggestions={["치킨", "카페", "팝업"]} // 임시
  //           />
  //         </>
  //       ) : (
  //         <>
  //           {/* 상단 필터 */}
  //           <div className="flex flex-col py-3 gap-3">
  //             <p className="py-1 text-title text-gray-900">가게</p>
  //             <div className="flex gap-2">
  //               <Chip dropdown isSelected={false} onClick={() => {}}>
  //                 추천순
  //               </Chip>
  //               <Chip dropdown isSelected={false} onClick={() => {}}>
  //                 카테고리
  //               </Chip>
  //             </div>
  //           </div>
  //           {/* 상위 3개 아이템 */}
  //           <div className="flex flex-col">
  //             {topItems.map((item) => (
  //               <DetailedCollaborationItem
  //                 key={item.id}
  //                 thumbnailUrl={item.requestStore.thumbnail}
  //                 title={item.title}
  //                 category={item.agreementsCategory?.value}
  //                 region={item.requestStore.address}
  //                 storename={item.requestStore.name}
  //                 isLiked={false}
  //                 likedCount={0}
  //                 onLikeToggle={() => {}}
  //                 onClick={() => {
  //                   router.push(`/collaborations/${item.id}`);
  //                 }}
  //               />
  //             ))}
  //           </div>
  //           {/* 기획전 배너 */}
  //           <div className="flex flex-col py-3">
  //             <p className="py-1 text-title text-gray-900">기획전</p>
  //             <BannerList
  //               banners={[
  //                 {
  //                   imageUrl: "https://placehold.co/600x400/png",
  //                   onClick: () => {},
  //                 },
  //                 {
  //                   imageUrl: "https://placehold.co/600x400/png",
  //                   onClick: () => {},
  //                 },
  //                 {
  //                   imageUrl: "https://placehold.co/600x400/png",
  //                   onClick: () => {},
  //                 },
  //               ]}
  //             />
  //           </div>
  //           {/* 나머지 검색 결과 */}
  //           <div className="flex flex-col">
  //             {restItems.map((item) => (
  //               <DetailedCollaborationItem
  //                 key={item.id}
  //                 thumbnailUrl={item.requestStore.thumbnail}
  //                 title={item.title}
  //                 category={item.agreementsCategory?.value}
  //                 region={item.requestStore.address}
  //                 storename={item.requestStore.name}
  //                 isLiked={false}
  //                 likedCount={0}
  //                 onLikeToggle={() => {}}
  //                 onClick={() => {
  //                   router.push(`/collaborations/${item.id}`);
  //                 }}
  //               />
  //             ))}
  //             <div ref={triggerRef} className="h-32" />
  //             {isLoading && <p className="text-center py-2">불러오는 중...</p>}
  //           </div>
  //         </>
  //       )}
  //       {/* 하단 고정 지도보기 버튼 */}
  //       <div className="fixed bottom-24 left-1/2 -translate-x-1/2 z-30">
  //         <Button
  //           variant="primary"
  //           size="md"
  //           isRounded
  //           onClick={() => {
  //             router.push("/map");
  //           }}
  //           className="!max-w-fit"
  //         >
  //           지도 보기
  //         </Button>
  //       </div>
  //     </div>
  //   </div>
  // );
}
