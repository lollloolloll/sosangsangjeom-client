import { AGREEMENTS_PROGRESS_STATE } from "./types";

export const AGREEMENTS_PROGRESS_STATE_META: Record<
  AGREEMENTS_PROGRESS_STATE,
  { label: string; color: "green" | "gray" | "red" }
> = {
  PENDING: { label: "대기", color: "gray" },
  RECRUITING: { label: "모집중", color: "green" },
  STARTING: { label: "모집완료", color: "gray" },
  COMPLETED: { label: "종료", color: "gray" },
  REOPENED: { label: "재오픈", color: "gray" },
};
