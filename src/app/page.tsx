"use client";
import { useEffect, useMemo, useState } from "react";
import { dicts, type Lang } from "@/i18n";
import { LangCtx } from "@/components/ui";
import Header from "@/components/Header";
import Hero, { BuiltFor } from "@/components/Hero";
import TempleTour from "@/components/TempleTour";
import PutToWork from "@/components/PutToWork";
import WhatHickory from "@/components/WhatHickory";
import Timeline from "@/components/Timeline";
import Programs from "@/components/Programs";
import ExamPanel from "@/components/ExamPanel";
import Footer from "@/components/Footer";

export default function Page() {
  const [lang, setLang] = useState<Lang>("en");
  const ctx = useMemo(() => ({ lang, d: dicts[lang] }), [lang]);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  return (
    <LangCtx.Provider value={ctx}>
      <div id="top" className="relative overflow-clip">
        <Header lang={lang} setLang={setLang} />
        <main>
          <Hero />
          <TempleTour />
          <BuiltFor />
          <PutToWork />
          <WhatHickory />
          <Timeline />
          <Programs />
          <ExamPanel />
        </main>
        <Footer />
      </div>
    </LangCtx.Provider>
  );
}
