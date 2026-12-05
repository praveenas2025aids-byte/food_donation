
import z from "zod";

export const loginschema = z.object({
    email: z.string().email("Enter a valid email"),
    password: z.string().min(8, "Password must contain 8 characters")
});
