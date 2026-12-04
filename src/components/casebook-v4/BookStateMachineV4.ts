export type BookStateV4 =
  | "CLOSED"
  | "HOVER_PREVIEW"
  | "FOCUSED"
  | "OPENING"
  | "OPENED"
  | "CLOSING";

export const BOOK_TRANSITIONS_V4 = {
  focusedDelayMs: 430,
  openingDurationMs: 1520,
  closingDurationMs: 1050,
} as const;

export function isCoverPhaseV4(state: BookStateV4) {
  return state === "CLOSED" || state === "HOVER_PREVIEW" || state === "FOCUSED";
}

export function isBookPhaseV4(state: BookStateV4) {
  return state === "OPENING" || state === "OPENED" || state === "CLOSING";
}

export function shouldMountCaseVideoV4(state: BookStateV4) {
  return state === "OPENING" || state === "OPENED" || state === "CLOSING";
}
