"use client";
import { Toaster } from "react-hot-toast";

export default function AppToaster() {
  return (
    <Toaster
      position="top-center"
      gutter={8}
      toastOptions={{
        duration: 2500,
        style: { fontSize: "14px", lineHeight: "20px" },
      }}
    />
  );
}
