import { Request, Response } from "express";
import { IResource, Resource } from "../models/resource";
import mongoose from "mongoose";
import { parseNumber } from "../lib/utils";

export const createResource = async (req: Request, res: Response) => {
  try {
    const resource = new Resource(req.body);
    const savedResource = await resource.save();

    res.status(201).json({
      success: true,
      data: savedResource,
      message: "Resource created successfully",
    });
  } catch (error: any) {
    if (error instanceof mongoose.Error.ValidationError) {
      return res.status(400).json({
        success: false,
        error: error.message,
      });
    }

    res.status(500).json({
      success: false,
      error: "Internal server error",
    });
  }
};

export const getResources = async (req: Request, res: Response) => {
  try {
    const { category, status, minPrice, maxPrice, search, page, limit } =
      req.query;

    const filter: any = {};

    if (category) filter.category = category;
    if (status) filter.status = status;

    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice) filter.price.$gte = Number(minPrice);
      if (maxPrice) filter.price.$lte = Number(maxPrice);
    }

    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: "i" } },
        { description: { $regex: search, $options: "i" } },
      ];
    }

    const pageNum = parseNumber(page, 1);
    const limitNum = parseNumber(limit, 10);
    const skip = (pageNum - 1) * limitNum;

    const [resources, total] = await Promise.all([
      Resource.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limitNum),
      Resource.countDocuments(filter),
    ]);

    res.json({
      success: true,
      data: resources,
      pagination: {
        page: pageNum,
        limit: limitNum,
        total,
        pages: Math.ceil(total / limitNum),
      },
    });
  } catch (error: any) {
    console.error(error);
    res.status(500).json({ success: false, error: "Internal server error" });
  }
};

export const getResourceById = async (req: Request, res: Response) => {
  try {
    const resource = await Resource.findById(req.params.id);
    if (!resource) {
      return res.status(404).json({
        success: false,
        error: "Resource not found",
      });
    }
    res.json({ success: true, data: resource });
  } catch (error: any) {
    console.error(error);
    res.status(500).json({ success: false, error: "Internal server error" });
  }
};

export const updateResource = async (req: Request, res: Response) => {
  try {
    const resource = await Resource.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!resource) {
      return res.status(404).json({
        success: false,
        error: "Resource not found",
      });
    }

    res.json({
      success: true,
      data: resource,
      message: "Resource updated successfully",
    });
  } catch (error: any) {
    console.error(error);

    if (error instanceof mongoose.Error.ValidationError) {
      return res.status(400).json({
        success: false,
        error: error.message,
      });
    }

    res.status(500).json({ success: false, error: "Internal server error" });
  }
};

export const deleteResource = async (req: Request, res: Response) => {
  try {
    const resource = await Resource.findByIdAndDelete(req.params.id);

    if (!resource) {
      return res.status(404).json({
        success: false,
        error: "Resource not found",
      });
    }

    res.json({
      success: true,
      message: "Resource deleted successfully",
    });
  } catch (error: any) {
    console.error(error);
    res.status(500).json({ success: false, error: "Internal server error" });
  }
};
