import LeistungDetailView, {
  leistungMetadata,
} from "@/components/LeistungDetailView";
import { leistungenPages } from "@/data/leistungen-content";
import type { Metadata } from "next";

const page = leistungenPages.automatisierung;

export const metadata: Metadata = leistungMetadata(page);

export default function AutomatisierungPage() {
  return <LeistungDetailView page={page} />;
}
