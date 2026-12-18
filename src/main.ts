import "./card";

interface CustomCard {
  type: string;
  name: string;
  description: string;
  preview?: boolean;
  documentationURL?: string;
}
declare global { interface Window { customCards?: CustomCard[] } }

window.customCards ??= [];
if (!window.customCards.some(card => card.type === "techo5-card")) {
  window.customCards.push({
    type: "techo5-card",
    name: "TECHO5 Card",
    description: "Select a TECHO5 Echo to control its microphone, speaker, light ring and intercom.",
    preview: true,
    documentationURL: "https://github.com/ibariens/techo5-card"
  });
}
