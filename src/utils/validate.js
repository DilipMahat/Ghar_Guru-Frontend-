/* Simple checks for the sign-up form */

export const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());

/** Nepal mobile numbers: 98xxxxxxxx or 97xxxxxxxx, optionally with +977 */
export const cleanPhone = (v) => v.replace(/[\s-]/g, "").replace(/^\+?977/, "");
export const isPhone = (v) => /^9[78]\d{8}$/.test(cleanPhone(v));
