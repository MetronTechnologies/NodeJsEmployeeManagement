import { Request, Response, NextFunction } from "express";
import { ApiResponse } from "../../core/utils/ApiResponse";


export function responseHandler(
    req: Request,
    res: Response,
    next: NextFunction
) {
    const originalJson = res.json.bind(res);

    res.json = (data: any) => {
        if (data?.success === true || data?.sucess === false) {
            return originalJson(data);
        }

        return originalJson(ApiResponse.success(data));

    }

    next();
}


// declare global{
//     namespace Express {
//         interface Response{
//             sendResponse: <T>(data: any, meta?: any) => void;
//         }
//     }
// }





