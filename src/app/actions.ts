'use server';

import { z } from 'zod';
import { getPersonalizedRecommendations } from '@/ai/flows/personalized-tech-recommendations';
import type { TechRecommendationsInput } from '@/ai/flows/types';

// AI Recommender
const recommendationSchema = z.object({
  projects: z.string().min(10, { message: "Please describe your projects in more detail (at least 10 characters)." }),
  skills: z.string().min(3, { message: "Please list at least one skill (at least 3 characters)." }),
});

export async function generateRecommendationsAction(data: TechRecommendationsInput) {
  try {
    const result = await getPersonalizedRecommendations(data);
    return { success: true, data: result };
  } catch (error) {
    console.error("Error generating recommendations:", error);
    return { success: false, error: 'Failed to generate recommendations.' };
  }
}

// Contact Form
export const contactSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters." }),
  email: z.string().email({ message: "Please enter a valid email address." }),
  message: z.string().min(10, { message: "Message must be at least 10 characters." }),
});

export async function submitContactFormAction(data: z.infer<typeof contactSchema>) {
  // Simulate sending an email or saving to DB
  console.log('Contact form data received:', data);
  // In a real app, you would have try/catch block here
  // and return success: false on failure.
  return { success: true, message: 'Thank you for your message! I will get back to you soon.' };
}
