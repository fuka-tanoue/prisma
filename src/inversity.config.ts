// file inversify.config.ts

import { Container } from "inversify"
import { DI } from "./types"
import type { IUserRepository } from "./repositories"
import { UserRepository } from "./repositories"
import type { IUserService } from "./services"
import { UserService } from "./services"
import { IProfileRepository,ProfileRepository } from "./repositories/ProfileRepository"

const container = new Container()

container
  .bind<IUserRepository>(DI.TYPES.UserRepository)
  .to(UserRepository)
  .inSingletonScope()
container
  .bind<IUserService>(DI.TYPES.UserService)
  .to(UserService)
  .inSingletonScope()
container
  .bind<IProfileRepository>(DI.TYPES.ProfileRepository)
  .to(ProfileRepository)


export { container }
