import 'server-only';
import Razorpay from 'razorpay';

let client: Razorpay | null = null;

function getRazorpayClient(): Razorpay {
  if (client) return client;
  const keyId = process.env.RAZORPAY_KEY_ID;
  const keySecret = process.env.RAZORPAY_KEY_SECRET;
  if (!keyId || !keySecret) {
    throw new Error('Razorpay environment variables are missing');
  }
  client = new Razorpay({
    key_id: keyId,
    key_secret: keySecret,
  });
  return client;
}

export const razorpay = new Proxy({} as Razorpay, {
  get(_target, prop, receiver) {
    const instance = getRazorpayClient();
    const value = Reflect.get(instance, prop, receiver);
    return typeof value === 'function' ? value.bind(instance) : value;
  },
});

export default razorpay;
