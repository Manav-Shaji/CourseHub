import { createSlice } from "@reduxjs/toolkit";

export const DEMO_ADMIN_EMAIL = "admin@coursehub.demo";
export const USER_ROLES = ["admin", "seller", "user"];

function getUserKey(state) {
  return state.currentUser?.email || "guest";
}

const userSlice = createSlice({
  name: "user",
  initialState: {
    users: [],
    currentUser: null,
    wishlistByUser: {},
    enrolledByUser: {},
    enrollmentRecordsByUser: {},
  },
  reducers: {
    userRegister(state, action) {
      state.users.push({
        ...action.payload,
        role: action.payload.email === DEMO_ADMIN_EMAIL ? "admin" : "user",
      });
    },
    userLogin(state, action) {
      state.currentUser = action.payload;
    },
    userLogout(state) {
      state.currentUser = null;
    },
    changeUserRole(state, action) {
      const { email, role } = action.payload;
      if (!USER_ROLES.includes(role) || email === DEMO_ADMIN_EMAIL) {
        return;
      }
      const account = state.users.find((item) => item.email === email);
      if (!account) {
        return;
      }
      account.role = role;
      if (state.currentUser?.email === email) {
        state.currentUser.role = role;
      }
    },
    courseWishlistToggled(state, action) {
      const key = getUserKey(state);
      const courseId = action.payload;
      const wishlist = state.wishlistByUser[key] || [];
      const isWishlisted = wishlist.includes(courseId);

      if (isWishlisted) {
        // A second click removes the course from the wishlist.
        state.wishlistByUser[key] = wishlist.filter((id) => id !== courseId);
      } else {
        state.wishlistByUser[key] = [...wishlist, courseId];
      }
    },
    coursesEnrolled(state, action) {
      const key = getUserKey(state);
      const enrolled = state.enrolledByUser[key] || [];
      const nextEnrollments = [...enrolled];
      for (const course of action.payload) {
        const alreadyEnrolled = nextEnrollments.some((item) => item.id === course.id);
        if (!alreadyEnrolled) {
          nextEnrollments.push(course);
        }
      }
      state.enrolledByUser[key] = nextEnrollments;
    },
    enrollmentRecorded(state, action) {
      const key = getUserKey(state);
      const records = state.enrollmentRecordsByUser[key] || [];
      state.enrollmentRecordsByUser[key] = [...records, action.payload];
    },
  },
});

export const {
  userRegister,
  userLogin,
  userLogout,
  changeUserRole,
  courseWishlistToggled,
  coursesEnrolled,
  enrollmentRecorded,
} = userSlice.actions;
export default userSlice.reducer;
