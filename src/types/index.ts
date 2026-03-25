// ─── Validation Configuration ────────────────────────────────────────────────

export interface ValidationConfig {
  /** Allowed MIME types, e.g. ['image/png', 'image/jpeg', 'application/pdf'] */
  allowedMimeTypes: string[];

  /** Maximum file size in bytes */
  maxFileSizeBytes: number;

  /** Optional: Maximum image dimensions (only relevant for image files) */
  maxImageDimensions?: {
    width: number;
    height: number;
  };
}

// ─── Validation Result ───────────────────────────────────────────────────────

export interface ValidationResult {
  /** Whether the file passed all validation checks */
  valid: boolean;

  /** List of all validation errors (empty if valid) */
  errors: ValidationError[];
}

export interface ValidationError {
  /**
   * Machine-readable error code.
   * Examples: 'INVALID_MIME_TYPE', 'FILE_TOO_LARGE', 'DIMENSIONS_EXCEEDED',
   *           'EMPTY_FILE', 'CORRUPTED_HEADER'
   */
  code: string;

  /** Human-readable error message */
  message: string;

  /** Optional additional context about the error */
  metadata?: Record<string, unknown>;
}

// ─── File Metadata ───────────────────────────────────────────────────────────

export interface FileInput {
  /** The raw file content */
  buffer: Buffer;

  /** The original filename as provided by the client (untrusted!) */
  originalName: string;
}

// ─── File Validation Service Interface ───────────────────────────────────────

export interface IFileValidationService {
  validate(file: FileInput): Promise<ValidationResult>;
}
