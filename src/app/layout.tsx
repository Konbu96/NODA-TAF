import type { Metadata, Viewport } from "next";
import { Noto_Sans_JP } from "next/font/google";
import "./globals.css";
import { BootScreen } from "@/components/BootScreen";
import { AppSetup } from "@/components/AppSetup";
import { NotifyAsk } from "@/components/NotifyAsk";
import { EnterToSave } from "@/components/EnterToSave";
import { PageSlide } from "@/components/PageSlide";
import { PageTransition } from "@/components/PageTransition";

const noto = Noto_Sans_JP({
  variable: "--font-noto",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

// iPhone の起動画面（青い背景にロゴ）。画面の大きさごとに 1 枚ずつ（public/splash）
const SPLASH: [number, number, number][] = [
  [440, 956, 3], [402, 874, 3], [420, 912, 3], [430, 932, 3], [393, 852, 3], [428, 926, 3], [390, 844, 3],
  [375, 812, 3], [414, 896, 3], [414, 896, 2], [414, 736, 3], [375, 667, 2], [320, 568, 2],
];
const startupImage = SPLASH.map(([w, h, r]) => ({
  url: `/splash/${w * r}x${h * r}.png`,
  media: `(device-width: ${w}px) and (device-height: ${h}px) and (-webkit-device-pixel-ratio: ${r}) and (orientation: portrait)`,
}));

export const metadata: Metadata = {
  title: "野田陸上部",
  description: "野田学園 陸上競技部のアプリ",
  appleWebApp: { title: "野田陸上部", capable: true, statusBarStyle: "default", startupImage },
};

export const viewport: Viewport = {
  themeColor: "#1E3A8A",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ja">
      <body className={`${noto.variable} font-sans antialiased`}>
        <div className="relative mx-auto min-h-dvh w-full max-w-[480px] bg-page">
          <PageSlide>{children}</PageSlide>
        </div>
        <EnterToSave />
        <AppSetup />
        <NotifyAsk />
        <PageTransition />
        <BootScreen />
      </body>
    </html>
  );
}
