'use server';

import { authActionClient } from '@/lib/safe-action';
import { createRazorpayOrder, fulfillPayment } from './service';
import { z } from 'zod';
import crypto from 'crypto';

const initiatePaymentSchema = z.object({
  registrationId: z.string().uuid(),
});

export const initiatePaymentAction = authActionClient
  .schema(initiatePaymentSchema)
  .action(async ({ parsedInput: { registrationId }, ctx: { session } }) => {
    try {
      const orderOptions = await createRazorpayOrder({ registrationId, userId: session.userId });
      return { success: true, orderOptions };
    } catch (error: any) {
      return { success: false, error: error.message };
    }
  });

const verifyPaymentSchema = z.object({
  razorpay_order_id: z.string(),
  razorpay_payment_id: z.string(),
  razorpay_signature: z.string(),
});

export const verifyPaymentAction = authActionClient
  .schema(verifyPaymentSchema)
  .action(async ({ parsedInput: { razorpay_order_id, razorpay_payment_id, razorpay_signature }, ctx: { session } }) => {
    try {
      const secret = process.env.RAZORPAY_KEY_SECRET;
      if (!secret) {
        throw new Error('Payment gateway configuration missing');
      }

      const expectedSignature = crypto
        .createHmac('sha256', secret)
        .update(`${razorpay_order_id}|${razorpay_payment_id}`)
        .digest('hex');

      const isAuthentic = crypto.timingSafeEqual(
        Buffer.from(expectedSignature),
        Buffer.from(razorpay_signature)
      );

      if (!isAuthentic) {
        throw new Error('Invalid signature');
      }

      const result = await fulfillPayment({
        razorpayOrderId: razorpay_order_id,
        razorpayPaymentId: razorpay_payment_id,
        amountPaid: 0,
        source: 'CLIENT_VERIFICATION',
      });

      return { success: true, ticketId: result.ticketId };
    } catch (error: any) {
      return { success: false, error: error.message };
    }
  });
