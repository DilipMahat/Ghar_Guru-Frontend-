/*
  Profile picture.
  - If the person uploaded a photo, it is shown (cropped to a square).
  - If not, a plain grey silhouette is shown, like a Facebook profile with no photo.

    <Avatar src={t.photo} name={t.name} className="h-16 w-16 rounded-2xl" />
*/
function Avatar({ src, name = "", className = "h-16 w-16 rounded-2xl" }) {
  if (src) {
    return <img src={src} alt={name ? `${name}'s photo` : "Profile photo"} className={`${className} shrink-0 object-cover`} draggable={false} />;
  }
  return (
    <span className={`${className} relative block shrink-0 overflow-hidden bg-slate-600`} role="img" aria-label="No profile photo">
      <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" aria-hidden="true">
        <circle cx="50" cy="37" r="18" fill="#cbd5e1" />
        <path d="M13 100c0-23 16-37 37-37s37 14 37 37z" fill="#cbd5e1" />
      </svg>
    </span>
  );
}

export default Avatar;
