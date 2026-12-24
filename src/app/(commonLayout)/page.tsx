import SnowFall from "@/components/home/SnowFall";
import HomePage from "@/components/public-view/home/homePage";
import { Suspense } from "react";

export default function Home() {
  return (
    <div>
      {/* <Suspense fallback={null}> */}
        <SnowFall />
        <HomePage />
      {/* </Suspense> */}
    </div>
  );
}