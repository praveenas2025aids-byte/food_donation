import z from "zod";

export const registerschema = z.object({
    name: z.string().min(3, "Name must contain at least 3 letters"),
    email: z.string().email("Enter a valid email"),
    phone: z.string().regex(/^[6-9][0-9]{9}$/, "Enter a valid 10-digit mobile number"),
    address: z.string().min(5, "Enter a valid address"),
    password: z.string().min(8, "Password must contain at least 8 characters")
});