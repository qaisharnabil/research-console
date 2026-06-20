import type { ChannelId } from "@/lib/channels";
import { NexoraHero } from "./NexoraHero";
import { OrvionHero } from "./OrvionHero";
import { IctHero } from "./IctHero";

type Props = {
  system: ChannelId;
  colorHex: string;
  className?: string;
};

export function HeroIllustration({ system, colorHex, className }: Props) {
  switch (system) {
    case "nexora":
      return <NexoraHero colorHex={colorHex} className={className} />;
    case "orvion":
      return <OrvionHero colorHex={colorHex} className={className} />;
    case "ict":
      return <IctHero colorHex={colorHex} className={className} />;
  }
}
