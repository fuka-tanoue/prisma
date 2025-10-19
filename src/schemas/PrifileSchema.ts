import {z} from 'zod'

export const ProfilePayloadSchema = z.object({
    email: z.string().email(),
    name: z.string(),
    address: z.string(),
    phone_number: z.string(),
    })