import { Request, Response, NextFunction } from "express";
import { ZodSchema, ZodError } from "zod";

// Generic validation middleware factory
export const validateBody =
  (schema: ZodSchema) =>
  (req: Request, res: Response, next: NextFunction): void => {
    try {
      schema.parse(req.body);
      next();
    } catch (error) {
      if (error instanceof ZodError) {
        res.status(400).json({
          success: false,
          errors: error.issues.map((issue) => ({
            path: issue.path.join("."),
            message: issue.message,
          })),
        });
        return;
      }
      next(error);
    }
  };

// Validate MongoDB ObjectId parameter
export const validateObjectId = (paramName: string) =>
  (req: Request, res: Response, next: NextFunction): void => {
    const id = req.params[paramName];
    const objectIdRegex = /^[a-fA-F0-9]{24}$/;

    if (!id || typeof id !== "string" || !objectIdRegex.test(id)) {
      res.status(400).json({
        success: false,
        errors: [
          {
            path: paramName,
            message: "Invalid ObjectId format",
          },
        ],
      });
      return;
    }
    next();
  };
