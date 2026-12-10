/* Where each kind of user lands after login / sign-up */
export const HOME_FOR = {
  student: "/student",
  teacher: "/teacher",
  admin: "/admin",
};

export const homeFor = (role) => HOME_FOR[role] || "/";