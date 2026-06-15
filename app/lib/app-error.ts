/**
 * Custom application error taxonomy.
 * Defines semantic errors mapping to HTTP response codes.
 */

export class AppError extends Error {
  public status: number;
  public correlationId?: string;
  public readonly isAppError = true;

  constructor(message: string, status: number = 500, correlationId?: string) {
    super(message);
    this.name = this.constructor.name;
    this.status = status;
    this.correlationId = correlationId;
    Error.captureStackTrace(this, this.constructor);
  }
}

export class ValidationError extends AppError {
  public errors?: Record<string, string[]>;
  constructor(message: string = "فشل التحقق من البيانات", errors?: Record<string, string[]>) {
    super(message, 400);
    this.errors = errors;
  }
}

export class UnauthorizedError extends AppError {
  constructor(message: string = "يجب تسجيل الدخول للوصول إلى هذا المورد") {
    super(message, 401);
  }
}

export class ForbiddenError extends AppError {
  constructor(message: string = "ليس لديك الصلاحيات الكافية للوصول إلى هذا المورد") {
    super(message, 403);
  }
}

export class NotFoundError extends AppError {
  constructor(message: string = "المورد المطلوب غير موجود") {
    super(message, 404);
  }
}

export class ConflictError extends AppError {
  constructor(message: string = "العملية تتعارض مع الحالة الحالية للمورد") {
    super(message, 409);
  }
}

export class ServiceUnavailableError extends AppError {
  constructor(message: string = "الخدمة غير متوفرة حالياً، يرجى المحاولة لاحقاً") {
    super(message, 503);
  }
}
