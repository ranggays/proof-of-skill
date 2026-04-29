import { Connection, PublicKey, SystemProgram } from "@solana/web3.js";
import { AnchorProvider, Program, Wallet, BN } from "@coral-xyz/anchor";
import { IDL, type Backend } from "./idl";
import { PROGRAM_ID, getConfigPDA, getMentorPDA, getUserProfilePDA, getLearningRecordPDA} from "./constants";

function getSigningProgram(
    connection: Connection,
    wallet: Wallet,
) {
    const provider = new AnchorProvider(connection, wallet, {
        commitment: 'confirmed',
        preflightCommitment: 'confirmed',
    })
    return new Program(IDL as unknown as Backend, provider);
};

export async function txInitializeConfig(
    connection: Connection,
    adminWallet: Wallet,
): Promise<string> {
    const program = getSigningProgram(connection, adminWallet);
    const [configPDA] = getConfigPDA();

    const tx = await (program.methods as any)
        .initializeConfig()
        .accounts({
            config: configPDA,
            admin: adminWallet.publicKey,
            systemProgram: SystemProgram.programId,
        })
        .rpc();

    return tx;
};

export async function txAddMentor(
    connection: Connection,
    adminWallet: Wallet,
    mentor_wallet: PublicKey,
    skill: string,
): Promise<string> {
    const program = getSigningProgram(connection, adminWallet);
    const [configPDA] = getConfigPDA();
    const [mentorPDA] = getMentorPDA(mentor_wallet);

    const tx = await (program.methods as any)
        .addMentor(mentor_wallet, skill)
        .accounts({
            mentorProfile: mentorPDA,
            config: configPDA,
            admin: adminWallet.publicKey,
            systemProgram: SystemProgram.programId,
        })
        .rpc();

    return tx;
};

export async function txCreateUserProfile(
    connection: Connection,
    userWallet: Wallet,
    username: string,
    bio: string,
): Promise<string> {
    const program = getSigningProgram(connection, userWallet);
    const [userProfilePDA] = getUserProfilePDA(userWallet.publicKey);

    const tx = await (program.methods as any)
        .createUserProfile(username, bio)
        .accounts({
            userProfile: userProfilePDA,
            user: userWallet.publicKey,
            systemProgram: SystemProgram.programId,
        })
        .rpc();

    return tx;
};

export async function txVerifyLearning(
    connection: Connection,
    mentorWallet: Wallet,
    userPubKey: PublicKey,
    skillName: string,
    submissionId: string,
    proofHash: string,
): Promise<string> {
    const program = getSigningProgram(connection, mentorWallet);
    const [recordPDA] = getLearningRecordPDA(userPubKey, skillName);
    const [mentorPDA] = getMentorPDA(mentorWallet.publicKey);

    const tx = await (program.methods as any)
        .verifyLearning(skillName, submissionId, proofHash)
        .accounts({
            learningRecord: recordPDA,
            user: userPubKey,
            mentorProfile: mentorPDA,
            mentor: mentorWallet.publicKey,
            systemProgram: SystemProgram.programId,
        })
        .rpc();

    return tx;
};

export async function simulateVerifyLearning(
    connection: Connection,
    mentorWallet: Wallet,
    userPubkey: PublicKey,
    skillName: string,
    submissionId: string,
    proofHash: string,
): Promise<{ success: boolean, error?: string }> {

    try {
        const program = getSigningProgram(connection, mentorWallet);
        const [recordPDA] = getLearningRecordPDA(userPubkey, skillName);
        const [mentorPDA] = getMentorPDA(mentorWallet.publicKey);

        await (program.methods as any)
            .verifyLearning(skillName, submissionId, proofHash)
            .accounts({
                learningRecord: recordPDA,
                user: userPubkey,
                mentorProfile: mentorPDA,
                mentor: mentorWallet.publicKey,
                systemProgram: SystemProgram.programId,
            })
            .simulate()

        return { success: true};   
    } catch (error: any) {
        const msg: string = error?.message ?? String(error);
        if (msg.includes("6000") || msg.includes("MentorSkillMismatch")){
            return { success: false, error: "Mentor is not authorized to verify this skill." };
        }
        if (msg.includes("6001") || msg.includes("DuplicateSubmission")){
            return { success: false, error: "Submission ID has already been used for this skill." };
        }
        return { success: false, error: msg };
    }
}