"use client";

import { useState } from "react";
import dynamic from "next/dynamic";

const DynamicPopup = dynamic(() => import("@/components/pop-up"), {
  loading: () => (
    <div className="fixed inset-0 flex items-center justify-center bg-background/80 backdrop-blur-sm">
      <div className="rounded-xl border border-border bg-card p-6 text-card-foreground shadow-lg">
        Loading popup...
      </div>
    </div>
  ),
  ssr: false,
});

export default function PopupTestPage() {
  const [isPopupOpen, setIsPopupOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background text-foreground p-8">
      <h1 className="text-3xl font-bold mb-6">
        Dynamic Import Popup Test
      </h1>

      <button
        onClick={() => setIsPopupOpen(true)}
        className="rounded-lg bg-primary px-6 py-3 text-primary-foreground hover:opacity-90 transition"
      >
        Open Dynamic Popup
      </button>

      <DynamicPopup
        isOpen={isPopupOpen}
        onClose={() => setIsPopupOpen(false)}
        title="Dynamically Imported Popup"
      />
    </div>
  );
}