import { Footer } from "./Footer";
import { Header } from "./Header";
import { MobileBookBar } from "./MobileBookBar";

export function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      <main id="main">{children}</main>
      <Footer />
      <MobileBookBar />
    </>
  );
}
