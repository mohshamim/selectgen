import { z } from "zod";

export const cvSchema = z.object({
  fullName: z.string().min(2, "Please enter your full name"),
  email: z.string().email("Enter a valid email"),
  phone: z.string().min(8, "Enter a valid phone number"),
  location: z.string().min(2, "Enter your location"),
  experience: z.string().min(1, "Select your experience"),
  currentTitle: z.string().min(2, "Enter your current job title"),
  additional: z.string().optional(),
  consent: z.boolean().refine((v) => v, "Please accept the privacy policy"),
});

export const hiringSchema = z.object({
  jobTitle: z.string().min(2, "Enter a job title"),
  experience: z.string().min(1, "Select experience required"),
  department: z.string().min(1, "Select a department"),
  employmentType: z.string().min(1, "Select employment type"),
  location: z.string().min(2, "Enter a location"),
  skills: z.string().min(2, "Enter key skills"),
  positions: z.string().min(1, "Enter number of positions"),
  joinDate: z.string().optional(),
  description: z.string().min(20, "Please add a short job description"),
  additional: z.string().optional(),
});

export const consultationSchema = z.object({
  fullName: z.string().min(2, "Enter your full name"),
  email: z.string().email("Enter a valid work email"),
  phone: z.string().min(8, "Enter a valid phone number"),
  company: z.string().min(2, "Enter your company name"),
  jobTitle: z.string().min(2, "Enter your job title"),
  helpWith: z.string().min(1, "Select what you need help with"),
  preferredDate: z.string().min(1, "Choose a preferred date"),
  preferredTime: z.string().min(1, "Choose a preferred time"),
  additional: z.string().optional(),
  consent: z.boolean().refine((v) => v, "Please accept the privacy policy"),
});

export const contactSchema = z.object({
  fullName: z.string().min(2, "Enter your full name"),
  email: z.string().email("Enter a valid email"),
  phone: z.string().min(8, "Enter a valid phone number"),
  company: z.string().optional(),
  subject: z.string().min(1, "Select a subject"),
  message: z.string().min(10, "Please tell us how we can help"),
});

export const newsletterSchema = z.object({
  email: z.string().email("Enter a valid email"),
});

export type CvValues = z.infer<typeof cvSchema>;
export type HiringValues = z.infer<typeof hiringSchema>;
export type ConsultationValues = z.infer<typeof consultationSchema>;
export type ContactValues = z.infer<typeof contactSchema>;
