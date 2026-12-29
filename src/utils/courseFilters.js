function matchesSearch(course, searchTerm) {
  const searchableText = [
    course.title,
    course.instructor,
    course.category,
    course.description,
    ...course.tags,
  ].join(' ').toLowerCase();

  return searchableText.includes(searchTerm);
}

export function countActiveFilters(filters) {
  let count = 0;
  if (filters.category) count += 1;
  if (filters.level) count += 1;
  if (filters.priceType !== 'all') count += 1;
  if (filters.rating !== '0') count += 1;
  if (filters.minDuration) count += 1;
  if (filters.maxDuration) count += 1;
  if (filters.language) count += 1;
  return count;
}

// Each check can be read independently; a course must pass every active filter.
export function filterCourses(courses, search, filters) {
  const searchTerm = search.trim().toLowerCase();

  return courses.filter((course) => {
    if (search !== '' && !matchesSearch(course, searchTerm)) return false;
    if (filters.category && course.category !== filters.category) return false;
    if (filters.level && course.level !== filters.level) return false;
    if (filters.priceType === 'free' && course.price !== 0) return false;
    if (filters.priceType !== 'free' && filters.priceType !== 'all' && !(course.price > 0)) return false;
    if (!(course.rating >= Number(filters.rating))) return false;
    if (filters.minDuration && !(course.durationHours >= Number(filters.minDuration))) return false;
    if (filters.maxDuration && !(course.durationHours <= Number(filters.maxDuration))) return false;
    if (filters.language && course.language !== filters.language) return false;
    return true;
  });
}

export function sortCourses(courses, sort) {
  // Sorting a copy keeps the original course list unchanged.
  const result = [...courses];
  switch (sort) {
    case 'price-low':
      return result.sort((a, b) => a.price - b.price);
    case 'price-high':
      return result.sort((a, b) => b.price - a.price);
    case 'rating-high':
      return result.sort((a, b) => b.rating - a.rating);
    case 'rating-low':
      return result.sort((a, b) => a.rating - b.rating);
    case 'popular':
      return result.sort((a, b) => b.enrolledStudents - a.enrolledStudents);
    case 'duration-short':
      return result.sort((a, b) => a.durationHours - b.durationHours);
    case 'duration-long':
      return result.sort((a, b) => b.durationHours - a.durationHours);
    case 'title-asc':
      return result.sort((a, b) => a.title.localeCompare(b.title));
    case 'title-desc':
      return result.sort((a, b) => b.title.localeCompare(a.title));
    default:
      return result;
  }
}
