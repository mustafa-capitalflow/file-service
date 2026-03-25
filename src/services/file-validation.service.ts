import type { IFileValidationService, ValidationConfig, FileInput, ValidationResult } from '../types/index.js';

/**
 * FileValidationService
 *
 * Validate uploaded files by checking:
 * - File is not empty
 * - Actual file type via magic bytes (not just the file extension)
 * - File size against configured limits
 * - Image dimensions against configured limits (for image files)
 *
 * The config is provided externally — this service does not hardcode any limits.
 */
export class FileValidationService implements IFileValidationService {
  constructor(private readonly config: ValidationConfig) {
    // TODO
  }

  async validate(file: FileInput): Promise<ValidationResult> {
    // TODO
    throw new Error('Not implemented');
  }
}
