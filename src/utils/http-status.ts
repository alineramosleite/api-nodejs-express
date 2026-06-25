import { HttpResponse } from '../models/http-response-model';

export class HttpStatus {
  static ok<T>(data: T): HttpResponse<T> {
    return {
      statusCode: 200,
      body: data,
    };
  }

  static created<T>(data: T): HttpResponse<T> {
    return {
      statusCode: 201,
      body: data,
    };
  }

  static noContent(): HttpResponse<null> {
    return {
      statusCode: 204,
      body: null,
    };
  }

  static badRequest(message = 'Bad Request'): HttpResponse {
    return {
      statusCode: 400,
      body: {
        error: message,
      },
    };
  }

  static unauthorized(message = 'Unauthorized'): HttpResponse {
    return {
      statusCode: 401,
      body: {
        error: message,
      },
    };
  }

  static forbidden(message = 'Forbidden'): HttpResponse {
    return {
      statusCode: 403,
      body: {
        error: message,
      },
    };
  }

  static notFound(message = 'Resource not found'): HttpResponse {
    return {
      statusCode: 404,
      body: {
        error: message,
      },
    };
  }

  static conflict(message = 'Conflict'): HttpResponse {
    return {
      statusCode: 409,
      body: {
        error: message,
      },
    };
  }

  static unprocessableEntity(message = 'Validation failed'): HttpResponse {
    return {
      statusCode: 422,
      body: {
        error: message,
      },
    };
  }

  static internalServerError(message = 'Internal Server Error'): HttpResponse {
    return {
      statusCode: 500,
      body: {
        error: message,
      },
    };
  }
}
