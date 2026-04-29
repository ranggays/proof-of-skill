export { IDL } from './idl'
export type { Backend } from './idl'

export {
  PROGRAM_ID,
  NETWORK,
  RPC_ENDPOINT,
  SEEDS,
  ACCOUNT_SIZES,
  getConfigPDA,
  getUserProfilePDA,
  getMentorPDA,
  getLearningRecordPDA,
} from './constants'

export type {
  GlobalConfigAccount,
  UserProfileAccount,
  MentorAccount,
  LearningRecordAccount,
  LeaderboardEntry,
} from './accounts'

export {
  getProgram,
  fetchGlobalConfig,
  fetchUserProfile,
  fetchMentor,
  fetchAllMentors,
  fetchLearningRecord,
  fetchRecentLearningRecords,
  fetchPlatformStats,
  fetchAllLearningRecords,
  fetchLeaderboard,
} from './accounts'

export {
  txInitializeConfig,
  txAddMentor,
  txCreateUserProfile,
  txVerifyLearning,
  simulateVerifyLearning,
} from './transactions'
