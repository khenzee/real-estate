import mongoose from "mongoose"

const propertySchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    description: {
      type: String,
      required: true,
    },

    overview: {
      type: String,
      default: "",
    },

    price: {
      type: Number,
      required: true,
      min: 0,
    },

    currency: {
      type: String,
      default: "USD",
      uppercase: true,
    },

    address: {
      street: { type: String, default: "" },
      city: { type: String, required: true },
      state: { type: String, required: true },
      zipCode: { type: String, default: "" },
      country: { type: String, required: true },
    },

    specs: {
      beds: { type: Number, default: 0, min: 0 },
      baths: { type: Number, default: 0, min: 0 },
      sqFt: { type: Number, default: 0, min: 0 },
      lotSqFt: { type: Number, default: 0, min: 0 },
      yearBuilt: { type: Number, default: null },
    },

    images: [
      {
        url: {
          type: String,
          required: true,
        },
        publicId: {
          type: String,
          required: true,
        },
        isFeatured: {
          type: Boolean,
          default: false,
        },
      },
    ],

    amenities: {
      type: [String],
      default: [],
    },

    neighbourhood: [
      {
        name: {
          type: String,
          required: true,
        },
        distance: {
          type: Number,
          required: true,
          min: 0,
        },
        unit: {
          type: String,
          enum: ["km", "miles", "m"],
          default: "km",
        },
      },
    ],

    location: {
      latitude: { type: Number, default: null },
      longitude: { type: Number, default: null },
    },

    assignedAgent: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },

    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    status: {
      type: String,
      enum: ["available", "pending", "sold"],
      default: "available",
    },

    isFeatured: {
      type: Boolean,
      default: false,
    },

    isPublished: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  },
);

const Property = mongoose.model("Property", propertySchema);
export default Property
