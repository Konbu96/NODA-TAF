// 開発者だけが使う、このスマホだけの切りかえ（localStorage に入れる）
import { useSyncExternalStore } from "react";

const NOTIFY_TEST_KEY = "showNotifyTest";
const listeners = new Set<() => void>();

/** マイページの「テスト通知を送る」ボタンを出すか（ふだんは出さない） */
export function showNotifyTest(): boolean {
  return typeof window !== "undefined" && localStorage.getItem(NOTIFY_TEST_KEY) === "1";
}

export function setShowNotifyTest(on: boolean) {
  if (on) localStorage.setItem(NOTIFY_TEST_KEY, "1");
  else localStorage.removeItem(NOTIFY_TEST_KEY);
  listeners.forEach((l) => l());
}

export function useShowNotifyTest(): boolean {
  return useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    showNotifyTest,
    () => false,
  );
}

/** 開発者のボタンを出す人 */
const DEV_NAMES = ["岡本一", "開発ボット"];
export const isDevUser = (m: { isAdmin: boolean; name: string }) => m.isAdmin || DEV_NAMES.includes(m.name.replace(/\s/g, ""));
