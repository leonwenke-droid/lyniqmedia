import LeistungDetailView, {
  leistungMetadata,
} from "@/components/LeistungDetailView";
import { leistungenPages } from "@/data/leistungen-content";
import type { Metadata } from "next";

const page = leistungenPages["ki-software"];

export const metadata: Metadata = leistungMetadata(page);

export default function KiSoftwarePage() {
  return <LeistungDetailView page={page} />;
}
