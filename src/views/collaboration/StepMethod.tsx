import { useEffect, useState } from "react";

import {
  CollaborationMethodItem,
  createCollaborationStore,
  infoAgreementsCategory,
  InfoAgreementsCategoryData,
  infoAgreementsType,
  InfoAgreementsTypeData,
} from "@/entities/collaboration";
import { IMethodDetailData } from "@/entities/collaboration/ui/new/MethodDetailOptionSelector";
import { Button } from "@/shared";

export default function StepMethod() {
  const [typeList, setTypeList] = useState<InfoAgreementsTypeData[]>();
  const [categoryList, setCategoryList] = useState<IMethodDetailData[]>([]);
  const [selectedOption, setSelectedOption] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  const nextStep = createCollaborationStore((s) => s.nextStep);
  const isNextDisabled = createCollaborationStore((s) => s.isNextDisabled);
  const updateField = createCollaborationStore((s) => s.updateField);
  const method = createCollaborationStore((s) => s.method);

  useEffect(() => {
    const fetchTypes = async () => {
      try {
        const { data } = await infoAgreementsType();
        setTypeList(data);
        console.log(data);
      } catch (error) {
        console.error("타입 불러오기 실패:", error);
      } finally {
        setIsLoading(false);
      }
    };

    const fetchCategories = async () => {
      try {
        const { data } = await infoAgreementsCategory();

        const list = data.map((item: InfoAgreementsCategoryData) => ({
          id: item.id,
          value: item.value,
        }));

        setCategoryList(list);
        console.log(data);
      } catch (error) {
        console.error("카테고리 불러오기 실패:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchTypes();
    fetchCategories();
  }, []);

  const handleMethodItemClick = (index: number) => {
    if (typeList && typeList[index].id !== 1) {
      setSelectedOption(0); // 하위 옵션 초기화
    }

    updateField("method", index + 1);
    updateField("isNextDisabled", false);
  };

  if (isLoading) return <p className="p-4">로딩 중...</p>;

  return (
    <div className="h-screen overflow-hidden relative">
      {/* 스크롤 가능한 영역 */}
      <div className="overflow-y-auto scrollbar-hidden h-full pb-44">
        <div className="flex flex-col gap-2 py-3">
          {typeList &&
            typeList.map((item, index) => (
              <CollaborationMethodItem
                key={item.id}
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
                        updateField("method", index + 1);
                        updateField("detailCategory", id);
                        updateField("isNextDisabled", false);
                      }
                    : undefined
                }
              />
            ))}
        </div>

        <p className="py-4 text-callout text-center text-gray-500">
          협업 방식은 언제든 수정이 가능하니, 편하게 시작해보세요.
        </p>
      </div>

      {/* 하단 고정 버튼 */}
      <div className="fixed w-full bottom-0 left-0 px-4 py-2 z-10 bg-gray-100">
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
      </div>
    </div>
  );
}
