import { create } from "zustand";
import { StoreDetail, UpdateStoreRequest } from "../types";

interface StoreEditState {
  name: string;
  phone: string;
  content: string;
  infoStoreTypeIds: number[];
  weekdayHours: { start: string; end: string };
  weekendHours: { start: string; end: string };
}

interface StoreEditActions {
  setName: (name: string) => void;
  setPhone: (phone: string) => void;
  setContent: (content: string) => void;
  setInfoStoreTypeIds: (ids: number[]) => void;
  setWeekdayHours: (hours: { start: string; end: string }) => void;
  setWeekendHours: (hours: { start: string; end: string }) => void;
  initializeStore: (store: StoreDetail) => void;
  getUpdatePayload: () => UpdateStoreRequest;
}

const parseBusinessHours = (
  businessHoursString: string | null | undefined
) => {
  if (!businessHoursString) {
    return {
      weekday: { start: "", end: "" },
      weekend: { start: "", end: "" },
    };
  }
  const parts = businessHoursString.split(", ");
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
    name: "",
    phone: "",
    content: "",
    infoStoreTypeIds: [],
    weekdayHours: { start: "", end: "" },
    weekendHours: { start: "", end: "" },

    setName: (name) => set({ name }),
    setPhone: (phone) => set({ phone }),
    setContent: (content) => set({ content }),
    setInfoStoreTypeIds: (ids) => set({ infoStoreTypeIds: ids }),
    setWeekdayHours: (hours) => set({ weekdayHours: hours }),
    setWeekendHours: (hours) => set({ weekendHours: hours }),

    initializeStore: (store) => {
      const { weekday, weekend } = parseBusinessHours(store.businessHours);
      set({
        name: store.name || "",
        phone: store.phone || "",
        content: store.content || "",
        infoStoreTypeIds:
          store.infoStoreType?.map((type) => type.id) || [],
        weekdayHours: weekday,
        weekendHours: weekend,
      });
    },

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

      return {
        name: state.name,
        phone: state.phone,
        content: state.content,
        infoStoreTypeIds: state.infoStoreTypeIds,
        businessHours: businessHoursPayload.join(", ") || null,
      };
    },
  })
);
