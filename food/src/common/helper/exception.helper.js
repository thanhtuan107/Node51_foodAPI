import { statusCodes } from "./status-code.helper";

// 400 Bad Request exception  
export class BadRequestException extends Error {
    constructor(message = "BadRequestException") {
        super(message);
        this.statusCode = statusCodes.BAD_REQUEST; // HTTP status code for Bad Request
    }
}

// 403 -> refresh token exception
export class ForbiddenException extends Error {
    constructor(message = "ForbiddenException") {
        super(message);
        this.statusCode = statusCodes.FORBIDDEN; // HTTP status code for Forbidden
    }
}

// 404 Not Found exception
export class UnauthorizedException extends Error {
    constructor(message = "UnauthorizedException") {
        super(message);
        this.statusCode = statusCodes.UNAUTHORIZED; // HTTP status code for Unauthorized
    }
}

// 500 Internal Server Error exception
export class InternalServerErrorException extends Error {
    constructor(message = "InternalServerErrorException") {
        super(message);
        this.statusCode = statusCodes.INTERNAL_SERVER_ERROR; // HTTP status code for Internal Server Error
    }
}
