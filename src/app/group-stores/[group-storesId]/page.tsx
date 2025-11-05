import GroupStoreDetailPage from "./ClientPage";
import { getGroupStoreUniqueRequests } from "@/entities/group-stores";

//eslint-disable-next-line @typescript-eslint/no-explicit-any
export default async function Page(props: any) {
  const { "group-storesId": groupStoresId } = (await props.params) as {
    "group-storesId": string;
  };

  const res = await getGroupStoreUniqueRequests({
    id: Number(groupStoresId),
  });

  return <GroupStoreDetailPage initialData={res.data} />;
}
