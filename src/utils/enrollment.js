export function calculateEnrollmentTotals(courses) {
  const originalTotal = courses.reduce(
    (total, course) => total + Number(course.originalPrice || 0),
    0,
  );
  const subtotal = courses.reduce(
    (total, course) => total + Number(course.price || 0),
    0,
  );

  return {
    originalTotal,
    discount: Math.max(0, originalTotal - subtotal),
    subtotal,
  };
}
