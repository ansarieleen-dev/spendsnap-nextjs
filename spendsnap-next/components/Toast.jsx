"use client";

import { useUI } from "@/context/UIContext";

export default function Toast() {
  const { toastMsg, toastShow } = useUI();
  return <div className={`toast${toastShow ? " show" : ""}`}>{toastMsg}</div>;
}
