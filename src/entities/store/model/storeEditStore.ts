// @/entities/store/model/useStoreEditStore.ts

import { create } from "zustand";
import { StoreDetail, UpdateStoreRequest } from "../types";

// 상태 인터페이스 확장
interface StoreEditState {
  id: number | null;

  // EssentialInfoTab 관련
  name: string;
  phone: string;
  content: string;
  address: string;
  latitude: number | null;
  longitude: number | null;
  infoStoreTypeIds: number[];

  // OperatingHoursTab 관련
  weekdayHours: { start: string; end: string };
  weekendHours: { start: string; end: string };
  hasRegularHoliday: boolean;
  regularHolidays: number[]; // 1:월 ~ 7:일
  specificHolidays: string[]; // "yyyy-MM-dd" 형식

  // AdditionalInfoTab 관련
  homepageLink: string;
  instagramLink: string;
  naverBlogLink: string;
  naverPlaceLink: string;
  etcLinks: string[];
}

// 액션 인터페이스 확장
interface StoreEditActions {
  // EssentialInfoTab 액션
  setName: (name: string) => void;
  setPhone: (phone: string) => void;
  setContent: (content: string) => void;
  setAddress: (address: string) => void;
  setCoordinates: (lat: number, lng: number) => void;
  setInfoStoreTypeIds: (ids: number[]) => void;

  // OperatingHoursTab 액션
  setWeekdayHours: (hours: { start: string; end: string }) => void;
  setWeekendHours: (hours: { start: string; end: string }) => void;
  setHasRegularHoliday: (hasHoliday: boolean) => void;
  setRegularHolidays: (days: number[]) => void;
  setSpecificHolidays: (dates: string[]) => void;

  // AdditionalInfoTab 액션
  setHomepageLink: (link: string) => void;
  setInstagramLink: (link: string) => void;
  setNaverBlogLink: (link: string) => void;
  setNaverPlaceLink: (link: string) => void;
  setEtcLinks: (links: string[]) => void;

  // 스토어 관리 액션
  initializeStore: (store: StoreDetail) => void;
  getUpdatePayload: () => UpdateStoreRequest;
  reset: () => void;
}

// 초기 상태 객체 확장
const initialState: StoreEditState = {
  id: null,
  name: "",
  phone: "",
  content: "",
  address: "",
  latitude: null,
  longitude: null,
  infoStoreTypeIds: [],
  weekdayHours: { start: "", end: "" },
  weekendHours: { start: "", end: "" },
  hasRegularHoliday: false,
  regularHolidays: [],
  specificHolidays: [],
  homepageLink: "",
  instagramLink: "",
  naverBlogLink: "",
  naverPlaceLink: "",
  etcLinks: [],
};

const parseBusinessHours = (businessHours: string | null | undefined) => {
  // ... (기존과 동일)
  if (!businessHours)
    return { weekday: { start: "", end: "" }, weekend: { start: "", end: "" } };
  const parts = businessHours.split(", ");
  let weekday = { start: "", end: "" };
  let weekend = { start: "", end: "" };
  parts.forEach((part) => {
    if (part.startsWith("평일")) {
      const times = part.replace("평일 ", "").split("-");
      weekday = { start: times[0] || "", end: times[1] || "" };
    } else if (part.startsWith("주말")) {
      const times = part.replace("주말 ", "").split("-");
      weekend = { start: times[0] || "", end: times[1] || "" };
    }
  });
  return { weekday, weekend };
};

export const useStoreEditStore = create<StoreEditState & StoreEditActions>(
  (set, get) => ({
    ...initialState,

    // 액션 구현
    setName: (name) => set({ name }),
    setPhone: (phone) => set({ phone }),
    setContent: (content) => set({ content }),
    setAddress: (address) => set({ address }),
    setCoordinates: (lat, lng) => set({ latitude: lat, longitude: lng }),
    setInfoStoreTypeIds: (ids) => set({ infoStoreTypeIds: ids }),
    setWeekdayHours: (hours) => set({ weekdayHours: hours }),
    setWeekendHours: (hours) => set({ weekendHours: hours }),
    setHasRegularHoliday: (hasHoliday) =>
      set({ hasRegularHoliday: hasHoliday }),
    setRegularHolidays: (days) => set({ regularHolidays: days }),
    setSpecificHolidays: (dates) => set({ specificHolidays: dates }),
    setHomepageLink: (link) => set({ homepageLink: link }),
    setInstagramLink: (link) => set({ instagramLink: link }),
    setNaverBlogLink: (link) => set({ naverBlogLink: link }),
    setNaverPlaceLink: (link) => set({ naverPlaceLink: link }),
    setEtcLinks: (links) => set({ etcLinks: links }),

    // initializeStore 로직 업데이트
    initializeStore: (store) => {
      const { weekday, weekend } = parseBusinessHours(store.businessHours);
      // TODO: API 응답에 따라 휴무일 파싱 로직 추가 필요
      // const parsedHolidays = parseHolidays(store.holidays);
      set({
        id: store.id,
        name: store.name || "",
        phone: store.phone || "",
        content: store.content || "",
        address: store.address || "",
        latitude: store.latitude ? Number(store.latitude) : null,
        longitude: store.longitude ? Number(store.longitude) : null,
        infoStoreTypeIds: store.infoStoreType?.map((type) => type.id) || [],
        weekdayHours: weekday,
        weekendHours: weekend,
        // hasRegularHoliday: parsedHolidays.hasRegularHoliday,
        // regularHolidays: parsedHolidays.regularHolidays,
        // specificHolidays: parsedHolidays.specificHolidays,
        homepageLink: store.homepageLink || "",
        instagramLink: store.instagramLink || "",
        naverBlogLink: store.naverBlogLink || "",
        naverPlaceLink: store.naverPlaceLink || "",
        etcLinks: store.etcLinks || [],
      });
    },

    // getUpdatePayload 로직 업데이트
    getUpdatePayload: () => {
      const state = get();
      const businessHoursPayload = [];
      if (state.weekdayHours.start && state.weekdayHours.end) {
        businessHoursPayload.push(
          `평일 ${state.weekdayHours.start}-${state.weekdayHours.end}`
        );
      }
      if (state.weekendHours.start && state.weekendHours.end) {
        businessHoursPayload.push(
          `주말 ${state.weekendHours.start}-${state.weekendHours.end}`
        );
      }
      // TODO: API 요청 형식에 맞게 휴무일 데이터 가공 필요
      // const holidaysPayload = ...

      // UpdateStoreRequest 타입에 맞게 필드 반환
      return {
        name: state.name,
        phone: state.phone,
        content: state.content,
        address: state.address,
        latitude: state.latitude,
        longitude: state.longitude,
        infoStoreTypeIds: state.infoStoreTypeIds,
        businessHours: businessHoursPayload.join(", ") || null,
        // holidays: holidaysPayload,
        homepageLink: state.homepageLink,
        instagramLink: state.instagramLink,
        naverBlogLink: state.naverBlogLink,
        naverPlaceLink: state.naverPlaceLink,
        etcLinks: state.etcLinks,
      };
    },

    reset: () => set(initialState),
  })
);
