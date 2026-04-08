import { boolean, decimal, int, mysqlEnum, mysqlTable, text, timestamp, varchar, json } from "drizzle-orm/mysql-core";

/**
 * Core user table backing auth flow.
 * Extend this file with additional tables as your product grows.
 * Columns use camelCase to match both database fields and generated types.
 */
export const users = mysqlTable("users", {
  /**
   * Surrogate primary key. Auto-incremented numeric value managed by the database.
   * Use this for relations between tables.
   */
  id: int("id").autoincrement().primaryKey(),
  /** Manus OAuth identifier (openId) returned from the OAuth callback. Unique per user. */
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

/**
 * Technician profile table - extends users table with repair-specific info
 */
export const technicians = mysqlTable("technicians", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  // ID Verification
  idDocumentType: varchar("idDocumentType", { length: 50 }), // passport, license, national_id
  idDocumentNumber: varchar("idDocumentNumber", { length: 100 }),
  idDocumentUrl: text("idDocumentUrl"), // S3 URL
  idVerificationStatus: mysqlEnum("idVerificationStatus", ["pending", "verified", "rejected"]).default("pending"),
  // Face Verification
  facePhotoUrl: text("facePhotoUrl"), // S3 URL of selfie
  faceVerificationStatus: mysqlEnum("faceVerificationStatus", ["pending", "verified", "rejected"]).default("pending"),
  // Profile
  skills: json("skills"), // JSON array of skill categories
  bio: text("bio"),
  serviceRadius: int("serviceRadius"), // in km
  // Rating
  averageRating: decimal("averageRating", { precision: 3, scale: 2 }).default("0.00"),
  totalRatings: int("totalRatings").default(0),
  totalCompletedJobs: int("totalCompletedJobs").default(0),
  // Status
  isActive: boolean("isActive").default(true),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Technician = typeof technicians.$inferSelect;
export type InsertTechnician = typeof technicians.$inferInsert;

/**
 * Repair request table - posted by users
 */
export const repairRequests = mysqlTable("repairRequests", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  // Request details
  category: varchar("category", { length: 100 }).notNull(), // appliance, electronics, furniture, etc.
  title: varchar("title", { length: 255 }).notNull(),
  description: text("description").notNull(),
  // Location
  latitude: decimal("latitude", { precision: 10, scale: 8 }),
  longitude: decimal("longitude", { precision: 11, scale: 8 }),
  address: text("address"),
  // Scheduling
  preferredDate: timestamp("preferredDate"),
  preferredTimeStart: varchar("preferredTimeStart", { length: 10 }), // HH:MM
  preferredTimeEnd: varchar("preferredTimeEnd", { length: 10 }), // HH:MM
  // Budget
  budgetMin: decimal("budgetMin", { precision: 10, scale: 2 }),
  budgetMax: decimal("budgetMax", { precision: 10, scale: 2 }),
  // Photos
  photoUrls: json("photoUrls"), // JSON array of S3 URLs
  // Status
  status: mysqlEnum("status", ["open", "assigned", "in_progress", "completed", "cancelled"]).default("open"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type RepairRequest = typeof repairRequests.$inferSelect;
export type InsertRepairRequest = typeof repairRequests.$inferInsert;

/**
 * Job table - represents accepted repair requests
 */
export const jobs = mysqlTable("jobs", {
  id: int("id").autoincrement().primaryKey(),
  repairRequestId: int("repairRequestId").notNull(),
  technicianId: int("technicianId").notNull(),
  userId: int("userId").notNull(),
  // Status tracking
  status: mysqlEnum("status", ["accepted", "in_progress", "completed", "cancelled"]).default("accepted"),
  // Scheduling
  estimatedStartTime: timestamp("estimatedStartTime"),
  estimatedEndTime: timestamp("estimatedEndTime"),
  actualStartTime: timestamp("actualStartTime"),
  actualEndTime: timestamp("actualEndTime"),
  // Cost
  quotedPrice: decimal("quotedPrice", { precision: 10, scale: 2 }),
  finalPrice: decimal("finalPrice", { precision: 10, scale: 2 }),
  // Notes
  technicianNotes: text("technicianNotes"),
  userNotes: text("userNotes"),
  // Work progress photos
  progressPhotoUrls: json("progressPhotoUrls"), // JSON array of S3 URLs
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Job = typeof jobs.$inferSelect;
export type InsertJob = typeof jobs.$inferInsert;

/**
 * Payment table - tracks payments for completed jobs
 */
export const payments = mysqlTable("payments", {
  id: int("id").autoincrement().primaryKey(),
  jobId: int("jobId").notNull(),
  userId: int("userId").notNull(),
  technicianId: int("technicianId").notNull(),
  // Payment details
  amount: decimal("amount", { precision: 10, scale: 2 }).notNull(),
  tip: decimal("tip", { precision: 10, scale: 2 }).default("0.00"),
  totalAmount: decimal("totalAmount", { precision: 10, scale: 2 }).notNull(),
  // Payment method
  paymentMethod: mysqlEnum("paymentMethod", ["card", "wallet", "cash", "upi"]).default("card"),
  // Status
  status: mysqlEnum("status", ["pending", "completed", "failed", "refunded"]).default("pending"),
  // Transaction reference
  transactionId: varchar("transactionId", { length: 255 }),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Payment = typeof payments.$inferSelect;
export type InsertPayment = typeof payments.$inferInsert;

/**
 * Rating and review table
 */
export const ratings = mysqlTable("ratings", {
  id: int("id").autoincrement().primaryKey(),
  jobId: int("jobId").notNull(),
  userId: int("userId").notNull(),
  technicianId: int("technicianId").notNull(),
  // Rating
  rating: int("rating").notNull(), // 1-5 stars
  review: text("review"),
  // Categories
  professionalism: int("professionalism"), // 1-5
  punctuality: int("punctuality"), // 1-5
  workQuality: int("workQuality"), // 1-5
  communication: int("communication"), // 1-5
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Rating = typeof ratings.$inferSelect;
export type InsertRating = typeof ratings.$inferInsert;

/**
 * Notification table - for in-app notifications
 */
export const notifications = mysqlTable("notifications", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  type: varchar("type", { length: 50 }).notNull(), // job_accepted, job_completed, payment_received, etc.
  title: varchar("title", { length: 255 }).notNull(),
  message: text("message"),
  relatedJobId: int("relatedJobId"),
  isRead: boolean("isRead").default(false),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type Notification = typeof notifications.$inferSelect;
export type InsertNotification = typeof notifications.$inferInsert;

/**
 * Payment method table - stores user payment methods
 */
export const paymentMethods = mysqlTable("paymentMethods", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  type: mysqlEnum("type", ["card", "wallet", "upi"]).notNull(),
  // Card details (encrypted in production)
  cardLast4: varchar("cardLast4", { length: 4 }),
  cardBrand: varchar("cardBrand", { length: 50 }), // visa, mastercard, etc.
  // UPI details
  upiId: varchar("upiId", { length: 255 }),
  // Wallet details
  walletBalance: decimal("walletBalance", { precision: 10, scale: 2 }).default("0.00"),
  // Status
  isDefault: boolean("isDefault").default(false),
  isActive: boolean("isActive").default(true),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type PaymentMethod = typeof paymentMethods.$inferSelect;
export type InsertPaymentMethod = typeof paymentMethods.$inferInsert;
