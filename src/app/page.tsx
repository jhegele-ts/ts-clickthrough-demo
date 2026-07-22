"use client";

import { Liveboard } from "@/components/liveboard/liveboard";
import { useRouter } from "next/navigation";

const PageHome = () => {
  const router = useRouter();

  const handleStateClicked = (state: string) => {
    router.push(`/detailed?state=${state}`);
  };

  return <Liveboard lb="home" onStateClicked={handleStateClicked} />;
};

export default PageHome;
