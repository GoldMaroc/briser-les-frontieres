import { permanentRedirect } from "next/navigation";

export default function LegacyPermanentRedirect() {
  permanentRedirect("/rendez-vous");
}
