import { z } from "zod";

export const createOrderSchema = z.object({
  productId: z.string().min(1).max(80),
  playerId: z.string().trim().min(1).max(60),
  serverId: z.string().trim().max(40).optional(),
});

export const paymentSchema = z.object({
  orderId: z.string().uuid(),
  utr: z.string().trim().min(8).max(30).regex(/^[A-Za-z0-9]+$/),
});
