export default async function StoreCollaborationsPage({
  params,
}: {
  params: { storeId: string };
}) {
  const collaborations = await getStoreCollaborations(params.storeId);

  if (!collaborations) return notFound();

  return (
    <div className="p-4">
      <h1 className="text-title font-bold mb-4">상점 협업 목록</h1>
      <div className="flex flex-col gap-2">
        {collaborations.map((item) => (
          <CollaborationListItem
            key={item.id}
            thumbnailUrl={item.thumbnailUrl}
            title={item.title}
            category={item.category}
            progressState={item.progressState}
            participantThumbnailUrls={item.participantThumbnailUrls}
            participantCount={item.participantCount}
            onClick={() => {
              // 예: `/collaborations/${item.id}`로 이동
            }}
          />
        ))}
      </div>
    </div>
  );
}
