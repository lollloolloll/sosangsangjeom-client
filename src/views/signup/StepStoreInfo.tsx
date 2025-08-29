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
  GetNaverSearchData,
  getNaverSearch,
} from "@/entities/auth";
import { getStoresSearch, StoreListItem, Store } from "@/entities/store";
import { useUserStore } from "@/entities/user"; // Import useUserStore

import {
  BottomCTA,
  Button,
  FixedBottomSheetWithBackdrop,
  mobileCtaPadding,
  useDebounce,
} from "@/shared";
import { useRouter } from "next/navigation";
import { USER_JOIN_TYPE } from "@/entities/user";
import toast from "react-hot-toast";
import clsx from "clsx";

export default function StepStoreInfo() {
  const router = useRouter();
  const [searchValue, setSearchValue] = useState(""); // 장소 검색어
  const [results, setResults] = useState<GetNaverSearchData[]>([]); // 장소 검색 결과
  const [isLoading, setIsLoading] = useState(false); // 장소 검색어 로딩 상태
  const [showLastChecked, setShowLastChecked] = useState(false); // 확인 바텀시트 표시 여부
  const [storeSource, setStoreSource] = useState<"INTERNAL" | "NAVER" | null>(
    null
  );
  const [selectedStore, setSelectedStore] = useState<GetNaverSearchData | null>(
    null
  );
  const [internalStoreData, setInternalStoreData] = useState<Store | null>(
    null
  );
  const [submitting, setSubmitting] = useState(false);

  const debouncedQuery = useDebounce(searchValue, 400);

  const name = signupStore((state) => state.name);
  const phone = signupStore((state) => state.phone);
  const storeName = signupStore((state) => state.storeName);
  const address = signupStore((state) => state.address);
  const storeInfoStep = signupStore((state) => state.storeInfoStep);
  const setStoreInfoStep = signupStore((state) => state.setStoreInfoStep);
  const nextStep = signupStore((state) => state.nextStep);
  const updateField = signupStore((state) => state.updateField);

  const [bottom, setBottom] = useState(0);

  // 네이버 장소 검색
  useEffect(() => {
    const fetchSearchResults = async () => {
      if (!debouncedQuery) return;

      try {
        setIsLoading(true);
        const res = await getNaverSearch({ search: debouncedQuery });
        setResults(res.data.items);
      } catch (err) {
        console.error("검색 실패:", err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchSearchResults();
  }, [debouncedQuery]);

  const values: StoreFieldValues = { storeName, address };

  const storeNameField = stepStoreFields.find(
    (field) => field.key === "storeName"
  );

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
  }, [storeInfoStep, updateField]);

  // 하단 버튼 클릭 핸들러
  const handleNextClick = () => {
    if (stepStoreFields[currentFieldIndex].key === "address")
      setShowLastChecked(true);
    handleNext();
  };

  useEffect(() => {
    const viewport = window.visualViewport;
    if (!viewport) return;
    const handler = () => {
      const offset = window.innerHeight - viewport.height - viewport.offsetTop;
      setBottom(offset > 0 ? offset : 0);
    };
    viewport.addEventListener("resize", handler);
    viewport.addEventListener("scroll", handler);

    return () => {
      viewport.removeEventListener("resize", handler);
      viewport.removeEventListener("scroll", handler);
    };
  });

  // 상점 리스트 아이템 선택 핸들러
  const handleStoreListItemClick = async (store: GetNaverSearchData) => {
    setSelectedStore(store); // 선택 항목 보관
    setIsLoading(true);

    try {
      const internalResult = await getStoresSearch({
        storeName: store.title,
        address: store.address || "",
      });

      if (internalResult.data) {
        setInternalStoreData(internalResult.data);
        setStoreSource("INTERNAL");
        updateField("storeName", internalResult.data.name);
        updateField("address", internalResult.data.address || "");
      } else {
        setInternalStoreData(null);
        setStoreSource("NAVER");
        updateField("storeName", store.title);
        updateField("address", store.address || "");
      }

      setShowLastChecked(true);
    } catch (error) {
      console.error("수집된 상점 검색 실패", error);
      setStoreSource("NAVER");
      updateField("storeName", store.title);
      updateField("address", store.address || "");
      setShowLastChecked(true);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (storeInfoStep === 2) {
      if (storeSource === "INTERNAL" && internalStoreData) {
        updateField("storeName", internalStoreData.name);
        updateField("address", internalStoreData.address || "");
      }

      if (storeSource === "NAVER" && selectedStore) {
        updateField("storeName", selectedStore.title);
        updateField("address", selectedStore.address || "");
      }
    }
  }, [
    storeInfoStep,
    storeSource,
    internalStoreData,
    selectedStore,
    updateField,
  ]);

  // 회원가입 완료 버튼 클릭 핸들러
  const handleSubmit = async () => {
    if (submitting) return; // 중복 제출 방지
    setSubmitting(true);

    const payload: PutInitialUserRequest = {
      name,
      phoneNumber: phone,
      address,
      storeName,
      joinType:
        storeSource === "INTERNAL"
          ? USER_JOIN_TYPE.COLLECT
          : USER_JOIN_TYPE.COLLECT_REQUEST,
      storeId: internalStoreData?.id ?? null,
    };

    try {
      await toast.promise(
        putInitialUser(payload),
        {
          loading: "가입 정보를 저장하고 있어요...",
          success: "저장이 완료되었어요!",
          error: (err) => {
            console.log(err);
            const msg = "저장에 실패했어요. 잠시 후 다시 시도해 주세요.";
            return msg;
          },
        },
        {
          success: { duration: 1500 },
          loading: { duration: Infinity }, // 완료/실패 전까지 유지
        }
      );

      // 사용자 정보 업데이트
      useUserStore.getState().fetchUser();

      // 성공한 경우에만 이동
      router.push("/signup/complete");
    } catch (err) {
      console.error("초기 정보 업데이트 실패", err);
      router.push("/login");
    } finally {
      setSubmitting(false);
    }
  };

  const StoreInfoDisplay = ({
    name,
    address,
  }: {
    name: string;
    address: string;
  }) => (
    <div className="h-full flex flex-col justify-center gap-2">
      <p className="text-title">{name}</p>
      <div className="flex flex-row items-center gap-2">
        <LocationIcon />
        <p className="text-body">{address}</p>
      </div>
    </div>
  );

  return (
    <>
      {/* 사장님 가게정보 입력 단계 0 - 가게 검색 UI만 보여줌 */}
      {storeInfoStep === 0 && storeNameField && (
        <div className="flex-1 min-h-0 flex flex-col bg-gray-100">
          <main
            className={clsx(
              "flex-1 min-h-0 overflow-y-auto px-4",
              mobileCtaPadding
            )}
          >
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
          </main>
          <BottomCTA
            desktopVariant="sticky"
            maxWidthClassName="max-w-screen-sm"
            style={{ bottom: `${bottom}px` }}
          >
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
          </BottomCTA>
        </div>
      )}

      {/* 사장님 가게정보 입력 단계 1 - 가게 검색 */}
      {storeInfoStep === 1 && (
        <>
          <div className="h-screen bg-gray-200 px-4">
            <Header
              variant="search"
              searchValue={searchValue}
              onChangeSearch={(e) => setSearchValue(e)}
              onCloseClick={() => setStoreInfoStep(0)}
            />
            {isLoading && (
              <div className="flex justify-center items-center h-screen">
                <div className="w-10 h-10 border-4 border-gray-300 border-t-primary-500 rounded-full animate-spin" />
              </div>
            )}
            {!isLoading && results.length > 0 && (
              <div className="w-full flex flex-col">
                {showLastChecked && (
                  <FixedBottomSheetWithBackdrop
                    title="이 가게 정보를 등록할까요?"
                    leftButtonLabel="다시 검색하기"
                    rightButtonLabel="등록 요청하기"
                    onLeftClick={() => setShowLastChecked(false)}
                    onRightClick={() => {
                      setStoreInfoStep(2);
                      setShowLastChecked(false);
                    }}
                  >
                    <StoreInfoDisplay name={storeName} address={address} />
                  </FixedBottomSheetWithBackdrop>
                )}
                {results.map((store) => (
                  <StoreListItem
                    key={store.storeId}
                    name={store.title}
                    category={""} // 임시로 빌드 에러를 잡기 위해 수정
                    address={store.address}
                    onClick={() => handleStoreListItemClick(store)}
                  />
                ))}
              </div>
            )}
          </div>
        </>
      )}

      {/* 사장님 가게정보 입력 단계 2 - 가게명, 주소 확인 */}
      {storeInfoStep === 2 && (
        <div className="flex-1 min-h-0 flex flex-col bg-gray-100">
          {showLastChecked && (
            <FixedBottomSheetWithBackdrop
              title="입력한 정보가 맞는지 확인해주세요."
              leftButtonLabel="다시 입력하기"
              rightButtonLabel="등록하기"
              onLeftClick={() => setShowLastChecked(false)}
              onRightClick={handleSubmit}
            >
              <StoreInfoDisplay name={storeName} address={address} />
            </FixedBottomSheetWithBackdrop>
          )}
          <main
            className={clsx(
              "flex-1 min-h-0 overflow-y-auto px-4",
              mobileCtaPadding
            )}
          >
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
                        onClick={() => {}}
                        onBlur={handleBlur}
                        inputRef={setInputRef(field.key)}
                      />
                    );
                  })}
              </AnimatePresence>
            </div>
          </main>
          {!showLastChecked && (
            <BottomCTA
              desktopVariant="sticky"
              maxWidthClassName="max-w-screen-sm"
              style={{ bottom: `${bottom}px` }}
            >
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
            </BottomCTA>
          )}
        </div>
      )}
    </>
  );
}
