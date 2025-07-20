import { redirect } from "next/navigation";
import StoreDetailPage from "./ClientPage";
import {
  getStoresRecommend,
  getStoreUnique,
  STORE_STATE,
} from "@/entities/store";

interface Props {
  params: { storeId: string };
}

export default async function Page({ params }: Props) {
  const { storeId } = params;

  console.log(storeId);

  const res = await getStoreUnique({
    id: Number(storeId),
  });

  // 등록이 안된 상점일 경우
  if (res.data.state === STORE_STATE.DISABLED) {
    redirect(`/store/request/${storeId}`);
  }

  // 추천 상점 정보 불러오기
  const recommendRes = await getStoresRecommend({ page: 1, take: 10 });

  return (
    <StoreDetailPage
      initialData={res.data}
      recommendedStores={recommendRes.data}
    />
  );
}
