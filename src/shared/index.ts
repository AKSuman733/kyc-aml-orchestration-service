/**
 * Shared Kernel
 *
 * This module contains shared utilities, types, and helpers used across
 * domain, application, and infrastructure layers. Following Hexagonal Architecture,
 * the shared kernel has no dependencies on any layer.
 */

export { KycTier } from "../domain/enums/KycTier";
export { KycStatus } from "../domain/enums/KycStatus";
export { DocumentType } from "../domain/enums/DocumentType";
export { VerificationStatus } from "../domain/enums/VerificationStatus";

export { AppError } from "../domain/errors/AppError";
export { ValidationError } from "../domain/errors/ValidationError";
export { UnauthorizedError } from "../domain/errors/UnauthorizedError";
export { ForbiddenError } from "../domain/errors/ForbiddenError";
export { NotFoundError } from "../domain/errors/NotFoundError";

