// import { redirect } from "next/navigation";
import StoreDetailPage from "./ClientPage";
import { getStoreUnique /*STORE_STATE*/ } from "@/entities/store";

// interface Props {
//   params: { storeId: string };
// }

//eslint-disable-next-line @typescript-eslint/no-explicit-any
export default async function Page(props: any) {
  const { storeId } = props.params as { storeId: string };

  const res = await getStoreUnique({
    id: Number(storeId),
  });

  // 등록이 안된 상점일 경우
  // if (res.data.state === STORE_STATE.DISABLED) {
  //   redirect(`/store/request/${storeId}`);
  // }

  return <StoreDetailPage initialData={res.data} />;
}
