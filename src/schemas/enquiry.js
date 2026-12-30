import { z } from 'zod'
export const enquirySchema = z.object({
  name: z.string().min(2, 'Please enter your name.'),
  email: z.email('Please enter a valid email address.'),
  phone: z.string().min(7, 'Please enter a valid phone number.'),
  destination: z.string().min(2, 'Please choose a destination.'),
  startDate: z.string().optional(),
  travellers: z.string().min(1, 'Please select the number of travellers.'),
  budget: z.string().optional(),
  message: z.string().optional(),
})
