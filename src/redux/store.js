import { configureStore } from "@reduxjs/toolkit";
import themeReducer from "./themeSlice.js";
import userReducer from "./userSlice.js";
import courses from "../data/courses.js";
import coursesReducer from "./coursesSlice.js";

const ACCOUNTS_STORAGE_KEY = "coursehub-accounts";
const SESSION_STORAGE_KEY = "coursehub-user";
const WISHLIST_STORAGE_KEY = "coursehub-wishlist";
const ENROLLED_STORAGE_KEY = "coursehub-enrolled";
const ENROLLMENT_RECORDS_STORAGE_KEY = "coursehub-enrollment-records";
const CATALOG_STORAGE_KEY = "coursehub-catalog";

export function loadFromStorage(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) || fallback;
  } catch {
    return fallback;
  }
}
const users = loadFromStorage(ACCOUNTS_STORAGE_KEY, []);
const savedEmail = localStorage.getItem(SESSION_STORAGE_KEY);
const account = users.find((user) => user.email === savedEmail);
const legacyCourseImages = [
  "https://images.unsplash.com/photo-1498050108023-c5249f4df085",
  "https://images.unsplash.com/photo-1516321318423-f06f85e504b3",
  "https://images.unsplash.com/photo-1526379095098-d400fd0bf935",
  "https://images.unsplash.com/photo-1555949963-aa79dcee981c",
];

// Only replace old starter images. Custom course images must remain unchanged.
function updateStarterImages(savedCourses) {
  return savedCourses.map((course) => {
    const starter = courses.find((item) => item.id === course.id && item.title === course.title);
    if (starter && legacyCourseImages.includes(course.image)) {
      return { ...course, image: starter.image };
    }
    return course;
  });
}

// Older versions stored lists directly; the current version groups them by user.
function convertGuestList(savedList) {
  if (Array.isArray(savedList)) {
    return { guest: savedList };
  }
  return savedList;
}

function refreshEnrolledCourses(enrolledByUser, catalog) {
  for (const userKey in enrolledByUser) {
    const updatedEnrollments = [];
    for (const savedCourse of enrolledByUser[userKey]) {
      const courseId = savedCourse?.id ?? savedCourse;
      // Keep the last matching course, like the original catalog lookup.
      let matchingCourse = null;
      for (const course of catalog) {
        if (course.id === courseId) matchingCourse = course;
      }
      updatedEnrollments.push(matchingCourse || savedCourse);
    }
    enrolledByUser[userKey] = updatedEnrollments;
  }
  return enrolledByUser;
}

const initialCourses = updateStarterImages(loadFromStorage(CATALOG_STORAGE_KEY, courses));
const wishlistByUser = convertGuestList(loadFromStorage(WISHLIST_STORAGE_KEY, []));
const savedEnrollments = convertGuestList(loadFromStorage(ENROLLED_STORAGE_KEY, []));
const enrolledByUser = refreshEnrolledCourses(savedEnrollments, initialCourses);
const enrollmentRecordsByUser = loadFromStorage(ENROLLMENT_RECORDS_STORAGE_KEY, {});
let currentUser = null;
if (account) {
  currentUser = { name: account.name, email: account.email, role: account.role || "user" };
}
const store = configureStore({
  reducer: { user: userReducer, theme: themeReducer, courses: coursesReducer },
  preloadedState: {
    user: {
      users,
      currentUser,
      wishlistByUser,
      enrolledByUser,
      enrollmentRecordsByUser,
    },
    courses: initialCourses,
  },
});
let currentTheme = store.getState().theme.mode;
document.documentElement.dataset.theme = currentTheme;
// Save only the data that changed after an action.
let previousState = null;

function saveStoreState() {
  const state = store.getState();
  const { users, currentUser } = state.user;
  if (state.user !== previousState?.user) {
    localStorage.setItem(ACCOUNTS_STORAGE_KEY, JSON.stringify(users));
    localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(state.user.wishlistByUser));
    localStorage.setItem(ENROLLED_STORAGE_KEY, JSON.stringify(state.user.enrolledByUser));
    localStorage.setItem(
      ENROLLMENT_RECORDS_STORAGE_KEY,
      JSON.stringify(state.user.enrollmentRecordsByUser),
    );
    if (currentUser) {
      localStorage.setItem(SESSION_STORAGE_KEY, currentUser.email);
    } else {
      localStorage.removeItem(SESSION_STORAGE_KEY);
    }
  }
  if (state.theme !== previousState?.theme) {
    localStorage.setItem("coursehub-theme", state.theme.mode);
  }
  if (state.courses !== previousState?.courses) {
    localStorage.setItem(CATALOG_STORAGE_KEY, JSON.stringify(state.courses));
  }
  previousState = state;

  if (state.theme.mode !== currentTheme) {
    currentTheme = state.theme.mode;
    document.documentElement.dataset.theme = currentTheme;
  }
}

store.subscribe(saveStoreState);

export default store;
