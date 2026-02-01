export interface IApiResponse<T = any>{
    success: boolean;
    data?: T | null;
    error?: string | null;
}


export class ApiResponse{
    static success<T>(data: T, message?:string): IApiResponse<T>{
        return {
            success: true,
            data,
            error: null
        };
    }

    static error(message: string): IApiResponse<null>{
        return {
            success: false,
            data: null,
            error: message
        };
    }

}










