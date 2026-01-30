import { Request, Response, NextFunction } from "express";
import {
  createAccount,
  updateAccount,
  findAccountById,
  findAllAccounts,
  deleteAccount,
  getAccountStats,
} from "../repositories/accountRepository";

// Create a new account
export const handleCreateAccount = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const account = await createAccount(req.body);
    res.status(201).json({
      success: true,
      data: account,
    });
  } catch (error) {
    next(error);
  }
};

// Update an existing account
export const handleUpdateAccount = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const id = req.params.id as string;
    const account = await updateAccount(id, req.body);

    if (!account) {
      res.status(404).json({
        success: false,
        error: "Account not found",
      });
      return;
    }

    res.status(200).json({
      success: true,
      data: account,
    });
  } catch (error) {
    next(error);
  }
};

// Get account by ID
export const handleGetAccount = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const id = req.params.id as string;
    const account = await findAccountById(id);

    if (!account) {
      res.status(404).json({
        success: false,
        error: "Account not found",
      });
      return;
    }

    res.status(200).json({
      success: true,
      data: account,
    });
  } catch (error) {
    next(error);
  }
};

// Get all accounts
export const handleGetAllAccounts = async (
  _req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const accounts = await findAllAccounts();
    res.status(200).json({
      success: true,
      data: accounts,
    });
  } catch (error) {
    next(error);
  }
};

// Delete account
export const handleDeleteAccount = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const id = req.params.id as string;
    const deleted = await deleteAccount(id);

    if (!deleted) {
      res.status(404).json({
        success: false,
        error: "Account not found",
      });
      return;
    }

    res.status(200).json({
      success: true,
      message: "Account deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};

// Get account stats
export const handleGetStats = async (
  _req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const stats = await getAccountStats();
    res.status(200).json(stats);
  } catch (error) {
    next(error);
  }
};
