import { About } from "@/components/about";
import { AppProvider } from "@/components/app-provider";
import { Contact } from "@/components/contact";
import { Cursor } from "@/components/cursor";
import { Experience } from "@/components/experience";
import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { Preloader } from "@/components/preloader";
import { Rail, TalkBadge } from "@/components/rail";
import { Sylar } from "@/components/sylar";
import { Work } from "@/components/work";
import { Toolkit, Writing } from "@/components/writing";
import { getSylarRating } from "@/lib/lichess";

export default async function Home() {
  const rating = await getSylarRating();
  return (
    <AppProvider>
      <Preloader />
      <Header />
      <Rail />
      <TalkBadge />
      <main>
        <Hero />
        <About />
        <Work />
        <Sylar rating={rating} />
        <Experience />
        <Toolkit />
        <Writing />
        <Contact />
      </main>
      <Cursor />
    </AppProvider>
  );
}
