/**
 * Eureka Learning — colleges and the course study guides built for them.
 * Mirrors the class catalog on the Eureka site (shared/platform.js → COURSES).
 */

export type EurekaCourse = { code: string; title: string; school: string };

export const COURSES: EurekaCourse[] = [
  { code: "ANTH 102", title: "Biology & Evolution of the Human Species", school: "Queens College" },
  { code: "ANTH 104", title: "Language, Culture & Society", school: "Queens College" },
  { code: "ECON 101", title: "Introduction to Macroeconomics", school: "Queens College" },
  { code: "SOC 101", title: "Introduction to Sociology", school: "Queens College" },
  { code: "BIOL 40", title: "Anatomy and Physiology I", school: "Queens College" },
  { code: "BI 239", title: "Plants, Fungi & Signals", school: "Queensborough Community College" },
  { code: "CHEM 225", title: "Organic Chemistry I", school: "New York University" },
  { code: "CHEM 10301", title: "General Chemistry I", school: "The City College of New York" },
];

/** Short names for the college strip, in display order. */
export const SCHOOLS: { name: string; short: string }[] = [
  { name: "Queens College", short: "Queens College" },
  { name: "New York University", short: "NYU" },
  { name: "Queensborough Community College", short: "QCC" },
  { name: "The City College of New York", short: "City College" },
];

/** Whole library size on eureka (courses, books, exam prep). */
export const LIBRARY_SIZE = 68;
