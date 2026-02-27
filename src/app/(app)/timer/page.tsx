import { TimerProvider } from "src/components/timer/TimerContext";
import { TimerPageContent } from "src/components/timer/TimerPage";

export default function TimerPage() {
  return (
    <TimerProvider>
      <TimerPageContent />
    </TimerProvider>
  );
}
