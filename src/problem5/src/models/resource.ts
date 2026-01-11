import mongoose, { Schema } from "mongoose";

export interface IResource extends Document {
  name: string;
  description: string;
  category: string;
  status: "active" | "inactive" | "pending";
  price?: number;
  tags?: string[];
  createdAt: Date;
  updatedAt: Date;
}

const ResourceSchema: Schema = new Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
      minlength: [3, "Name must be at least 3 characters"],
      maxlength: [100, "Name cannot exceed 100 characters"],
    },
    description: {
      type: String,
      required: [true, "Description is required"],
      trim: true,
      maxlength: [500, "Description cannot exceed 500 characters"],
    },
    category: {
      type: String,
      required: [true, "Category is required"],
      trim: true,
    },
    status: {
      type: String,
      enum: ["active", "inactive", "pending"],
      default: "active",
    },
    price: {
      type: Number,
      min: [0, "Price cannot be negative"],
    },
    tags: {
      type: [String],
      default: [],
    },
  },
  {
    timestamps: true,
  }
);

ResourceSchema.index({ name: 1, category: 1 });
ResourceSchema.index({ status: 1 });

export const Resource = mongoose.model<IResource>("Resource", ResourceSchema);
