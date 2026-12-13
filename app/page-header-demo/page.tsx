import meta from "../../components/helper/metadata";
import PageHeader from "@/components/ui/PageHeader";

export const metadata = meta(
  "PageHeader Demo",
  "Standalone demo of the PageHeader component"
);

export default function PageHeaderDemo() {
  return (
    <main className="min-h-screen bg-background text-foreground py-20">
      <PageHeader
        title="PageHeader Demo"
        description="A presentational page title plus optional description, built on Container."
      />
      <p className="mt-8 text-muted-foreground">
        Renders standalone (not yet wired into routes — route wiring happens in Phase 4).
      </p>
    </main>
  );
}
