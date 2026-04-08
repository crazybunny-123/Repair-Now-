import { z } from "zod";
import { COOKIE_NAME } from "../shared/const.js";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, protectedProcedure, router } from "./_core/trpc";
import * as db from "./db";

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query((opts) => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  // Technician routes
  technician: router({
    getProfile: protectedProcedure.query(async ({ ctx }) => {
      return db.getTechnicianByUserId(ctx.user.id);
    }),

    createProfile: protectedProcedure
      .input(
        z.object({
          skills: z.array(z.string()).optional(),
          bio: z.string().optional(),
          serviceRadius: z.number().optional(),
        })
      )
      .mutation(async ({ ctx, input }) => {
        return db.createTechnician({
          userId: ctx.user.id,
          skills: input.skills ? JSON.stringify(input.skills) : null,
          bio: input.bio,
          serviceRadius: input.serviceRadius,
        });
      }),

    updateProfile: protectedProcedure
      .input(
        z.object({
          skills: z.array(z.string()).optional(),
          bio: z.string().optional(),
          serviceRadius: z.number().optional(),
        })
      )
      .mutation(async ({ ctx, input }) => {
        const technician = await db.getTechnicianByUserId(ctx.user.id);
        if (!technician) throw new Error("Technician profile not found");
        return db.updateTechnician(technician.id, {
          skills: input.skills ? JSON.stringify(input.skills) : undefined,
          bio: input.bio,
          serviceRadius: input.serviceRadius,
        });
      }),

    uploadIdDocument: protectedProcedure
      .input(
        z.object({
          idDocumentType: z.string(),
          idDocumentNumber: z.string(),
          idDocumentUrl: z.string(),
        })
      )
      .mutation(async ({ ctx, input }) => {
        const technician = await db.getTechnicianByUserId(ctx.user.id);
        if (!technician) throw new Error("Technician profile not found");
        return db.updateTechnician(technician.id, {
          idDocumentType: input.idDocumentType,
          idDocumentNumber: input.idDocumentNumber,
          idDocumentUrl: input.idDocumentUrl,
          idVerificationStatus: "pending",
        });
      }),

    uploadFacePhoto: protectedProcedure
      .input(z.object({ facePhotoUrl: z.string() }))
      .mutation(async ({ ctx, input }) => {
        const technician = await db.getTechnicianByUserId(ctx.user.id);
        if (!technician) throw new Error("Technician profile not found");
        return db.updateTechnician(technician.id, {
          facePhotoUrl: input.facePhotoUrl,
          faceVerificationStatus: "pending",
        });
      }),

    getJobs: protectedProcedure
      .input(z.object({ status: z.string().optional() }))
      .query(async ({ ctx, input }) => {
        const technician = await db.getTechnicianByUserId(ctx.user.id);
        if (!technician) return [];
        const jobs = await db.getTechnicianJobs(technician.id);
        if (input.status) {
          return jobs.filter((job) => job.status === input.status);
        }
        return jobs;
      }),

    getJobDetails: protectedProcedure
      .input(z.object({ jobId: z.number() }))
      .query(async ({ ctx, input }) => {
        const job = await db.getJobById(input.jobId);
        if (!job) throw new Error("Job not found");
        const technician = await db.getTechnicianByUserId(ctx.user.id);
        if (!technician || job.technicianId !== technician.id) {
          throw new Error("Unauthorized");
        }
        return job;
      }),

    updateJobStatus: protectedProcedure
      .input(
        z.object({
          jobId: z.number(),
          status: z.enum(["accepted", "in_progress", "completed", "cancelled"]),
        })
      )
      .mutation(async ({ ctx, input }) => {
        const job = await db.getJobById(input.jobId);
        if (!job) throw new Error("Job not found");
        const technician = await db.getTechnicianByUserId(ctx.user.id);
        if (!technician || job.technicianId !== technician.id) {
          throw new Error("Unauthorized");
        }
        return db.updateJob(input.jobId, { status: input.status });
      }),

    updateJobProgress: protectedProcedure
      .input(
        z.object({
          jobId: z.number(),
          notes: z.string().optional(),
          photoUrls: z.array(z.string()).optional(),
        })
      )
      .mutation(async ({ ctx, input }) => {
        const job = await db.getJobById(input.jobId);
        if (!job) throw new Error("Job not found");
        const technician = await db.getTechnicianByUserId(ctx.user.id);
        if (!technician || job.technicianId !== technician.id) {
          throw new Error("Unauthorized");
        }
        return db.updateJob(input.jobId, {
          technicianNotes: input.notes,
          progressPhotoUrls: input.photoUrls ? JSON.stringify(input.photoUrls) : undefined,
        });
      }),
  }),

  // User routes
  user: router({
    getRepairRequests: protectedProcedure
      .input(z.object({ status: z.string().optional() }))
      .query(async ({ ctx, input }) => {
        const requests = await db.getUserRepairRequests(ctx.user.id);
        if (input.status) {
          return requests.filter((req) => req.status === input.status);
        }
        return requests;
      }),

    createRepairRequest: protectedProcedure
      .input(
        z.object({
          category: z.string(),
          title: z.string(),
          description: z.string(),
          latitude: z.number().optional(),
          longitude: z.number().optional(),
          address: z.string().optional(),
          preferredDate: z.date().optional(),
          preferredTimeStart: z.string().optional(),
          preferredTimeEnd: z.string().optional(),
          budgetMin: z.number().optional(),
          budgetMax: z.number().optional(),
          photoUrls: z.array(z.string()).optional(),
        })
      )
      .mutation(async ({ ctx, input }) => {
        return db.createRepairRequest({
          userId: ctx.user.id,
          category: input.category,
          title: input.title,
          description: input.description,
          latitude: input.latitude ? input.latitude.toString() : undefined,
          longitude: input.longitude ? input.longitude.toString() : undefined,
          address: input.address,
          preferredDate: input.preferredDate,
          preferredTimeStart: input.preferredTimeStart,
          preferredTimeEnd: input.preferredTimeEnd,
          budgetMin: input.budgetMin ? input.budgetMin.toString() : undefined,
          budgetMax: input.budgetMax ? input.budgetMax.toString() : undefined,
          photoUrls: input.photoUrls ? JSON.stringify(input.photoUrls) : null,
        });
      }),

    getRepairRequestDetails: protectedProcedure
      .input(z.object({ requestId: z.number() }))
      .query(async ({ ctx, input }) => {
        const request = await db.getRepairRequestById(input.requestId);
        if (!request) throw new Error("Request not found");
        if (request.userId !== ctx.user.id) throw new Error("Unauthorized");
        return request;
      }),

    getJobs: protectedProcedure
      .input(z.object({ status: z.string().optional() }))
      .query(async ({ ctx, input }) => {
        const jobs = await db.getUserJobs(ctx.user.id);
        if (input.status) {
          return jobs.filter((job) => job.status === input.status);
        }
        return jobs;
      }),

    getJobDetails: protectedProcedure
      .input(z.object({ jobId: z.number() }))
      .query(async ({ ctx, input }) => {
        const job = await db.getJobById(input.jobId);
        if (!job) throw new Error("Job not found");
        if (job.userId !== ctx.user.id) throw new Error("Unauthorized");
        return job;
      }),

    getNotifications: protectedProcedure.query(async ({ ctx }) => {
      return db.getUserNotifications(ctx.user.id);
    }),

    markNotificationAsRead: protectedProcedure
      .input(z.object({ notificationId: z.number() }))
      .mutation(async ({ input }) => {
        return db.markNotificationAsRead(input.notificationId);
      }),
  }),

  // Payment routes
  payment: router({
    getPaymentMethods: protectedProcedure.query(async ({ ctx }) => {
      return db.getUserPaymentMethods(ctx.user.id);
    }),

    addPaymentMethod: protectedProcedure
      .input(
        z.object({
          type: z.enum(["card", "wallet", "upi"]),
          cardLast4: z.string().optional(),
          cardBrand: z.string().optional(),
          upiId: z.string().optional(),
        })
      )
      .mutation(async ({ ctx, input }) => {
        return db.createPaymentMethod({
          userId: ctx.user.id,
          type: input.type,
          cardLast4: input.cardLast4,
          cardBrand: input.cardBrand,
          upiId: input.upiId,
        });
      }),

    processPayment: protectedProcedure
      .input(
        z.object({
          jobId: z.number(),
          amount: z.number(),
          tip: z.number().optional(),
          paymentMethod: z.enum(["card", "wallet", "cash", "upi"]),
        })
      )
      .mutation(async ({ ctx, input }) => {
        const job = await db.getJobById(input.jobId);
        if (!job) throw new Error("Job not found");
        if (job.userId !== ctx.user.id) throw new Error("Unauthorized");

        const totalAmount = input.amount + (input.tip || 0);
        return db.createPayment({
          jobId: input.jobId,
          userId: ctx.user.id,
          technicianId: job.technicianId,
          amount: input.amount.toString(),
          tip: (input.tip || 0).toString(),
          totalAmount: totalAmount.toString(),
          paymentMethod: input.paymentMethod,
        });
      }),

    getPaymentByJobId: protectedProcedure
      .input(z.object({ jobId: z.number() }))
      .query(async ({ ctx, input }) => {
        const job = await db.getJobById(input.jobId);
        if (!job) throw new Error("Job not found");
        if (job.userId !== ctx.user.id) throw new Error("Unauthorized");
        return db.getPaymentByJobId(input.jobId);
      }),
  }),

  // Rating routes
  rating: router({
    submitRating: protectedProcedure
      .input(
        z.object({
          jobId: z.number(),
          rating: z.number().min(1).max(5),
          review: z.string().optional(),
          professionalism: z.number().optional(),
          punctuality: z.number().optional(),
          workQuality: z.number().optional(),
          communication: z.number().optional(),
        })
      )
      .mutation(async ({ ctx, input }) => {
        const job = await db.getJobById(input.jobId);
        if (!job) throw new Error("Job not found");
        if (job.userId !== ctx.user.id) throw new Error("Unauthorized");

        return db.createRating({
          jobId: input.jobId,
          userId: ctx.user.id,
          technicianId: job.technicianId,
          rating: input.rating,
          review: input.review,
          professionalism: input.professionalism,
          punctuality: input.punctuality,
          workQuality: input.workQuality,
          communication: input.communication,
        });
      }),

    getRatingByJobId: publicProcedure
      .input(z.object({ jobId: z.number() }))
      .query(async ({ input }) => {
        return db.getRatingByJobId(input.jobId);
      }),
  }),

  // Job matching routes
  jobs: router({
    getAvailableJobs: protectedProcedure
      .input(
        z.object({
          latitude: z.number().optional(),
          longitude: z.number().optional(),
          category: z.string().optional(),
          radius: z.number().optional(),
        })
      )
      .query(async () => {
        // This would typically query available repair requests based on location and filters
        // For now, returning empty array - implement location-based filtering in production
        return [];
      }),

    acceptJob: protectedProcedure
      .input(
        z.object({
          repairRequestId: z.number(),
          quotedPrice: z.number(),
        })
      )
      .mutation(async ({ ctx, input }) => {
        const technician = await db.getTechnicianByUserId(ctx.user.id);
        if (!technician) throw new Error("Technician profile not found");

        const request = await db.getRepairRequestById(input.repairRequestId);
        if (!request) throw new Error("Repair request not found");

        // Create a job
        const jobId = await db.createJob({
          repairRequestId: input.repairRequestId,
          technicianId: technician.id,
          userId: request.userId,
          quotedPrice: input.quotedPrice.toString(),
        });

        // Update repair request status
        await db.updateRepairRequest(input.repairRequestId, {
          status: "assigned",
        });

        // Create notification for user
        await db.createNotification({
          userId: request.userId,
          type: "job_accepted",
          title: "Technician Accepted Your Request",
          message: `A technician has accepted your ${request.category} repair request.`,
          relatedJobId: jobId as number,
        });

        return jobId;
      }),
  }),
});

export type AppRouter = typeof appRouter;


// Export extended router with real-time and advanced features
export const extendedRouter = router({
  // Real-time location and status updates
  realtime: router({
    updateTechnicianLocation: protectedProcedure
      .input(
        z.object({
          jobId: z.number(),
          latitude: z.number(),
          longitude: z.number(),
        })
      )
      .mutation(async ({ ctx, input }) => {
        const job = await db.getJobById(input.jobId);
        if (!job) throw new Error("Job not found");
        const technician = await db.getTechnicianByUserId(ctx.user.id);
        if (!technician || job.technicianId !== technician.id) {
          throw new Error("Unauthorized");
        }
        // In production, store location in a separate real-time table or cache
        // This would be used for live tracking on the user app
        return { success: true, location: { latitude: input.latitude, longitude: input.longitude } };
      }),

    subscribeToJobUpdates: publicProcedure
      .input(z.object({ jobId: z.number() }))
      .query(async ({ input }) => {
        const job = await db.getJobById(input.jobId);
        if (!job) throw new Error("Job not found");
        return job;
      }),
  }),

  // Analytics and statistics
  analytics: router({
    getTechnicianStats: protectedProcedure.query(async ({ ctx }) => {
      const technician = await db.getTechnicianByUserId(ctx.user.id);
      if (!technician) throw new Error("Technician profile not found");

      const jobs = await db.getTechnicianJobs(technician.id);
      const completedJobs = jobs.filter((j) => j.status === "completed");

      return {
        totalJobs: jobs.length,
        completedJobs: completedJobs.length,
        averageRating: technician.averageRating,
        totalRatings: technician.totalRatings,
        responseTime: "Average response time would be calculated from job acceptance times",
      };
    }),

    getUserStats: protectedProcedure.query(async ({ ctx }) => {
      const requests = await db.getUserRepairRequests(ctx.user.id);
      const jobs = await db.getUserJobs(ctx.user.id);
      const completedJobs = jobs.filter((j) => j.status === "completed");

      return {
        totalRequests: requests.length,
        activeJobs: jobs.filter((j) => j.status !== "completed" && j.status !== "cancelled").length,
        completedJobs: completedJobs.length,
        totalSpent: completedJobs.reduce((sum, job) => sum + parseFloat(job.finalPrice || "0"), 0),
      };
    }),
  }),

  // Search and discovery
  search: router({
    searchTechnicians: publicProcedure
      .input(
        z.object({
          category: z.string().optional(),
          minRating: z.number().optional(),
          maxDistance: z.number().optional(),
        })
      )
      .query(async ({ input }) => {
        // In production, implement search with filters
        // This would query technicians based on:
        // 1. Skills/categories
        // 2. Minimum rating threshold
        // 3. Geographic proximity
        return [];
      }),

    searchRepairRequests: publicProcedure
      .input(
        z.object({
          category: z.string().optional(),
          status: z.string().optional(),
        })
      )
      .query(async ({ input }) => {
        // In production, implement search for available repair requests
        return [];
      }),
  }),

  // Messaging and communication (placeholder for future implementation)
  messaging: router({
    sendMessage: protectedProcedure
      .input(
        z.object({
          jobId: z.number(),
          recipientId: z.number(),
          message: z.string(),
        })
      )
      .mutation(async ({ ctx, input }) => {
        // In production, implement message storage and real-time delivery
        // This would use WebSocket or similar for real-time updates
        return { success: true, messageId: Math.random() };
      }),

    getMessages: protectedProcedure
      .input(z.object({ jobId: z.number() }))
      .query(async ({ ctx, input }) => {
        // In production, retrieve message history for a job
        return [];
      }),
  }),
});
