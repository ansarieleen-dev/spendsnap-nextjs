"use client";

import { useState } from "react";
import { useUI } from "@/context/UIContext";
import { PlusIcon } from "@/lib/ui-icons";

export default function Fab() {
  const { openTxModal } = useUI();
  const [flash, setFlash] = useState(false);

  function handleClick() {
    setFlash(false);
    // restart the flash animation on every tap
    requestAnimationFrame(() => setFlash(true));
    openTxModal(null, null);
  }

  return (
    <>
      <div className={`fab-flash${flash ? " on" : ""}`} onAnimationEnd={() => setFlash(false)} />
      <button className="fab" aria-label="Add transaction" onClick={handleClick}>
        <PlusIcon />
      </button>
    </>
  );
}
