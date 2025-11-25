import { z } from 'zod';

export const UserSchema = z.object({
    id: z.string().min(1, { message: "User ID is required" }),
    username: z.string().min(1, { message: "Username is required" }),
    email: z.string().email({ message: "Valid email is required" }),
    name: z.string().min(1, { message: "Name is required" }),
    age: z.number().min(0, { message: "Age must be a positive number" }).optional(),
});

export type User = z.infer<typeof UserSchema>;
