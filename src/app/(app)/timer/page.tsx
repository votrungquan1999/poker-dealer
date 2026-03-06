import { SoundSettingsProvider } from "src/components/timer/SoundSettingsContext";
import { TimerProvider } from "src/components/timer/TimerContext";
import { TimerPageContent } from "src/components/timer/TimerPage";

export default function TimerPage() {
  return (
    <SoundSettingsProvider>
      <TimerProvider>
        <TimerPageContent />
      </TimerProvider>
    </SoundSettingsProvider>
  );
}
