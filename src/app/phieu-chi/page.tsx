"use client";

import { useEffect } from "react";

export default function PhieuChiPage() {
  useEffect(() => {
    window.location.replace("/so-quy-tien-mat?open=phieu-chi");
  }, []);

  return null;
}
