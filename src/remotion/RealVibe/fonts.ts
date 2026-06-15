import { loadFont } from "@remotion/google-fonts/Inter";
import { loadFont as loadPlayfair } from "@remotion/google-fonts/PlayfairDisplay";
import { loadFont as loadCormorant } from "@remotion/google-fonts/Cormorant";
import { loadFont as loadItalianno } from "@remotion/google-fonts/Italianno";

const { fontFamily: interFont } = loadFont("normal", {
  weights: ["400", "500", "600", "700", "800"],
  subsets: ["latin"],
});

const { fontFamily: playfairFont } = loadFont("normal", {
  weights: ["400", "600", "700"],
  subsets: ["latin"],
});

const { fontFamily: playfairItalicFont } = loadPlayfair("italic", {
  weights: ["400", "600", "700"],
  subsets: ["latin"],
});

const { fontFamily: cormorantFont } = loadFont("normal", {
  weights: ["400", "600", "700"],
  subsets: ["latin"],
});

const { fontFamily: cormorantItalicFont } = loadCormorant("italic", {
  weights: ["400", "600", "700"],
  subsets: ["latin"],
});

const { fontFamily: scriptFont } = loadItalianno("normal", {
  weights: ["400"],
  subsets: ["latin"],
});

export {
  interFont,
  playfairFont,
  playfairItalicFont,
  cormorantFont,
  cormorantItalicFont,
  scriptFont,
};
