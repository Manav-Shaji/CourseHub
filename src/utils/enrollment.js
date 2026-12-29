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

// A checkout can contain courses from more than one instructor.
// An admin sees all courses; an instructor sees only the courses they own.
function canViewCourse(course, catalog, user) {
  if (user.role === "admin") return true;

  const catalogCourse = catalog.find((item) => item.id === course.id);
  let owner = course.sellerEmail;
  if (owner === undefined) owner = catalogCourse?.sellerEmail;
  return owner === user.email;
}

export function getReceivedEnrollments(recordsByUser, courses, user) {
  if (!user || !["admin", "seller"].includes(user.role)) return [];

  const visibleRecords = [];
  for (const records of Object.values(recordsByUser)) {
    for (const record of records) {
      const visibleCourses = record.courses.filter((course) => canViewCourse(course, courses, user));
      if (visibleCourses.length === 0) continue;

      const totalAmount = visibleCourses.reduce(
        (total, course) => total + Number(course.price || 0),
        0,
      );
      visibleRecords.push({
        ...record,
        courses: visibleCourses,
        totalCourses: visibleCourses.length,
        totalAmount,
      });
    }
  }

  return visibleRecords.sort((a, b) => new Date(b.date) - new Date(a.date));
}
