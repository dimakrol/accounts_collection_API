import { Collection, ObjectId, WithId, Document } from "mongodb";
import { getDatabase } from "../database/connection";
import { Account, AccountPayload } from "../schemas/accountSchema";

const COLLECTION_NAME = "accounts";

const getCollection = (): Collection<Document> => {
  return getDatabase().collection(COLLECTION_NAME);
};

// Create a new account
export const createAccount = async (
  payload: AccountPayload
): Promise<WithId<Account>> => {
  const collection = getCollection();
  const now = new Date();

  const accountData: Omit<Account, "_id"> = {
    ...payload,
    createdAt: now,
    updatedAt: now,
  };

  const result = await collection.insertOne(accountData);

  return {
    _id: result.insertedId,
    ...accountData,
  } as WithId<Account>;
};

// Update an existing account by ID
export const updateAccount = async (
  id: string,
  payload: Partial<AccountPayload>
): Promise<WithId<Account> | null> => {
  const collection = getCollection();

  const updateData = {
    ...payload,
    updatedAt: new Date(),
  };

  const result = await collection.findOneAndUpdate(
    { _id: new ObjectId(id) },
    { $set: updateData },
    { returnDocument: "after" }
  );

  return result as WithId<Account> | null;
};

// Find account by ID
export const findAccountById = async (
  id: string
): Promise<WithId<Account> | null> => {
  const collection = getCollection();
  const result = await collection.findOne({ _id: new ObjectId(id) });
  return result as WithId<Account> | null;
};

// Get all accounts
export const findAllAccounts = async (): Promise<WithId<Account>[]> => {
  const collection = getCollection();
  const results = await collection.find({}).toArray();
  return results as WithId<Account>[];
};

// Delete account by ID
export const deleteAccount = async (id: string): Promise<boolean> => {
  const collection = getCollection();
  const result = await collection.deleteOne({ _id: new ObjectId(id) });
  return result.deletedCount === 1;
};

// Get stats using MongoDB aggregation
export const getAccountStats = async (): Promise<{
  accounts: number;
  prospects: number;
  children: number;
}> => {
  const collection = getCollection();

  const pipeline = [
    {
      $group: {
        _id: "$scope",
        count: { $sum: 1 },
      },
    },
  ];

  const results = await collection.aggregate(pipeline).toArray();

  // Initialize stats with zeros
  const stats = {
    accounts: 0,
    prospects: 0,
    children: 0,
  };

  // Map aggregation results to stats object
  results.forEach((item) => {
    switch (item._id) {
      case "account":
        stats.accounts = item.count;
        break;
      case "prospect":
        stats.prospects = item.count;
        break;
      case "child":
        stats.children = item.count;
        break;
    }
  });

  return stats;
};
