import { getAgreementUniqueRequests } from "@/entities/collaboration";
import CollaborationDetailPage from "./ClientPage";

interface Props {
  params: { collaborationId: string };
}

export default async function Page({ params }: Props) {
  const { collaborationId } = params;

  const res = await getAgreementUniqueRequests({
    id: Number(collaborationId),
  });

  return <CollaborationDetailPage initialData={res.data} />;
}
