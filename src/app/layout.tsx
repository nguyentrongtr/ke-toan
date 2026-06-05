import "./globals.css";
import React from "react";

export const metadata = {
  title: "Phần mềm Kế toán Báo chí",
  description: "Dự án phần mềm Kế toán Báo chí thiết kế bởi Antigravity",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi">
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600&display=swap" rel="stylesheet" />
        <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@tabler/icons-webfont@3.19.0/dist/tabler-icons.min.css" />
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}
