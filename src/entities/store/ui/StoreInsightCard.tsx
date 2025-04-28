interface IStoreInsightCardProps {
  title: "협업 관심도" | "협업 만족도";
  percentage: number;
  count: number;
}

const unitTextMap: Record<IStoreInsightCardProps["title"], string> = {
  "협업 관심도": "협업하길 원해요",
  "협업 만족도": "만족했어요",
};

export default function StoreInsightCard({
  title,
  percentage,
  count,
}: IStoreInsightCardProps) {
  const unitText = unitTextMap[title];

  return (
    <div className="bg-gray-200 rounded-lg p-4 min-w-40">
      <p className="mb-2 text-callout font-bold text-gray-700">{title}</p>
      <p className="mb-1 text-body font-bold text-Chateau-Green-400">
        상위 {percentage}%
      </p>
      <p className="text-subheadline font-medium text-gray-500">
        {count}명이 {unitText}
      </p>
    </div>
  );
}
