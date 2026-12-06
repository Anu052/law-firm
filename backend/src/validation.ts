import { z } from 'zod';

export const PREFERRED_CONTACT_METHODS = ['Phone Call', 'WhatsApp', 'Email'] as const;

export const ALLOWED_STATES = ['Punjab', 'Haryana', 'Chandigarh', 'Other'] as const;

export const SERVICE_CATEGORIES = [
  'Civil & Property Law',
  'Criminal Law',
  'Family & Matrimonial Law',
  'Corporate & Business Law',
  'Consumer Law',
  'Legal Documentation',
  'Banking & Financial Matters',
  'Employment & Labour Law',
  'Motor Accident & Insurance',
  'General Legal Consultation',
] as const;

export const contactInquirySchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, 'Please enter your full name (at least 2 characters).')
    .max(120, 'Full name cannot exceed 120 characters.'),
  mobileNumber: z
    .string()
    .trim()
    .refine(
      (val) => {
        const digitsOnly = val.replace(/\D/g, '');
        return /^[+\d\s()-]{7,20}$/.test(val) && digitsOnly.length >= 10 && digitsOnly.length <= 15;
      },
      { message: 'Please enter a valid 10-digit mobile number (with optional country code).' }
    ),
  email: z
    .string()
    .trim()
    .email('Please provide a valid email address.')
    .max(160, 'Email address cannot exceed 160 characters.'),
  state: z
    .string()
    .trim()
    .min(2, 'Please select your state or union territory.')
    .max(60, 'State value is too long.'),
  city: z
    .string()
    .trim()
    .min(2, 'Please enter or select your city.')
    .max(80, 'City name cannot exceed 80 characters.'),
  serviceCategory: z
    .string()
    .trim()
    .min(2, 'Please select a legal service category.')
    .max(100, 'Service category is too long.'),
  issueDescription: z
    .string()
    .trim()
    .min(15, 'Please provide a brief description of your legal matter (at least 15 characters).')
    .max(3000, 'Description cannot exceed 3000 characters.'),
  preferredContactMethod: z.enum(PREFERRED_CONTACT_METHODS, {
    errorMap: () => ({ message: 'Please select a preferred contact method.' }),
  }),
  privacyConsent: z.literal(true, {
    errorMap: () => ({
      message: 'You must acknowledge the Privacy Policy and Disclaimer to submit an inquiry.',
    }),
  }),
  website: z.string().optional().default(''),
});

export type ContactInquiryPayload = z.infer<typeof contactInquirySchema>;
