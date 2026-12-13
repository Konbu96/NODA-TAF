"use client";

import { useEffect, useState } from "react";
import { useApp } from "@/lib/useApp";

// アプリを開いた直後、データを読みこむまでの画面。
// スマホの起動画面（青い背景にロゴ）とつながるように、同じ青・同じ大きさのロゴを出す。
// サーバーで作った最初の HTML にも入るので、読みこみの途中で白い画面が出ない
export function BootScreen() {
  const { ready } = useApp();
  const [gone, setGone] = useState(false);
  useEffect(() => {
    if (!ready) return;
    const t = setTimeout(() => setGone(true), 220);
    return () => clearTimeout(t);
  }, [ready]);
  if (gone) return null;
  return (
    <div aria-hidden className={`fixed inset-0 z-[80] flex items-center justify-center bg-[#1E3A8A] ${ready ? "anim-fade-out pointer-events-none" : ""}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/icon-512.png" alt="" className="w-1/2 max-w-[240px]" />
    </div>
  );
}
