// Default 5-point grading scale. Adjust here if UNILORIN's official
// department/faculty scale differs (some use a 4-point or 7-point scale).
export const GRADE_SCALE = {
  A: 5,
  B: 4,
  C: 3,
  D: 2,
  E: 1,
  F: 0,
};

export function gradeToPoint(grade) {
  const point = GRADE_SCALE[grade];
  if (point === undefined) {
    throw new Error(`Unknown grade "${grade}". Valid grades: ${Object.keys(GRADE_SCALE).join(", ")}`);
  }
  return point;
}
