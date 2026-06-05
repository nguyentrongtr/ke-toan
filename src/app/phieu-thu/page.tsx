"use client";

import { useEffect } from "react";

export default function PhieuThuPage() {
  useEffect(() => {
    window.location.replace("/so-quy-tien-mat?open=phieu-thu");
  }, []);

  return null;
}
