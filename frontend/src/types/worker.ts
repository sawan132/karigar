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

export interface Message {
  _id: string;
  conversationId: string;
  senderId: string;
  receiverId: string;
  content: string;
  attachment?: string;
  isRead: boolean;
  createdAt: string;
}

export interface Conversation {
  _id: string;
  participants: string[];
  lastMessage?: string;
  lastMessageTime?: string;
  messages: string[];
  createdAt: string;
  updatedAt: string;
}

export interface Review {
  _id: string;
  fromUserId: string;
  toUserId: string;
  jobId: string;
  rating: number;
  comment: string;
  categories?: {
    quality: number;
    punctuality: number;
    communication: number;
  };
  createdAt: string;
}

export interface Notification {
  _id: string;
  userId: string;
  type: string;
  content: string;
  relatedEntity?: {
    entityType: string;
    entityId: string;
  };
  isRead: boolean;
  createdAt: string;
}
