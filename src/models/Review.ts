import mongoose, { Document, Schema } from 'mongoose';

export interface IReview extends Document {
  user: mongoose.Types.ObjectId;
  product: mongoose.Types.ObjectId;
  rating: number;
  title?: string;
  comment?: string;
  images?: string[];
  status: 'pending' | 'approved' | 'rejected';
  likes: number;
  dislikes: number;
  verifiedPurchase: boolean;
}

const reviewSchema = new Schema<IReview>({
  user: { 
    type: Schema.Types.ObjectId, 
    ref: 'User', 
    required: true 
  },
  product: { 
    type: Schema.Types.ObjectId, 
    ref: 'Product', 
    required: true 
  },
  rating: { 
    type: Number, 
    required: true, 
    min: 1, 
    max: 5 
  },
  title: { 
    type: String, 
    maxlength: 200 
  },
  comment: { 
    type: String, 
    maxlength: 2000 
  },
  images: [{ 
    type: String 
  }],
  status: { 
    type: String, 
    enum: ['pending', 'approved', 'rejected'], 
    default: 'pending' 
  },
  likes: { 
    type: Number, 
    default: 0 
  },
  dislikes: { 
    type: Number, 
    default: 0 
  },
  verifiedPurchase: { 
    type: Boolean, 
    default: false 
  }
}, { 
  timestamps: true 
});

// Ensure a user can only review a product once
reviewSchema.index({ user: 1, product: 1 }, { unique: true });

// Create a compound index for common queries
reviewSchema.index({ product: 1, status: 1, rating: -1 });

// Update product rating when a new review is added/updated/deleted
const updateProductRating = async function(this: any) {
  const Product = mongoose.model('Product');
  const productId = this.product;
  
  const stats = await this.model('Review').aggregate([
    { $match: { product: productId, status: 'approved' } },
    {
      $group: {
        _id: '$product',
        averageRating: { $avg: '$rating' },
        reviewCount: { $sum: 1 }
      }
    }
  ]);

  if (stats.length > 0) {
    await Product.findByIdAndUpdate(productId, {
      'ratings.average': stats[0].averageRating.toFixed(1),
      'ratings.count': stats[0].reviewCount
    });
  } else {
    await Product.findByIdAndUpdate(productId, {
      'ratings.average': 0,
      'ratings.count': 0
    });
  }
};

// Update product rating when a review is saved
reviewSchema.post('save', updateProductRating);

// Update product rating when a review is removed
reviewSchema.post('deleteOne', { document: true, query: false }, updateProductRating);
reviewSchema.post('deleteMany', { document: false, query: true }, updateProductRating);

const Review = mongoose.model<IReview>('Review', reviewSchema);
export default Review;
