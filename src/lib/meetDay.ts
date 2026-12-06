import { diffDays } from "./dates";
import type { DbState } from "./types";

// 大会の日は、アプリを開いたら最初に大会の画面を出す（開くたびに 1 回だけ。そのあとはふつうに使える）

const KEY = "meetDayShown";

/** 今日ある大会（いくつかあるときは、自分がエントリーしている大会を先に） */
export function todayMeetId(db: DbState, today: string, email: string): string | null {
  const meets = Object.values(db.meets).filter((m) => diffDays(today, m.startDate) >= 0 && diffDays(today, m.endDate || m.startDate) <= 0);
  if (!meets.length) return null;
  const mine = meets.find((m) => db.entries[m.id]?.[email]);
  return (mine ?? meets[0]).id;
}

/** このアプリを開いてから、まだ大会の画面を出していないか（アプリを閉じると消える sessionStorage で覚える） */
export function meetDayPending(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return !sessionStorage.getItem(KEY);
  } catch {
    return false;
  }
}

export function markMeetDayShown() {
  try {
    sessionStorage.setItem(KEY, "1");
  } catch {
    // 保存できなくても、大会の画面がもう一度出るだけ
  }
}
