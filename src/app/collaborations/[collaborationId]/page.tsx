import { getAgreementUniqueRequests } from "@/entities/collaboration";
import CollaborationDetailPage from "./ClientPage";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export default async function Page(props: any) {
  const { collaborationId } = props.params as { collaborationId: string };

  const res = await getAgreementUniqueRequests({
    id: Number(collaborationId),
  });

  return <CollaborationDetailPage initialData={res.data} />;
}
