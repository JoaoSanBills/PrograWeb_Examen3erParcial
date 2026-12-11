import type { Request, Response } from "express";
import { UniqueConstraintError, ValidationError } from "sequelize";
import { Category } from "../models/index.ts";

export class CategoryController {
  public async getCategories(req: Request, res: Response) {
    try {
      const page = Number(req.query.page ?? 1);
      const limit = Number(req.query.limit ?? 10);
      const offset = (page - 1) * limit;

      const { rows: categories, count: total } = await Category.findAndCountAll({
        attributes: ["id", "name", "description"],
        order: [["id", "ASC"]],
        limit,
        offset,
      });

      const totalPages = total === 0 ? 0 : Math.ceil(total / limit);

      return res.status(200).json({
        categories,
        page,
        limit,
        total,
        totalPages,
      });
    } catch (error) {
      return res.status(500).json({ message: "internal server error" });
    }
  }

  public async createCategory(req: Request, res: Response) {
    try {
      const name = String(req.body.name).trim();
      const description = String(req.body.description).trim();

      const existing = await Category.findOne({ where: { name } });
      if (existing) {
        return res.status(409).json({ message: "category already exists" });
      }

      const category = await Category.create({ name, description });

      return res.status(201).json({
        id: category.id,
        name: category.name,
        description: category.description,
      });
    } catch (error) {
      if (error instanceof UniqueConstraintError) {
        return res.status(409).json({ message: "category already exists" });
      }
      if (error instanceof ValidationError) {
        return res.status(400).json({ message: "invalid category data" });
      }
      return res.status(500).json({ message: "internal server error" });
    }
  }
}
