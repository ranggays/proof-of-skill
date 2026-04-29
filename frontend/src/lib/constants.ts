import { PublicKey } from "@solana/web3.js";
import { LEARNING_RECORDS } from "./data";

export const PROGRAM_ID = new PublicKey('B2U2EV5SixDUPVXP37vYKV4HobHMjtA8LQsLxJCmQAJW');
export const NETWORK = "devnet" as const;
export const RPC_ENDPOINT = "https://api.devnet.solana.com";

export const SEEDS = {
    CONFIG: Buffer.from("config"),
    PROFILE: Buffer.from("profile"),
    MENTOR: Buffer.from("mentor"),
    PROOF: Buffer.from("record"),
} as const;

export function getConfigPDA(): [PublicKey, number] {
    return PublicKey.findProgramAddressSync(
        [SEEDS.CONFIG],
        PROGRAM_ID,
    )
};

export function getUserProfilePDA(userWallet: PublicKey): [PublicKey, number] {
    return PublicKey.findProgramAddressSync(
        [SEEDS.PROFILE, userWallet.toBuffer()],
        PROGRAM_ID,
    )
};

export function getMentorPDA(mentorWallet: PublicKey): [PublicKey, number] {
    return PublicKey.findProgramAddressSync(
        [SEEDS.MENTOR, mentorWallet.toBuffer()],
        PROGRAM_ID,
    )
}

export function getLearningRecordPDA(
    userWallet: PublicKey,
    skill: string,
): [PublicKey, number] {
    return PublicKey.findProgramAddressSync(
        [SEEDS.PROOF, userWallet.toBuffer(), Buffer.from(skill)],
        PROGRAM_ID,
    )
};

export const ACCOUNT_SIZES = {
    GLOBAL_CONFIG: 8 + 32,
    MENTOR: 8 + 32 + 24,
    USER_PROFILE: 8 + 32 + 24 + 54 + 8,
    LEARNING_RECORD: 8 + 32 + 24 + 1 + 36 + 68 + 32 + 8,
} as const;