const Tesseract = require('tesseract.js');
const DocumentVerification = require('../models/DocumentVerification');
const User = require('../models/User');
const Worker = require('../models/Worker');
const fs = require('fs');
const path = require('path');

// Extract text from document image using Tesseract
const extractTextFromDocument = async (filePath) => {
  try {
    console.log('Starting OCR extraction for:', filePath);
    const result = await Tesseract.recognize(filePath, 'eng', {
      logger: (m) => console.log('OCR Progress:', m.progress),
    });
    return result.data.text;
  } catch (error) {
    console.error('Tesseract error:', error);
    throw new Error('Failed to extract text from document');
  }
};

// Parse extracted text based on document type
const parseDocumentData = (extractedText, documentType) => {
  const data = {};

  // Convert text to uppercase for consistent matching
  const text = extractedText.toUpperCase();

  // Common parsing for all documents
  // Extract name - look for various name patterns
  const namePatterns = [
    /(?:NAME|नाम|नामः)\s*:?\s*([A-Z\s]+?)(?:\n|S\/O|Father|FATHER|DOB|Address)/i,
    /^([A-Z\s]{5,}?)(?:\n|S\/O|Father|FATHER|DOB|Date)/mi,
  ];
  
  for (let pattern of namePatterns) {
    const nameMatch = extractedText.match(pattern);
    if (nameMatch && nameMatch[1]) {
      const name = nameMatch[1].trim();
      if (name.length > 3 && name.length < 60) {
        data.fullName = name;
        break;
      }
    }
  }

  // Extract DOB
  const dobPatterns = [
    /(?:DOB|D\.O\.B|Date of Birth|जन्म तारीख)\s*:?\s*(\d{1,2}[-\/\.]\w{3,9}[-\/\.]?\d{2,4}|\d{1,2}[-\/]\d{1,2}[-\/]\d{2,4})/i,
  ];
  
  for (let pattern of dobPatterns) {
    const dobMatch = extractedText.match(pattern);
    if (dobMatch) {
      data.dateOfBirth = dobMatch[1].trim();
      break;
    }
  }

  // Extract gender
  const genderMatch = extractedText.match(/(?:Gender|Sex|लिंग)\s*:?\s*([MFOmfo]|MALE|FEMALE|OTHERS)/i);
  if (genderMatch) {
    data.gender = genderMatch[1].toUpperCase().charAt(0);
  }

  // Extract address
  const addressPatterns = [
    /(?:Address|पता)\s*:?\s*([^\n]+)/i,
    /(?:HNO|H\.NO)\s*:?\s*([^\n]+)/i,
  ];
  
  for (let pattern of addressPatterns) {
    const addressMatch = extractedText.match(pattern);
    if (addressMatch) {
      data.address = addressMatch[1].trim();
      break;
    }
  }

  // Document-specific parsing
  switch (documentType) {
    case 'aadhaar':
      // Aadhaar number: 4 groups of 4 digits
      const aadhaarPatterns = [
        /(\d{4}\s\d{4}\s\d{4}\s\d{4})/,
        /(\d{4})\s?(\d{4})\s?(\d{4})\s?(\d{4})/,
        /(\d{12})/,
      ];
      
      for (let pattern of aadhaarPatterns) {
        const aadhaarMatch = extractedText.match(pattern);
        if (aadhaarMatch) {
          data.aadhaarNumber = (aadhaarMatch[0] || aadhaarMatch[1]).replace(/\s/g, '');
          if (data.aadhaarNumber.length === 12) break;
        }
      }
      break;

    case 'drivingLicense':
      // License number - Pattern: "DLNUMBER HR01 20160007471"
      const licenseMatch = extractedText.match(/DLNUMBER\s+([A-Z0O]{2}[O0]\d)\s+(\d+)/i);
      if (licenseMatch) {
        // Combine both parts and fix OCR errors (O -> 0)
        let licenseNum = (licenseMatch[1] + licenseMatch[2]).replace(/O/g, '0').replace(/o/g, '0');
        data.licenseNumber = licenseNum;
      }

      // Validity/Valid Upto - Pattern: "validity (NT)20-Dec-2036"
      const validityMatch = extractedText.match(/validity\s*\(\w+\)(\d{1,2}[-]\w{3}[-]\d{4})/i);
      if (validityMatch) {
        data.validUpto = validityMatch[1];
      }

      // License class/category
      const classPatterns = [
        /(?:Class|Category|Vehicle Class)\s*:?\s*([A-Z0-9,\s]+?)(?:\n|Address|DOB|Blood)/i,
      ];
      
      for (let pattern of classPatterns) {
        const classMatch = extractedText.match(pattern);
        if (classMatch) {
          data.licenseClass = classMatch[1].trim();
          break;
        }
      }
      break;

    case 'voterCard':
      // Voter ID / EPIC number
      const voterIdPatterns = [
        /(?:EPIC|Voter ID|वोटर आईडी|ELECTOR|Elector)\s*(?:NO|NO\.|Number|Number)\s*:?\s*([A-Z0-9]+)/i,
        /([A-Z]{3}\d{7})/,
      ];
      
      for (let pattern of voterIdPatterns) {
        const voterIdMatch = extractedText.match(pattern);
        if (voterIdMatch) {
          data.voterCardNumber = voterIdMatch[1].trim();
          break;
        }
      }

      // Father's name
      const fatherNamePatterns = [
        /(?:Father's Name|Father Name|Father|पिता का नाम|S\/O)\s*:?\s*([A-Za-z\s]+?)(?:\n|DOB|Address|Mother)/i,
      ];
      
      for (let pattern of fatherNamePatterns) {
        const fatherNameMatch = extractedText.match(pattern);
        if (fatherNameMatch) {
          data.fatherName = fatherNameMatch[1].trim();
          break;
        }
      }
      break;

    case 'passport':
      // Passport number
      const passportPatterns = [
        /(?:Passport Number|Passport)\s*:?\s*([A-Z0-9]+)/i,
      ];
      
      for (let pattern of passportPatterns) {
        const passportMatch = extractedText.match(pattern);
        if (passportMatch) {
          data.passportNumber = passportMatch[1].trim();
          break;
        }
      }

      // Expiry date
      const expiryPatterns = [
        /(?:Date of Expiry|Expiry|Expires?)\s*:?\s*(\d{1,2}[-\/]\d{1,2}[-\/]\d{2,4})/i,
      ];
      
      for (let pattern of expiryPatterns) {
        const expiryMatch = extractedText.match(pattern);
        if (expiryMatch) {
          data.documentExpiry = expiryMatch[1].trim();
          break;
        }
      }
      break;

    case 'panCard':
      // PAN number format: 5 letters, 4 numbers, 1 letter
      const panPatterns = [
        /([A-Z]{5}[0-9]{4}[A-Z]{1})/,
      ];
      
      for (let pattern of panPatterns) {
        const panMatch = extractedText.match(pattern);
        if (panMatch) {
          data.panNumber = panMatch[1].trim();
          break;
        }
      }
      break;
  }

  return data;
};

// Upload and process document
exports.uploadDocument = async (req, res) => {
  try {
    const { userId } = req.params;
    const { documentType } = req.body;
    const file = req.file;

    if (!file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }

    if (!['aadhaar', 'voterCard', 'drivingLicense', 'passport', 'panCard'].includes(documentType)) {
      return res.status(400).json({ error: 'Invalid document type' });
    }

    // Verify user exists
    const user = await User.findById(userId);
    if (!user) {
      fs.unlinkSync(file.path);
      return res.status(404).json({ error: 'User not found' });
    }

    // Extract text from document
    console.log('Extracting text from document...');
    const extractedText = await extractTextFromDocument(file.path);
    console.log('Extracted text:', extractedText.substring(0, 200));

    // Parse the extracted data
    const parsedData = parseDocumentData(extractedText, documentType);

    // Find or create document verification record
    let docVerification = await DocumentVerification.findOne({ userId });
    if (!docVerification) {
      docVerification = new DocumentVerification({ userId });
    }

    // Add or update document
    const documentIndex = docVerification.documents.findIndex((d) => d.documentType === documentType);
    const documentRecord = {
      documentType,
      documentNumber: parsedData[
        documentType === 'aadhaar'
          ? 'aadhaarNumber'
          : documentType === 'drivingLicense'
          ? 'licenseNumber'
          : documentType === 'voterCard'
          ? 'voterCardNumber'
          : documentType === 'passport'
          ? 'passportNumber'
          : 'panNumber'
      ] || 'Not found',
      fileName: file.filename,
      filePath: file.path,
      extractedData: parsedData,
      verificationStatus: 'pending',
    };

    if (documentIndex !== -1) {
      // Replace existing document
      docVerification.documents[documentIndex] = documentRecord;
    } else {
      // Add new document
      docVerification.documents.push(documentRecord);
    }

    docVerification.overallVerificationStatus = 'pending';
    await docVerification.save();

    res.status(200).json({
      message: 'Document uploaded and processed successfully',
      document: {
        documentType,
        extractedData: parsedData,
        verificationStatus: 'pending',
      },
    });
  } catch (error) {
    if (req.file) {
      fs.unlinkSync(req.file.path);
    }
    console.error('Document upload error:', error);
    res.status(500).json({ error: error.message || 'Failed to process document' });
  }
};

// Get pending documents for admin
exports.getPendingDocuments = async (req, res) => {
  try {
    const pendingDocs = await DocumentVerification.find({
      overallVerificationStatus: 'pending',
    })
      .populate('userId', 'name email phone')
      .select('-documents.filePath');

    res.status(200).json({
      count: pendingDocs.length,
      documents: pendingDocs,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get document verification status for user
exports.getVerificationStatus = async (req, res) => {
  try {
    const { userId } = req.params;

    const docVerification = await DocumentVerification.findOne({ userId }).select('-documents.filePath');

    if (!docVerification) {
      return res.status(404).json({ error: 'No documents found for this user' });
    }

    res.status(200).json(docVerification);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Admin: Approve document verification
exports.approveDocument = async (req, res) => {
  try {
    const { verificationId, documentType } = req.params;
    const { verificationNotes } = req.body;
    const adminId = req.user?.id; // Assuming middleware sets authenticated admin

    const docVerification = await DocumentVerification.findById(verificationId);
    if (!docVerification) {
      return res.status(404).json({ error: 'Document verification record not found' });
    }

    const docIndex = docVerification.documents.findIndex((d) => d.documentType === documentType);
    if (docIndex === -1) {
      return res.status(404).json({ error: 'Document not found' });
    }

    // Mark document as verified
    docVerification.documents[docIndex].verificationStatus = 'verified';
    docVerification.documents[docIndex].verifiedBy = adminId;
    docVerification.documents[docIndex].verifiedAt = new Date();
    docVerification.documents[docIndex].verificationNotes = verificationNotes;

    // If all documents are verified, mark overall as verified
    const allVerified = docVerification.documents.every((d) => d.verificationStatus === 'verified');
    if (allVerified) {
      docVerification.overallVerificationStatus = 'verified';
      docVerification.isWorkerApproved = true;
      docVerification.approvedBy = adminId;
      docVerification.approvedAt = new Date();

      // Update user verification status
      await User.findByIdAndUpdate(docVerification.userId, { isVerified: true });

      // Create or update worker profile
      let worker = await Worker.findOne({ userId: docVerification.userId });
      if (!worker) {
        worker = new Worker({
          userId: docVerification.userId,
          isVerified: true,
        });
      } else {
        worker.isVerified = true;
      }
      await worker.save();
    }

    await docVerification.save();

    res.status(200).json({
      message: 'Document approved successfully',
      overallStatus: docVerification.overallVerificationStatus,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Admin: Reject document verification
exports.rejectDocument = async (req, res) => {
  try {
    const { verificationId, documentType } = req.params;
    const { rejectionReason, verificationNotes } = req.body;
    const adminId = req.user?.id;

    const docVerification = await DocumentVerification.findById(verificationId);
    if (!docVerification) {
      return res.status(404).json({ error: 'Document verification record not found' });
    }

    const docIndex = docVerification.documents.findIndex((d) => d.documentType === documentType);
    if (docIndex === -1) {
      return res.status(404).json({ error: 'Document not found' });
    }

    // Mark document as rejected
    docVerification.documents[docIndex].verificationStatus = 'rejected';
    docVerification.documents[docIndex].verificationNotes = verificationNotes;
    docVerification.documents[docIndex].verifiedBy = adminId;
    docVerification.documents[docIndex].verifiedAt = new Date();

    docVerification.overallVerificationStatus = 'rejected';
    docVerification.rejectionReason = rejectionReason;
    docVerification.isWorkerApproved = false;

    await docVerification.save();

    res.status(200).json({
      message: 'Document rejected successfully',
      rejectionReason: rejectionReason,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
