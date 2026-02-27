import { PotProvider } from "src/components/pot/PotContext";
import { PotPageContent } from "src/components/pot/PotPageContent";

export default function PotPage() {
  return (
    <PotProvider>
      <PotPageContent />
    </PotProvider>
  );
}
