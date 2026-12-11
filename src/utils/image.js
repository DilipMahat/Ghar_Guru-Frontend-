/*
  Shrinks a photo the teacher picks so it is small enough to store (about 20 KB).
  TODAY the photo is kept in this browser (localStorage) as text.
  LATER the backend will store the file (for example in cloud storage) and keep only its link.
*/
export const MAX_PHOTO_MB = 5;

export function resizePhoto(file, max = 320) {
  return new Promise((resolve, reject) => {
    if (!file || !file.type.startsWith("image/")) return reject(new Error("Please choose an image file (JPG or PNG)."));
    if (file.size > MAX_PHOTO_MB * 1024 * 1024) return reject(new Error(`The photo is too big. Please choose one under ${MAX_PHOTO_MB} MB.`));

    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      // crop the middle square, then shrink it
      const side = Math.min(img.width, img.height);
      const size = Math.min(max, side);
      const canvas = document.createElement("canvas");
      canvas.width = size;
      canvas.height = size;
      canvas.getContext("2d").drawImage(img, (img.width - side) / 2, (img.height - side) / 2, side, side, 0, 0, size, size);
      URL.revokeObjectURL(url);
      resolve(canvas.toDataURL("image/jpeg", 0.82));
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("We could not read that photo. Try another one."));
    };
    img.src = url;
  });
}
