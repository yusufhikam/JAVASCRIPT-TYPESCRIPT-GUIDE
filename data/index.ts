import intro from "./intro";
import looping from "./looping";
import arrayMethods from "./arrayMethods";
import stringMethods from "./stringMethods";
import objectMethods from "./objectMethods";
import numberMethods from "./numberMethods";
import destructuring from "./destructuring";
import spreadRest from "./spreadRest";
import realCases from "./realCases";
import quickDecision from "./quickDecision";
import { cleanCode, performance, seo, codeSmells } from "./react";
import { SectionData } from "@/types";

export const ALL_SECTIONS: SectionData[] = [
  intro,
  looping,
  arrayMethods,
  stringMethods,
  objectMethods,
  numberMethods,
  destructuring,
  spreadRest,
  realCases,
  quickDecision,
  cleanCode,
  performance,
  seo,
  codeSmells,
];

export const SECTION_MAP = Object.fromEntries(
  ALL_SECTIONS.map((s) => [s.id, s]),
) as Record<string, SectionData>;

export const JS_SECTIONS = ALL_SECTIONS.filter(
  (s) => s.category === "javascript" || s.category === "intro",
);
export const REACT_SECTIONS = ALL_SECTIONS.filter(
  (s) => s.category === "react-nextjs",
);
