/**
 * Future-ready backend integration placeholders (Supabase + Cloudinary + Razorpay).
 * Configure environment variables in `.env.local` when transitioning from local data modules.
 */
export const INTEGRATION_CONFIG = {
  supabase: {
    url: import.meta.env.VITE_SUPABASE_URL || '',
    anonKey: import.meta.env.VITE_SUPABASE_ANON_KEY || '',
    isConfigured: Boolean(import.meta.env.VITE_SUPABASE_URL && import.meta.env.VITE_SUPABASE_ANON_KEY),
  },
  media: {
    cloudinaryCloudName: import.meta.env.VITE_CLOUDINARY_CLOUD_NAME || '',
    isConfigured: Boolean(import.meta.env.VITE_CLOUDINARY_CLOUD_NAME),
  },
  payments: {
    mode: 'inquiry-first' as const,
    razorpayKeyId: import.meta.env.VITE_RAZORPAY_KEY_ID || '',
    isRazorpayReady: Boolean(import.meta.env.VITE_RAZORPAY_KEY_ID),
  },
} as const;
