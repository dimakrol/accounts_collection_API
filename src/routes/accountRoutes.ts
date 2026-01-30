import { Router } from "express";
import {
  handleCreateAccount,
  handleUpdateAccount,
  handleGetAccount,
  handleGetAllAccounts,
  handleDeleteAccount,
  handleGetStats,
} from "../controllers/accountController";
import { validateBody, validateObjectId } from "../middleware/validation";
import {
  createAccountPayloadSchema,
  updateAccountPayloadSchema,
} from "../schemas/accountSchema";

const router = Router();

// GET /accounts/stats - Get account statistics (must be before /:id route)
router.get("/stats", handleGetStats);

// GET /accounts - Get all accounts
router.get("/", handleGetAllAccounts);

// GET /accounts/:id - Get account by ID
router.get("/:id", validateObjectId("id"), handleGetAccount);

// POST /accounts - Create a new account
router.post("/", validateBody(createAccountPayloadSchema), handleCreateAccount);

// PUT /accounts/:id - Update an existing account
router.put(
  "/:id",
  validateObjectId("id"),
  validateBody(updateAccountPayloadSchema),
  handleUpdateAccount
);

// DELETE /accounts/:id - Delete an account
router.delete("/:id", validateObjectId("id"), handleDeleteAccount);

export default router;
