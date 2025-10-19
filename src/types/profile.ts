import { z } from "zod";
import { ProfilePayloadSchema } from "../schemas/PrifileSchema";

export type ProfilePayload=z.infer<typeof ProfilePayloadSchema>