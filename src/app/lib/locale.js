import { cookies, headers } from "next/headers";

export async function getRequestLanguage() {
  const cookieLanguage = (await cookies()).get("site-language")?.value;
  if (cookieLanguage === "sv" || cookieLanguage === "en") return cookieLanguage;

  const accepted = (await headers()).get("accept-language") || "";
  const preferred = accepted.split(",").map((part) => part.trim().split(";")[0].toLowerCase())
    .find((part) => part.startsWith("sv") || part.startsWith("en"));
  return preferred?.startsWith("sv") ? "sv" : "en";
}
