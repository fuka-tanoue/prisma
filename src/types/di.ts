import { ProfileRepository } from "../repositories/ProfileRepository"
import { ProfileService } from "../services/ProfileService"

const TYPES = {
  UserRepository: Symbol.for("UserRepository"),
  UserService: Symbol.for("UserService"),
  ProfileRepository: Symbol.for("ProfileRepository"),
  ProfileService: Symbol.for("ProfileService"),
}

export { TYPES }
