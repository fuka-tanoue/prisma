import { inject, injectable } from "inversify";
import { IProfileRepository } from "../repositories/ProfileRepository";
import { TYPES } from "../types/di";

@injectable()
export class ProfileService {
   
    private readonly _profileRepository: IProfileRepository;
    constructor(@inject(TYPES.ProfileRepository) profileRepository: IProfileRepository) {
        this._profileRepository = profileRepository;
    }
    // public async createProfile(payload: Record<string, unknown>) {
    //     const result = await this._profileRepository.create(payload);
    //     return result;
    // }
}