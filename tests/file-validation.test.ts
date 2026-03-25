import { describe, it, expect } from 'vitest';
import { FileValidationService } from '../src/services/file-validation.service.js';
import type { ValidationConfig, FileInput } from '../src/types/index.js';

// ─── Test Helpers ────────────────────────────────────────────────────────────

/** Minimal valid PNG: 8-byte signature + IHDR chunk (13 bytes) with 1x1 dimensions */
const VALID_PNG_1x1 = Buffer.from([
  // PNG Signature
  0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a,
  // IHDR chunk length (13)
  0x00, 0x00, 0x00, 0x0d,
  // 'IHDR'
  0x49, 0x48, 0x44, 0x52,
  // Width: 1
  0x00, 0x00, 0x00, 0x01,
  // Height: 1
  0x00, 0x00, 0x00, 0x01,
  // Bit depth, color type, compression, filter, interlace
  0x08, 0x02, 0x00, 0x00, 0x00,
  // CRC (placeholder)
  0x00, 0x00, 0x00, 0x00,
]);

const DEFAULT_CONFIG: ValidationConfig = {
  allowedMimeTypes: ['image/png', 'image/jpeg', 'application/pdf'],
  maxFileSizeBytes: 5 * 1024 * 1024, // 5 MB
};

// ─── Tests ───────────────────────────────────────────────────────────────────

describe('FileValidationService', () => {
  it('should accept a valid PNG file', async () => {
    const service = new FileValidationService(DEFAULT_CONFIG);

    const file: FileInput = {
      buffer: VALID_PNG_1x1,
      originalName: 'test.png',
    };

    const result = await service.validate(file);

    expect(result.valid).toBe(true);
    expect(result.errors).toHaveLength(0);
  });

  // TODO: Add your tests here.
  //
  // Think about:
  // - What happens with an empty file (0 bytes)?
  // - A file with a .png extension but JPEG magic bytes?
  // - A file with a .exe extension but valid PNG content?
  // - A file that exceeds the size limit?
  // - A file with a MIME type not in the allowlist?
  // - Image dimension validation (if configured)
  // - Multiple validation errors at once — do you get all of them or just the first?
  // - Edge cases: file too small to even contain magic bytes?
});
