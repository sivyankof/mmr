import { describe, expect, it } from 'vitest';
import { isSupportedDocument } from './documents';

describe('isSupportedDocument', () => {
  it('принимает форматы, в которых приходят реальные документы', () => {
    expect(isSupportedDocument('ratecon-88210.pdf')).toBe(true);
    expect(isSupportedDocument('photo.jpg')).toBe(true);
    expect(isSupportedDocument('fax-scan.tiff')).toBe(true);
  });

  it('не зависит от регистра расширения', () => {
    expect(isSupportedDocument('INVOICE-4417.PDF')).toBe(true);
    expect(isSupportedDocument('BOL.JPEG')).toBe(true);
  });

  it('отсеивает всё остальное', () => {
    expect(isSupportedDocument('заметки.md')).toBe(false);
    expect(isSupportedDocument('сверка.xlsx')).toBe(false);
    expect(isSupportedDocument('README')).toBe(false);
  });
});
