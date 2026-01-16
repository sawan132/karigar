// Job types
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

// Job Application types
export interface JobApplication {
  _id: string;
  jobId: string;
  workerId: string;
  proposedRate: number;
  description: string;
  status: 'pending' | 'accepted' | 'rejected' | 'completed';
  createdAt: string;
  updatedAt: string;
}

// Hire/Contract types
export interface Hire {
  _id: string;
  jobId: string;
  customerId: string;
  workerId: string;
  hireDate: string;
  completionDate?: string;
  status: 'active' | 'completed' | 'cancelled';
  amount: number;
  paymentStatus: 'pending' | 'paid' | 'failed';
  createdAt: string;
  updatedAt: string;
}
