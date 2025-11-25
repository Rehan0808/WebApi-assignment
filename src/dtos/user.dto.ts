import { z } from "zod";

export const CreateUserSchema = z.object({
    id: z.string().min(1),
    username: z.string().min(1),
    email: z.string().email(),
    name: z.string().min(1),
    age: z.number().min(0).optional(),
});

export type CreateUserDTO = z.infer<typeof CreateUserSchema>;
