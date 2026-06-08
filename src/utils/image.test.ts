import { describe, expect, it } from 'vitest';
import { createImageFile } from '../test-utils/files';
import { isAcceptedImage } from './image';

describe('isAcceptedImage', () => {
  it('accepts png and jpeg files under the size limit', () => {
    expect(isAcceptedImage(createImageFile())).toBe(true);
    expect(isAcceptedImage(createImageFile('avatar.gif', 'image/gif'))).toBe(
      false
    );
  });
});
