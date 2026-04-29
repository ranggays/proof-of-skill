import { Connection, PublicKey } from "@solana/web3.js";
import { AnchorProvider, Program, Wallet } from "@coral-xyz/anchor";
import { IDL, type Backend } from "./idl";
import { PROGRAM_ID, getConfigPDA, getMentorPDA, getUserProfilePDA, getLearningRecordPDA } from "./constants";

export interface GlobalConfigAccount {
    admin: PublicKey,
}

export interface MentorAccount {
    mentorWallet: PublicKey,
    skill: string,
}

export interface UserProfileAccount {
    user: PublicKey,
    username: string,
    bio: string,
    createdAt: bigint,
}

export interface LearningRecordAccount {
    user: PublicKey,
    skill: string,
    level: number,
    lastSubmissionId: string,
    proofHash: string,
    verifier: PublicKey,
    updatedAt: bigint,
}

export interface LeaderboardEntry {
    wallet: string,
    username: string,
    totalLevel: number,
    skillCount: number,
}

export async function getProgram(
    connection: Connection,
    wallet?: Wallet,
) {
    const provider = wallet ? new AnchorProvider(connection, wallet, {
        commitment: 'confirmed',
    }) : new AnchorProvider(connection,
        {
            publicKey: PublicKey.default,
            signTransaction: async (tx: any) => tx,
            signAllTransactions: async (txs: any) => txs,
        } as unknown as Wallet, {
            commitment: 'confirmed',
        }
    )

    return new Program(IDL as unknown as Backend, provider);
};

export async function fetchGlobalConfig(
    connection: Connection,
): Promise<GlobalConfigAccount | null> {
    const program = getProgram(connection);
    const [confgPDA] = getConfigPDA();
    
    try {
        const account = await ((await program).account as any)
            .globalConfig
            .fetch(confgPDA)

        return {
            admin: account.admin,
        }
    } catch (error) {
        return null;
    }
};

export async function fetchUserProfile(
    connection: Connection,
    userWallet: PublicKey,
): Promise<UserProfileAccount | null> {
    const program = getProgram(connection);
    const [profilePDA] = getUserProfilePDA(userWallet);

    try {
        const account = await ((await program).account as any)
            .userProfile
            .fetch(profilePDA)
        
        return {
            user: account.user,
            username: account.username,
            bio: account.bio,
            createdAt: BigInt(account.createdAt.toString()),
        }
    } catch (error) {
        return null;
    }
};

export async function fetchMentor(
    connection: Connection,
    mentorWallet: PublicKey,
): Promise<MentorAccount | null> {
    const program = getProgram(connection);
    const [mentorPDA] = getMentorPDA(mentorWallet);

    try {
        const account = await ((await program).account as any)
            .mentor
            .fetch(mentorPDA)

        return {
            mentorWallet: account.mentorWallet,
            skill: account.skill,
        }
    } catch (error) {
        return null;
    }
};

export async function fetchAllMentors(
    connection: Connection,
): Promise<Array<{ pubkey: PublicKey, account: MentorAccount }>> {
    const program = getProgram(connection);
    const mentors = await ((await program).account as any)
        .mentor
        .all()
    
    return mentors.map((m: any) => ({
        pubkey: m.publicKey,
        account: {
            mentorWallet: m.account.mentorWallet,
            skill: m.account.skill,
        },
    }))
};

export async function fetchLearningRecord(
    connection: Connection,
    userWallet: PublicKey,
    skillName: string,
): Promise<LearningRecordAccount | null> {
    const program = getProgram(connection);
    const [recordPDA] = getLearningRecordPDA(userWallet, skillName);

    try {
        const account = await ((await program).account as any)
            .learningRecord
            .fetch(recordPDA)

        return {
            user: account.user,
            skill: account.skill,
            level: account.level,
            lastSubmissionId: account.lastSubmissionId,
            proofHash: account.proofHash,
            verifier: account.verifier,
            updatedAt: BigInt(account.updatedAt.toString()),
        }
    } catch (error) {
        return null;
    }
};

export async function fetchRecentLearningRecords(
  connection: Connection,
  limit = 6
): Promise<Array<{ pubkey: PublicKey; account: LearningRecordAccount }>> {
  const program = getProgram(connection)

  const records = await ((await program).account as any).learningRecord.all()

  const mapped = records.map((r: any) => ({
    pubkey: r.publicKey,
    account: {
      user: r.account.user,
      skill: r.account.skill,
      level: r.account.level,
      lastSubmissionId: r.account.lastSubmissionId,
      proofHash: r.account.proofHash,
      verifier: r.account.verifier,
      updatedAt: BigInt(r.account.updatedAt.toString()),
    } as LearningRecordAccount,
  }))

  return mapped
    .sort((a: any, b: any) => Number(b.account.updatedAt - a.account.updatedAt))
    .slice(0, limit)
}

export async function fetchPlatformStats(connection: Connection): Promise<{
  totalVerifiedSkills: number
  totalMentors: number
  totalProofHashes: number
}> {
  const program = getProgram(connection)

  const [records, mentors] = await Promise.all([
    ((await program).account as any).learningRecord.all(),
    ((await program).account as any).mentor.all(),
  ])

  return {
    totalVerifiedSkills: records.length,
    totalMentors: mentors.length,
    totalProofHashes: records.length,
  }
}

export async function fetchAllLearningRecords(
    connection: Connection,
    userWallet: PublicKey,
): Promise<Array<{ pubkey: PublicKey, account: LearningRecordAccount }>> {
    const program = getProgram(connection);

    const records = await ((await program).account as any)
        .learningRecord
        .all([
            {
                memcmp: {
                    offset: 8,
                    bytes: userWallet.toBase58(),
                },
            },
        ])
    
    return records.map((r: any) => ({
        pubkey: r.publicKey,
        account: {
            user: r.account.user,
            skill: r.account.skill,
            level: r.account.level,
            lastSubmissionId: r.account.lastSubmissionId,
            proofHash: r.account.proofHash,
            verifier: r.account.verifier,
            updatedAt: BigInt(r.account.updatedAt.toString()),
        },
    }))
};

export async function fetchLeaderboard(
    connection: Connection,
    limit = 10,
): Promise<LeaderboardEntry[]>{
    const program = getProgram(connection);

    const [allRecords, allProfiles] = await Promise.all([
        ((await program).account as any).learningRecord.all(),
        ((await program).account as any).userProfile.all(),
    ]);

    const profileMap = new Map<string, string>();
    allProfiles.forEach((p: any) => {
        profileMap.set(p.account.user.toBase58(), p.account.username);
    });

    const walletStats = new Map<string, { totalLevel: number; skillCount: number}>();
    allRecords.forEach((r: any) => {
        const wallet = r.account.user.toBase58();
        const existing = walletStats.get(wallet) ?? { totalLevel: 0, skillCount: 0 };
        walletStats.set(wallet, {
            totalLevel: existing.totalLevel + r.account.level,
            skillCount: existing.skillCount + 1,
        });
    })

    return Array.from(walletStats.entries())
        .map(([wallet, stats]) => ({
            wallet,
            username: profileMap.get(wallet) ?? `${wallet.slice(0, 6)}...${wallet.slice(-4)}`,
            totalLevel: stats.totalLevel,
            skillCount: stats.skillCount,
        }))
        .sort((a, b) => b.totalLevel - a.totalLevel)
        .slice(0, limit)
};