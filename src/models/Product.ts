import mongoose from 'mongoose';

export interface IProduct extends mongoose.Document {
  slug: string;
  name: string;
  description: string;
  price: number;
  salePrice?: number;
  images: string[];
  categories: string[];
  tags: string[];
  stock: number;
  ratings: number[];
  reviews: mongoose.Types.ObjectId[];
  createdAt: Date;
  updatedAt: Date;
}

const productSchema = new mongoose.Schema({
  slug: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  description: { type: String, required: true },
  price: { type: Number, required: true },
  salePrice: { type: Number },
  images: [{ type: String }],
  categories: [{ type: String }],
  tags: [{ type: String }],
  stock: { type: Number, default: 0 },
  ratings: [{ type: Number }],
  reviews: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Review' }],
}, {
  timestamps: true
});

// Add text index for search
productSchema.index({ 
  name: 'text', 
  description: 'text',
  tags: 'text',
  categories: 'text'
});

const Product = mongoose.models.Product || mongoose.model<IProduct>('Product', productSchema);

export default Product;