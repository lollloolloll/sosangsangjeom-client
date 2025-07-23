"use client";

import { useEffect, useState } from "react";
import { getTerms, TERMS_TYPE } from "@/entities/auth";
import Header from "@/widgets/header/ui/Header";
import { useParams } from "next/navigation";

export default function TermsModalPage() {
  const params = useParams();
  const type = params?.type as TERMS_TYPE;

  const [url, setUrl] = useState("");

  useEffect(() => {
    const fetchTerms = async () => {
      const res = await getTerms();
      const selected = res.data.find((term) => term.type === type);
      if (selected && typeof selected.url === "string") {
        setUrl(selected.url);
      }
      console.log(selected);
    };
    fetchTerms();
  }, [type]);

  return (
    <div className="fixed inset-0 bg-white z-50">
      <Header
        variant="back"
        onBackClick={() => history.back()}
        className="px-2"
      />
      {url ? (
        <iframe src={url} className="w-full h-[90vh] px-4" />
      ) : (
        <p className="text-center mt-20">약관을 불러오는 중입니다...</p>
      )}
    </div>
  );
}
