/**
 * Reference: Common file magic bytes (file signatures).
 *
 * Magic bytes are the first few bytes of a file that identify its true format,
 * regardless of the file extension. This is a reference — use it however you see fit.
 */

export const MAGIC_BYTES: Record<string, { bytes: number[]; offset: number }> = {
  // Images
  'image/png': { bytes: [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a], offset: 0 },
  'image/jpeg': { bytes: [0xff, 0xd8, 0xff], offset: 0 },
  'image/gif': { bytes: [0x47, 0x49, 0x46, 0x38], offset: 0 },
  'image/webp': { bytes: [0x52, 0x49, 0x46, 0x46], offset: 0 }, // 'RIFF' — WebP also needs 'WEBP' at offset 8

  // Documents
  'application/pdf': { bytes: [0x25, 0x50, 0x44, 0x46], offset: 0 }, // '%PDF'

  // Archives
  'application/zip': { bytes: [0x50, 0x4b, 0x03, 0x04], offset: 0 },
};

/**
 * Reference: PNG stores image dimensions in the IHDR chunk.
 *
 * - Width:  4 bytes at offset 16 (big-endian uint32)
 * - Height: 4 bytes at offset 20 (big-endian uint32)
 */

/**
 * Reference: JPEG dimensions require parsing SOF markers.
 *
 * - Find marker 0xFF 0xC0 (SOF0) or 0xFF 0xC2 (SOF2)
 * - Height: 2 bytes at marker offset + 5 (big-endian uint16)
 * - Width:  2 bytes at marker offset + 7 (big-endian uint16)
 */
