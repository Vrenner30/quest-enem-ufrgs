import { users, type User, type InsertUser, tickets, type Ticket } from "@shared/schema";
import { db } from "./db";

export interface IStorage {
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
}

export class DatabaseStorage implements IStorage {
  async getUser(id: number): Promise<User | undefined> {
    return undefined;
  }
  async getUserByUsername(username: string): Promise<User | undefined> {
    return undefined;
  }
  async createUser(insertUser: InsertUser): Promise<User> {
    throw new Error("Não implementado");
  }
}

export const storage = new DatabaseStorage();