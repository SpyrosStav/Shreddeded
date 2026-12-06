import { Role } from "../enums/roles.js";
import { ForbiddenError } from "../errors/ForbiddenError.js";
import { NotFoundError } from "../errors/NotFoundError.js";
import type { SessionUser } from "../modules/auth/auth.types.js";

type Owned = { userId: string | null };
type ReadOptions = { allowShared?: boolean };

export const isAdmin = (user: SessionUser) => user.role === Role.ADMIN;

export const canRead = (resource: Owned, user: SessionUser, { allowShared = false }: ReadOptions = {}) =>
    isAdmin(user) || resource.userId === user.id || (allowShared && resource.userId === null);

export const canWrite = (resource: Owned, user: SessionUser) =>
    isAdmin(user) || resource.userId === user.id;

export const assertCanRead = <T extends Owned>(resource: T, user: SessionUser, options?: ReadOptions): T => {
    if (!canRead(resource, user, options)) throw new NotFoundError();
    return resource;
};

export const assertCanWrite = <T extends Owned>(resource: T, user: SessionUser): T => {
    if (!canWrite(resource, user)) throw new ForbiddenError();
    return resource;
};