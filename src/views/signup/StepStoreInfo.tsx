"use client";

import { AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import LocationIcon from "@icons/20/location.svg";
import Header from "@/widgets/header/ui/Header";
import {
  StoreFieldValues,
  SignupInputField,
  SignupTitle,
  stepStoreFields,
  useStoreStepForm,
  signupStore,
  putInitialUser,
  PutInitialUserRequest,
} from "@/entities/auth";
import {
  Store,
  StoreListItem,
  useInfiniteStoreRequests,
} from "@/entities/store";
import {
  Button,
  FixedBottomSheetWithBackdrop,
  useDaumPostcode,
  openDaumPostcode,
} from "@/shared";
import { useRouter } from "next/navigation";

export default function StepStoreInfo() {
  const router = useRouter();
  const [searchValue, setSearchValue] = useState(""); // 상점 검색어
  const [showLastChecked, setShowLastChecked] = useState(false); // 마지막 확인 바텀시트 표시 여부

  const name = signupStore((state) => state.name);
  const phone = signupStore((state) => state.phone);
  const storeName = signupStore((state) => state.storeName);
  const address = signupStore((state) => state.address);
  const detailAddress = signupStore((state) => state.detailAddress);
  const storeInfoStep = signupStore((state) => state.storeInfoStep);
  const setStoreInfoStep = signupStore((state) => state.setStoreInfoStep);
  const nextStep = signupStore((state) => state.nextStep);
  const updateField = signupStore((state) => state.updateField);

  useDaumPostcode(); // 다음 주소 검색 API 훅

  const values: StoreFieldValues = { storeName, address, detailAddress };

  const storeNameField = stepStoreFields.find(
    (field) => field.key === "storeName"
  );

  const { data, isLoading } = useInfiniteStoreRequests(searchValue); // 상점 검색

  const {
    current,
    currentFieldIndex,
    touched,
    setTouched,
    handleBlur,
    handleNext,
    setInputRef,
    isCurrentValid,
  } = useStoreStepForm(values, nextStep);

  useEffect(() => {
    // 검색어, 검색 결과 초기화
    if (storeInfoStep !== 1) {
      setSearchValue("");
    }
    // 필드 초기화
    if (storeInfoStep === 2) {
      updateField("storeName", "");
      updateField("address", "");
      updateField("detailAddress", "");
    }
  }, [storeInfoStep, updateField]);

  // 하단 버튼 클릭 핸들러
  const handleNextClick = () => {
    if (stepStoreFields[currentFieldIndex].key === "detailAddress")
      setShowLastChecked(true);
    handleNext();
  };

  // 상점 리스트 아이템 선택 핸들러
  const handleStoreListItemClick = (store: Store) => {
    updateField("storeName", store.name);
    updateField("address", store.address);
    setShowLastChecked(true);
  };

  /**
   * 회원가입 완료 버튼 클릭 핸들러
   * 임시 함수입니다. 추후 수정 필요
   */
  const handleSubmit = async () => {
    const payload: PutInitialUserRequest = {
      name: name,
      email: "hong@example.com",
      phoneNumber: phone,
      joinType: "SOCIAL",
      isAgreedTermsOfService: true,
      store: {
        id: 0,
        businessType: "CAFE",
        name: storeName,
        address: address + detailAddress,
        merchantNumber: "123-45-67890",
      },
    };

    try {
      const response = await putInitialUser(payload);
      console.log(response.message);
      router.push("/signup/complete");
    } catch (err) {
      console.error("초기 정보 업데이트 실패", err);
    }
  };

  // 주소 검색 핸들러
  const handleAddressSearch = () => {
    if (stepStoreFields[currentFieldIndex].key === "address") {
      openDaumPostcode((data) => {
        updateField("address", data.address);
      });
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* 사장님 가게정보 입력 단계 0 - 가게이름 검색 */}
      {storeInfoStep === 0 && storeNameField && (
        <>
          <div className="flex-1 overflow-y-auto pb-32 px-4">
            <SignupTitle title={storeNameField.title} />

            <div className="flex flex-col gap-10 mt-5">
              <SignupInputField
                field={storeNameField}
                value={storeName}
                isCurrent={true}
                touched={false}
                onTouched={() => {}}
                onClick={() => setStoreInfoStep(1)}
                onBlur={() => {}}
                inputRef={undefined}
                readOnly
              />
            </div>
          </div>
          <div className="w-full fixed bottom-5 left-0 px-4">
            <Button
              variant="primary"
              size="lg"
              className="w-full"
              isDisabled={true}
              isRounded
              onClick={() => {}}
            >
              {storeNameField.buttonText}
            </Button>
          </div>
        </>
      )}

      {/* 사장님 가게정보 입력 단계 1 - 가게정보 검색 */}
      {storeInfoStep === 1 && (
        <>
          <div className="h-screen bg-gray-200 px-4">
            <Header
              variant="search"
              searchValue={searchValue}
              onChangeSearch={(e) => setSearchValue(e)}
              onCloseClick={() => setStoreInfoStep(0)}
            />

            {data.length > 0 ? (
              <div className="flex flex-col">
                {showLastChecked && (
                  <FixedBottomSheetWithBackdrop
                    title="이 가게 정보를 등록할까요?"
                    leftButtonLabel="다시 검색하기"
                    rightButtonLabel="등록하기"
                    onLeftClick={() => setShowLastChecked(false)}
                    onRightClick={handleSubmit}
                  >
                    <div className="h-full flex flex-col justify-center gap-2">
                      <p className="text-title">{storeName}</p>
                      <div className="flex flex-row items-center gap-2">
                        <LocationIcon />
                        <p className="text-body">
                          {address} {detailAddress}
                        </p>
                      </div>
                    </div>
                  </FixedBottomSheetWithBackdrop>
                )}
                {data.map((store) => (
                  <StoreListItem
                    key={store.storeId}
                    thumbnail={store.thumbnail}
                    name={store.name}
                    category={""} // 임시로 빌드 에러를 잡기 위해 수정
                    address={store.address}
                    onClick={() => handleStoreListItemClick(store)}
                  />
                ))}
              </div>
            ) : (
              !isLoading &&
              searchValue.trim() && (
                <div className="w-full flex flex-col items-center justify-center gap-6 pt-20">
                  <p className="text-headline text-gray-900">
                    {searchValue} 검색 결과가 없습니다.
                  </p>
                  <Button
                    variant="primary"
                    size="lg"
                    className="max-w-fit"
                    isRounded
                    onClick={() => setStoreInfoStep(2)}
                  >
                    직접 등록하기
                  </Button>
                </div>
              )
            )}
            {isLoading && (
              <div className="text-center text-sm text-gray-400 mt-8">
                검색 중...
              </div>
            )}
          </div>
        </>
      )}

      {/* 사장님 가게정보 입력 단계 2 - 주소 입력 */}
      {storeInfoStep === 2 && (
        <>
          {showLastChecked && (
            <FixedBottomSheetWithBackdrop
              title="입력한 정보가 맞는지 확인해주세요."
              leftButtonLabel="다시 입력하기"
              rightButtonLabel="등록하기"
              onLeftClick={() => setShowLastChecked(false)}
              onRightClick={handleSubmit}
            >
              <div className="h-full flex flex-col justify-center gap-2">
                <p className="text-title">{storeName}</p>
                <div className="flex flex-row items-center gap-2">
                  <LocationIcon />
                  <p className="text-body">
                    {address} {detailAddress}
                  </p>
                </div>
              </div>
            </FixedBottomSheetWithBackdrop>
          )}
          <div className="flex-1 overflow-y-auto pb-32 px-4">
            <SignupTitle title={current.title} />

            <div className="flex flex-col gap-10 mt-5">
              <AnimatePresence>
                {[...stepStoreFields]
                  .slice(0, currentFieldIndex + 1)
                  .reverse() // 새 필드가 위로 추가되도록
                  .map((field, i) => {
                    const indexInOriginal = currentFieldIndex - i;
                    const value = values[field.key];

                    return (
                      <SignupInputField
                        key={field.key}
                        field={field}
                        value={value}
                        isCurrent={indexInOriginal === currentFieldIndex}
                        touched={touched[field.key]}
                        onTouched={() =>
                          setTouched((prev) => ({ ...prev, [field.key]: true }))
                        }
                        onClick={handleAddressSearch}
                        onBlur={handleBlur}
                        inputRef={setInputRef(field.key)}
                        readOnly={field.key === "address"}
                      />
                    );
                  })}
              </AnimatePresence>
            </div>
          </div>
          <div className="w-full fixed bottom-5 left-0 px-4">
            <Button
              variant="primary"
              size="lg"
              className="w-full"
              isRounded
              onClick={handleNextClick}
              isDisabled={!isCurrentValid}
            >
              {current.buttonText}
            </Button>
          </div>
        </>
      )}
    </div>
  );
}
