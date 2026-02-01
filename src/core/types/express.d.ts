import { AuthUser } from "../security/auth.type";

declare global{
    namespace Express {
        interface Request {
            user?: AuthUser;
        }
    }
}