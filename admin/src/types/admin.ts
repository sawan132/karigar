// Document Verification types
export interface DocumentVerification {
  _id: string;
  userId: string;
  documents: {
    documentType: 'aadhaar' | 'voterCard' | 'drivingLicense' | 'passport' | 'pan';
    uploadedFile: string;
    extractedData: Record<string, any>;
    verificationStatus: 'pending' | 'approved' | 'rejected';
    rejectionReason?: string;
    uploadedAt: string;
    approvedAt?: string;
  }[];
  overallStatus: 'pending' | 'verified' | 'rejected';
  createdAt: string;
  updatedAt: string;
}

// Job types for management
export interface Job {
  _id: string;
  posterId: string;
  title: string;
  description: string;
  category: string;
  location: {
    type: 'Point';
    coordinates: [number, number];
  };
  budget: {
    min: number;
    max: number;
  };
  timeline: {
    startDate: string;
    endDate: string;
  };
  status: 'open' | 'assigned' | 'completed' | 'cancelled';
  images: string[];
  applications: string[];
  reviews: string[];
  createdAt: string;
  updatedAt: string;
}

// Transaction types
export interface Transaction {
  _id: string;
  customerId: string;
  workerId: string;
  jobId: string;
  amount: number;
  status: 'pending' | 'completed' | 'failed' | 'refunded';
  paymentMethod: string;
  transactionId: string;
  createdAt: string;
  updatedAt: string;
}

// Dispute types
export interface Dispute {
  _id: string;
  jobId: string;
  customerId: string;
  workerId: string;
  reason: string;
  description: string;
  status: 'open' | 'resolved' | 'closed';
  resolution?: string;
  createdAt: string;
  updatedAt: string;
}
