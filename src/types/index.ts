import { Request } from 'express';
import { UserRole } from 'src/enums';

export interface JwtPayload {
  sub: string;
  email: string;
  role: UserRole;
  iat?: number;
  exp?: number;
}

export type RequestWithUser = Request & { user: JwtPayload };
