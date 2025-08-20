import { useEffect, useState } from "react";

import {
  CollaborationMethodItem,
  createCollaborationStore,
  AgreementCategory,
  GetAgreementTypesData,
  getAgreementTypesRequests,
} from "@/entities/collaboration";
import { BottomCTA, Button } from "@/shared";

export default function StepMethod() {
  const [typeList, setTypeList] = useState<GetAgreementTypesData[]>(); // 소상팩 타입
  const [categoryList, setCategoryList] = useState<AgreementCategory[]>([]); // 소상팩 타입의 하위 카테고리
  const [selectedOption, setSelectedOption] = useState(0); // 선택된 하위 카테고리
  const [isLoading, setIsLoading] = useState(true);

  const nextStep = createCollaborationStore((s) => s.nextStep);
  const isNextDisabled = createCollaborationStore((s) => s.isNextDisabled);
  const updateField = createCollaborationStore((s) => s.updateField);
  const method = createCollaborationStore((s) => s.method);

  useEffect(() => {
    const fetchTypes = async () => {
      try {
        const { data } = await getAgreementTypesRequests({
          page: 1,
          take: 10,
        });
        setTypeList(Array.isArray(data) ? data : [data]);

        const categories = (Array.isArray(data) ? data : [data]).flatMap(
          (type) => type.categories || []
        );
        setCategoryList(categories);
      } catch (error) {
        console.error("타입 불러오기 실패:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchTypes();
  }, []);

  const handleMethodItemClick = (index: number) => {
    if (typeList && typeList[index].id !== 1) {
      setSelectedOption(0); // 하위 옵션 초기화
    }

    // 🔥 수정: item.id로 저장하도록 변경
    updateField("method", typeList![index].id);
    updateField("isNextDisabled", false);
  };

  if (isLoading) return <p className="p-4">로딩 중...</p>;

  return (
    <div className="flex-1 min-h-0 flex flex-col">
      {/* 스크롤 가능한 영역 */}
      <div className="overflow-y-auto scrollbar-hidden h-full pb-44">
        <div className="flex flex-col gap-2 py-3">
          {typeList &&
            typeList.map((item, index) => (
              <CollaborationMethodItem
                key={item.id}
                iconUrl={item.iconUrl}
                typeValue={item.value}
                description={item.description}
                isSelected={method === item.id}
                onClick={() => handleMethodItemClick(index)}
                category={categoryList}
                selectedCategoryId={item.id === 1 ? selectedOption : undefined}
                onSelectCategory={
                  item.id === 1
                    ? (id) => {
                        setSelectedOption(id);
                        // 🔥 수정: 여기도 item.id로 변경
                        updateField("method", item.id);
                        updateField("detailCategory", id);
                        updateField("isNextDisabled", false);
                      }
                    : undefined
                }
              />
            ))}
        </div>

        <p className="py-4 text-callout text-center text-gray-500">
          소상팩 방식은 언제든 수정이 가능하니, 편하게 시작해보세요.
        </p>
      </div>

      {/* 하단 고정 버튼 */}
      <BottomCTA desktopVariant="sticky" maxWidthClassName="max-w-screen-sm">
        <Button
          variant="primary"
          size="lg"
          isRounded
          className="w-full"
          onClick={nextStep}
          isDisabled={isNextDisabled}
        >
          다음
        </Button>
      </BottomCTA>
    </div>
  );
}
