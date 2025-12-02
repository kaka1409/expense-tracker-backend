// import { Request, Response, NextFunction } from "express";

// export const validate = (schema: any) => (req: Request, res: Response, next: NextFunction) => {
//     const { error } = schema.validate(req.body);
//     if (error) return res.status(400).json({
//         status: 400,
//         message: error.message,
//         data: { error } 
//     });
//     next();
// };
