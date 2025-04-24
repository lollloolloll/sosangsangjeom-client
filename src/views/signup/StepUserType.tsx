"use client";

import { useRouter } from "next/navigation";
import { useSignupStore, SignupTitle } from "@/entities/auth";
import { Avatar, Button } from "@/shared";

export default function StepUserType() {
  const router = useRouter();

  const userType = useSignupStore((state) => state.userType);
  const updateField = useSignupStore((state) => state.updateField);
  const nextStep = useSignupStore((state) => state.nextStep);
  const isNextDisabled = useSignupStore((state) => state.isNextDisabled);

  // 사용자 유형 선택 핸들러
  const handleUserTypeSelect = (type: "business" | "consumer") => {
    updateField("userType", type);
    updateField("isNextDisabled", false);
  };

  // 다음 버튼 클릭 핸들러
  const handleNextClick = () => {
    if (userType === "consumer") {
      router.push("/signup/complete?type=consumer");
    } else nextStep();
  };

  return (
    <div className="flex flex-col max-h-screen">
      <div className="flex-1">
        <SignupTitle subtitle="어쩌구 저쩌구 유저" title="선택해주세요." />

        {/* 사용자 유형 선택 */}
        <div className="flex gap-2 justify-center mt-16">
          <button
            type="button"
            className="p-5"
            onClick={() => handleUserTypeSelect("business")}
          >
            <Avatar
              type="store"
              size="lg"
              isSelected={userType === "business"}
            />
            <p
              className={`mt-[0.87rem] text-headline text-gray-500 ${
                userType === "business"
                  ? "!text-Chateau-Green-400 font-bold"
                  : ""
              }`}
            >
              사장님
            </p>
          </button>
          <button
            type="button"
            className="p-5"
            onClick={() => handleUserTypeSelect("consumer")}
          >
            <Avatar
              type="user"
              size="lg"
              isSelected={userType === "consumer"}
            />
            <p
              className={`mt-[0.87rem] text-headline text-gray-500 ${
                userType === "consumer"
                  ? "!text-Chateau-Green-400 font-bold"
                  : ""
              }`}
            >
              소비자
            </p>
          </button>
        </div>

        {/* 사용자 유형 설명 */}
        <div className="mt-20 px-4">
          {userType === "business" && (
            <div>
              <p className="text-gray-900 font-semibold">
                사장님, 이런 서비스를 이용할 수 있어요
              </p>
              <ul className="list-none mt-2 text-body text-gray-700">
                <li>📍 한줄 설명 한줄 설명</li>
                <li>💡 한줄 설명 한줄 설명</li>
                <li>💰 한줄 설명 한줄 설명</li>
              </ul>
            </div>
          )}
          {userType === "consumer" && (
            <div>
              <p className="text-gray-900 font-semibold">
                소비자님, 이런 서비스를 이용하게 돼요
              </p>
              <ul className="list-none mt-2 text-body text-gray-700">
                <li>📍 한줄 설명 한줄 설명</li>
                <li>💡 한줄 설명 한줄 설명</li>
                <li>💰 한줄 설명 한줄 설명</li>
              </ul>
            </div>
          )}
        </div>
      </div>

      <div className="w-full fixed bottom-5 left-0 px-4">
        <Button
          variant="primary"
          size="lg"
          className="w-full"
          onClick={handleNextClick}
          isDisabled={isNextDisabled}
        >
          다음
        </Button>
      </div>
    </div>
  );
}
