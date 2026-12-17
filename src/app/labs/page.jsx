import LabsContent from "../components/playground/LabsContent";
import { labsCopy } from "../data/labs";
import { getRequestLanguage } from "../lib/locale";

export async function generateMetadata() {
  const language = await getRequestLanguage();
  const title = "Labs | Christian Fryksten";
  const description = labsCopy[language].intro;
  return {
    title,
    description,
    alternates: { canonical: "https://fryksten.dev/labs" },
    openGraph: { title, description, url: "https://fryksten.dev/labs", type: "website" },
    twitter: { card: "summary", title, description },
  };
}

export default function Labs() {
  return (
    <main className="labs-page">
      <LabsContent />
    </main>
  );
}
