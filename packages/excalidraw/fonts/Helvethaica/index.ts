import { type ExcalidrawFontFaceDescriptor } from "../Fonts";

import HelvethaicaRegular from "./Helvethaica-Regular.woff2";
import HelvethaicaMedium from "./Helvethaica-Medium.woff2";
import HelvethaicaBold from "./Helvethaica-Bold.woff2";
import HelvethaicaItalic from "./Helvethaica-Italic.woff2";

export const HelvethaicaFontFaces: ExcalidrawFontFaceDescriptor[] = [
  {
    uri: HelvethaicaRegular,
    descriptors: {
      weight: "400",
    },
  },
  {
    uri: HelvethaicaMedium,
    descriptors: {
      weight: "500",
    },
  },
  {
    uri: HelvethaicaBold,
    descriptors: {
      weight: "700",
    },
  },
  {
    uri: HelvethaicaItalic,
    descriptors: {
      weight: "400",
      style: "italic",
    },
  },
];
