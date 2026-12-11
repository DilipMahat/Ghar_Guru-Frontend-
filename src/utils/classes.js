/*
  Classes and syllabus bands.
  The student picks a class (or it comes from sign-up). The class decides WHICH syllabus
  the test questions follow:
    junior = Class 6 to 8 (Class 1 to 5 students also get this easiest band)
    see    = SEE, Class 9 to 10
    plus2  = +2, Class 11 to 12 (Bachelor / Other students also get this band)
*/
export const CLASS_LEVELS = ["Class 1 to 5", "Class 6 to 8", "SEE (Class 9 to 10)", "+2 (Class 11 to 12)", "Bachelor", "Other"];

export const BAND_LABEL = {
  junior: "Class 6 to 8 syllabus",
  see: "SEE (Class 9 to 10) syllabus",
  plus2: "+2 (Class 11 to 12) syllabus",
};

export function bandOf(classLevel) {
  if (!classLevel) return "see";
  if (classLevel.startsWith("Class 1") || classLevel.startsWith("Class 6")) return "junior";
  if (classLevel.startsWith("SEE")) return "see";
  return "plus2";
}
