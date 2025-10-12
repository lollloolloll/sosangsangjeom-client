import {
  getAgreementsRecommendRequests,
  getAgreementUniqueRequests,
} from "@/entities/collaboration";
import CollaborationDetailPage from "./ClientPage";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export async function generateMetadata(props: any) {
  const { collaborationId } = props.params as { collaborationId: string };
  const numericId = Number(collaborationId);

  const mainDataPromise = await getAgreementUniqueRequests({
    id: numericId,
  });

  if (!mainDataPromise) {
    return {
      title: "소상상점 | 소상공인 협업 플랫폼",
      description: "소상공인 협업 플랫폼",
      robots: { index: false, follow: true },
    };
  }

  return {
    title: mainDataPromise.data.title,
    description: mainDataPromise.data.description,
    openGraph: {
      title: mainDataPromise.data.title,
      description: mainDataPromise.data.description,
      url: mainDataPromise.data.images[0],
      siteName: "소상상점",
      images: [
        {
          url: mainDataPromise.data.images[0],
          width: 104,
          height: 81,
          alt: mainDataPromise.data.title,
        },
      ],
      locale: "ko_KR",
      type: "website",
    },
    alternates: {
      canonical: `https://shop.sosangsangjeom.com/collaborations/${mainDataPromise.data.id}`,
    },
  };
}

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
