import { permanentRedirect } from "next/navigation";

export default function ArchivedRedirectPage() {
  permanentRedirect("/");
}
