export const MAX_IMAGE_SIZE_BYTES = 1024 * 1024;
export const acceptedImageTypes = ['image/png', 'image/jpeg'];
const acceptedImageExtensions = ['.png', '.jpg', '.jpeg'];

export function isAcceptedImage(file: File) {
  const fileName = file.name.toLowerCase();
  const hasAcceptedExtension = acceptedImageExtensions.some((extension) =>
    fileName.endsWith(extension)
  );
  const hasAcceptedType = !file.type || acceptedImageTypes.includes(file.type);

  return (
    hasAcceptedExtension && hasAcceptedType && file.size <= MAX_IMAGE_SIZE_BYTES
  );
}

export function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.addEventListener('load', () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result);
      } else {
        reject(new Error('Image could not be converted.'));
      }
    });
    reader.addEventListener('error', () => {
      reject(new Error('Image could not be converted.'));
    });
    reader.readAsDataURL(file);
  });
}
