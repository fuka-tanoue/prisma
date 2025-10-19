import { injectable } from "inversify";
import { ProfilePayload } from "../types/profile";
import { prisma } from "../prisma";
import { fromPromise,ResultAsync } from "neverthrow";
import { ErrorType } from "../types";
import {Profile} from "@prisma/client"
import { StatusCode } from "hono/utils/http-status";

//IProfileRepositoryはcreateメソッドを持つインターフェースです。
export interface IProfileRepository {
    create(payload: ProfilePayload): ResultAsync<Profile,ErrorType.ResponseError>
    }


@injectable()
//ProfileRepositoryクラスはIProfileRepository形式のcreateメソッドを実装しています。
export class ProfileRepository implements IProfileRepository {
   public create(payload: ProfilePayload) {
    const promise= prisma.$transaction(async () => {
        const user = await prisma.user.findFirst({
      where: {
            email: payload.email,
          },
        })
        if (user) {
          throw new Error("user already exists")
        }
        const newUser = await prisma.user.create({
          data: {
            email: payload.email,
          },
        })
        const newProfile= prisma.profile.create({
          data: {
            name: payload.name,
            phone_number: payload.phone_number,
            address: payload.address,
            userId: newUser.id,
          },
        })
        return newProfile
      })

      const result=fromPromise(promise,()=>{
        const status=500 as StatusCode
        return {status,message:'プロフィールの作成に失敗しました'}
      })
      return result
   }
}