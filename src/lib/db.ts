import Dexie, { type EntityTable } from 'dexie';

export interface User {
    id: string;
    name: string;
    joinedAt: number;
}

export interface DNAProfile {
    id: string; // matches user id
    learningSpeed: number; // 1-100
    strongestSubject: string;
    weakestSubject: string;
    preferredLearningStyle: 'visual' | 'reading' | 'interactive';
    accuracyRate: number; // percentage
    focusTime: number; // total minutes
    xpLevel: number;
    totalXP: number;
    streakDays: number;
    lastLoginDate: string; // YYYY-MM-DD
}

export interface Lesson {
    id: string;
    subject: string;
    chapter: string;
    title: string;
    content: string; // Markdown or simple text
    status: 'locked' | 'unlocked' | 'completed';
}

export interface QuizProgress {
    id: string; // lessonId
    score: number;
    completedAt: number;
}

export const db = new Dexie('GamifiedLearningDB') as Dexie & {
    users: EntityTable<User, 'id'>;
    dnaProfiles: EntityTable<DNAProfile, 'id'>;
    lessons: EntityTable<Lesson, 'id'>;
    quizProgress: EntityTable<QuizProgress, 'id'>;
};

// Schema declaration
db.version(1).stores({
    users: 'id',
    dnaProfiles: 'id, xpLevel, streakDays',
    lessons: 'id, subject, status',
    quizProgress: 'id, score'
});
