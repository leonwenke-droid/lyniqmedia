import LeistungDetailView, {
  leistungMetadata,
} from "@/components/LeistungDetailView";
import { leistungenPages } from "@/data/leistungen-content";
import type { Metadata } from "next";

const page = leistungenPages["mvp-entwicklung"];

export const metadata: Metadata = leistungMetadata(page);

export default function MvpEntwicklungPage() {
  return <LeistungDetailView page={page} />;
}
