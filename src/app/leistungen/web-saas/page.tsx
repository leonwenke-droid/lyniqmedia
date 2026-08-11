import LeistungDetailView, {
  leistungMetadata,
} from "@/components/LeistungDetailView";
import { leistungenPages } from "@/data/leistungen-content";
import type { Metadata } from "next";

const page = leistungenPages["web-saas"];

export const metadata: Metadata = leistungMetadata(page);

export default function WebSaasPage() {
  return <LeistungDetailView page={page} />;
}
