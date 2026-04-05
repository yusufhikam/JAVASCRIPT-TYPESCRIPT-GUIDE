import looping from "./looping";
import arrayMethods from "./arrayMethods";
import stringMethods from "./stringMethods";
import objectMethods from "./objectMethods";
import numberMethods from "./numberMethods";
import destructuring from "./destructuring";
import spreadRest from "./spreadRest";
import realCases from "./realCases";
import type { SectionData } from "@/types";

export const ALL_SECTIONS: SectionData[] = [
  looping,
  arrayMethods,
  stringMethods,
  objectMethods,
  numberMethods,
  destructuring,
  spreadRest,
  realCases,
];

export const SECTION_MAP = Object.fromEntries(
  ALL_SECTIONS.map((s) => [s.id, s])
) as Record<string, SectionData>;

export {
  looping,
  arrayMethods,
  stringMethods,
  objectMethods,
  numberMethods,
  destructuring,
  spreadRest,
  realCases,
};
