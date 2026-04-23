import { Header } from "../components/Header";
import { ToolStack } from "../components/ToolStack";
import { Workflows } from "../components/Workflows";
import { Footer } from "../components/Footer";

export default function Home() {
  return (
    <>
      <a href="#main-content" className="skip-link">Skip to main content</a>
      <main id="main-content">
        <Header />
        <ToolStack />
        <Workflows />
      </main>
      <Footer />
    </>
  );
}
