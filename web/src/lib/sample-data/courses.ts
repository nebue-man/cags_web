import type { Course } from "../domain/types";

/** The course catalogue shown on the public site and in CAGS Hub. */
export const courses: Course[] = [
  {
    slug: "trading-gemmology",
    name: "Trading Gemmology",
    summary:
      "Identify, grade and value precious stones, and learn how they are bought and sold worldwide. Theory first, then hands-on lab practicals.",
    length: "6 days",
    hours: "9.00 AM – 4.00 PM",
    mode: "online & physical",
    nextIntake: "[date]",
    hasPracticalTopics: true,
    popular: true,
  },
  {
    slug: "geuda-heat-treatment",
    name: "Geuda Heat Treatment",
    summary: "An immersive, hands-on programme in traditional Geuda heat treatment methods.",
    length: "6 days",
    hours: "9.00 AM – 4.00 PM",
    mode: "physical",
    nextIntake: "[date]",
    hasPracticalTopics: false,
  },
  {
    slug: "cad-jewellery-designing",
    name: "CAD Jewellery Designing",
    summary: "Design jewellery with CAD tools, from 2D sketches to 3D models ready for manufacturing.",
    length: "12 days",
    hours: "9.00 AM – 4.00 PM",
    mode: "physical",
    nextIntake: "[date]",
    hasPracticalTopics: false,
  },
  {
    slug: "master-gem-cutting",
    name: "Master Gem Cutting",
    summary: "The art and precision of gem cutting and polishing, from basics to expert techniques.",
    length: "6 days",
    hours: "9.00 AM – 4.00 PM",
    mode: "physical",
    nextIntake: "[date]",
    hasPracticalTopics: false,
  },
  {
    slug: "lapidary-for-professionals",
    name: "Lapidary for Professionals",
    summary: "[Short course description]",
    length: "[Days]",
    hours: "",
    mode: "physical",
    nextIntake: "[date]",
    hasPracticalTopics: false,
  },
  {
    slug: "advanced-trading-gemmology",
    name: "Advanced Trading Gemmology",
    summary: "[Short course description]",
    length: "[Days]",
    hours: "",
    mode: "[mode]",
    nextIntake: "[date]",
    hasPracticalTopics: false,
  },
];

export function findCourse(slug: string) {
  return courses.find((c) => c.slug === slug);
}
