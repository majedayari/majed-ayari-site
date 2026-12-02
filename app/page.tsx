import type { Metadata } from "next";
import { MefHome } from "@/components/MefHome";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return <MefHome />;
}
