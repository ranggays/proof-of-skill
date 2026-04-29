import { PublicKey } from '@solana/web3.js';

export const CONTRACT_ADDRESS = "8Jmh6GCBTqfKR7TBGt3hbrT5VdZzVomrXwz48t147fz5";

export interface UserProfile {
  user: PublicKey;
  username: string;
  bio: string;
  createdAt: number;
}

export interface LearningRecord {
  skill: string;
  level: number;
  lastSubmissionId: string;
  proofHash: string;
  verifier: PublicKey;
  updatedAt: number;
}

const DUMMY_ADMIN = "3gWJ382bLZQxcn5CmctM6s4BXURhht81UoXLztqeiC2U"; 
const DUMMY_MENTOR = "3gWJ382bLZQxcn5CmctM6s4BXURhht81UoXLztqeiC2U";

export const MOCK_RECORDS: LearningRecord[] = [
  {
    skill: "Rust Programming",
    level: 3,
    lastSubmissionId: "sub_01",
    proofHash: "sha256:7b5a1234567890abcdef",
    verifier: new PublicKey(DUMMY_ADMIN),
    updatedAt: 1712812400
  },
  {
    skill: "Solana Development",
    level: 1,
    lastSubmissionId: "sub_05",
    proofHash: "sha256:12c09876543210fedcba",
    verifier: new PublicKey(DUMMY_MENTOR),
    updatedAt: 1712825600
  }
];

export const NAV_LINKS = [
  { href: '/tasks', label: 'Eksplorasi' },
  { href: '/profile', label: 'Dashboard' },
  { href: '/admin', label: 'Mentor Panel' },
];

export const MOBILE_LINKS = [
  { href: '/', label: 'Home' },
  ...NAV_LINKS,
];

export interface LearningTask {
  id: string;
  title: string;
  category: string;
  type: 'mcq' | 'code';
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  points: number;                                      
  description: string;
  content: {
    initialCode?: string;
    solutionKeywords?: string[];
    question?: string;
    options?: string[];
    correctIndex?: number;
  };
}

export const MOCK_TASKS: LearningTask[] = [
  {
    id: "js-01",
    title: "Variabel & Konsol",
    category: "JavaScript",
    type: 'code',
    difficulty: 'Beginner',
    points: 1,             
    description: "Buatlah variabel bernama 'nama' dengan isi namamu, lalu tampilkan menggunakan console.log(nama).",
    content: {
      initialCode: "// Tulis kodemu di bawah\n",
      solutionKeywords: ["console.log", "nama"],
    }
  },
  {
    id: "js-02",
    title: "Logika Dasar",
    category: "JavaScript",
    type: 'mcq',
    difficulty: 'Beginner',
    points: 1,             
    description: "Apa output dari console.log(typeof [])?",
    content: {
      question: "Apa tipe data dari sebuah Array di JavaScript?",
      options: ["string", "number", "object", "boolean"],
      correctIndex: 2
    }
  }
];

export const USER_PROFILE = {
  username: "Rangga Saputra",
  bio: "Solana Developer & Rust Enthusiast. Building the future of decentralized education.",
  wallet: "8Jmh6GCBTqfKR7TBGt3hbrT5VdZzVomrXwz48t147fz5",
  joinedAt: 1712812400
};

export const LEARNING_RECORDS = MOCK_RECORDS;

export interface Submission {
  id: string;
  user: string;
  userWallet: string;
  skill: string;
  level: number;
  answer: string;
  status: 'pending' | 'approved' | 'rejected';
}

export const ADMIN_WALLET = "8Jmh6GCBTqfKR7TBGt3hbrT5VdZzVomrXwz48t147fz5";

export const MENTORS = [
  { name: "Asisten Praktikum A", wallet: "Gj6Xk7m...Z7", skill: "JavaScript" },
  { name: "Asisten Praktikum B", wallet: "8Jmh6GC...fz5", skill: "Rust" },
];

export const SUBMISSIONS: Submission[] = [
  {
    id: "sub_01",
    user: "Rangga Saputra",
    userWallet: "8Jmh6GC...fz5",
    skill: "JavaScript",
    level: 1,
    answer: "let nama = 'Rangga';\nconsole.log(nama);",
    status: 'pending'
  }
];

export const USER_SUBMISSIONS = [
  {
    id: "sub_01",
    taskTitle: "Variabel & Konsol",
    category: "JavaScript",
    submittedAt: "12 Apr 2026",
    status: "VERIFIED", 
    levelGained: 1,
  },
  {
    id: "sub_02",
    taskTitle: "Rust Ownership Basics",
    category: "Rust",
    submittedAt: "14 Apr 2026",
    status: "PENDING",
    levelGained: 0,
  },
  {
    id: "sub_03",
    taskTitle: "Intro to Solana PDA",
    category: "Solana",
    submittedAt: "10 Apr 2026",
    status: "REJECTED",
    levelGained: 0,
  }
];

export const SKILL_CATEGORIES = ['JavaScript', 'Rust', 'Solana', 'React'];