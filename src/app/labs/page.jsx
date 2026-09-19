import PlaygroundExperiments from "../components/playground/PlaygroundExperiments";
import { getRequestLanguage } from "../lib/locale";

export async function generateMetadata() {
  const language = await getRequestLanguage();
  return {
    title: `${language === "sv" ? "Lekplats" : "Playground"} | Christian Fryksten`,
    description: language === "sv"
      ? "Experiment i webbläsaren med material, rörelse och generativa system av Christian Fryksten."
      : "Browser native experiments in materials, motion and generative systems by Christian Fryksten.",
    alternates: { canonical: "https://fryksten.dev/labs" },
  };
}

export default function Playground() {
  return (
    <main className="playground-page">
      <PlaygroundExperiments />
    </main>
  );
}
