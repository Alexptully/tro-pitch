import type { Metadata } from "next";
import { PresenterView } from "@/components/deck/PresenterView";
import { team } from "@/content/config";

export const metadata: Metadata = {
  title: `${team.productName} presenter view`,
};

export default function PresenterPage() {
  return <PresenterView />;
}
