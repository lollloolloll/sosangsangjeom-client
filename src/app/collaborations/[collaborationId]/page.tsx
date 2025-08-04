import {
  getAgreementsRecommendRequests,
  getAgreementUniqueRequests,
} from "@/entities/collaboration";
import CollaborationDetailPage from "./ClientPage";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export default async function Page(props: any) {
  const { collaborationId } = props.params as { collaborationId: string };
  const numericId = Number(collaborationId);

  const mainDataPromise = await getAgreementUniqueRequests({
    id: numericId,
  });

  const recommendedDataPromise = getAgreementsRecommendRequests({
    id: numericId,
    page: 1,
    take: 10,
  });
  const [mainDataRes, recommendedDataRes] = await Promise.all([
    mainDataPromise,
    recommendedDataPromise,
  ]);
  return (
    <CollaborationDetailPage
      initialData={mainDataRes.data}
      recommendedData={recommendedDataRes.data}
    />
  );
}
