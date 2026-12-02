"use client";

import { usePathname } from "next/navigation";
import { introActive, useIntro } from "@/store/intro";
import EntryOverlay from "./EntryOverlay";
import HomeUI from "./HomeUI";
import TopBar from "./TopBar";

export default function Chrome() {
  const pathname = usePathname();
  const entering = introActive(useIntro((s) => s.stage));
  return (
    <>
      {pathname === "/" ? <HomeUI hidden={entering} /> : <TopBar pathname={pathname} />}
      <EntryOverlay />
    </>
  );
}
