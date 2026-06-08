export function createImageFile(
  name = 'avatar.png',
  type = 'image/png',
  content = 'avatar'
) {
  return new File([content], name, { type });
}
