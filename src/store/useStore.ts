import { create } from 'zustand';
import { db, type DNAProfile } from '../lib/db';

interface GameState {
    userId: string | null;
    dnaProfile: DNAProfile | null;
    isOnline: boolean;
    initApp: () => Promise<void>;
    setOnlineStatus: (status: boolean) => void;
    awardXP: (amount: number) => Promise<void>;
    updateStreak: () => Promise<void>;
}

export const useStore = create<GameState>((set, get) => ({
    userId: null,
    dnaProfile: null,
    isOnline: navigator.onLine,

    initApp: async () => {
        // Basic offline user creation if none exists
        let user = await db.users.toCollection().first();
        let dna = null;

        if (!user) {
            user = { id: 'default-student', name: 'Student', joinedAt: Date.now() };
            await db.users.add(user);

            dna = {
                id: user.id,
                learningSpeed: 50,
                strongestSubject: 'Math',
                weakestSubject: 'Science',
                preferredLearningStyle: 'interactive' as const,
                accuracyRate: 0,
                focusTime: 0,
                xpLevel: 1,
                totalXP: 0,
                streakDays: 0,
                lastLoginDate: new Date().toISOString().split('T')[0]
            };
            await db.dnaProfiles.add(dna);
        } else {
            dna = await db.dnaProfiles.get(user.id);
        }

        set({ userId: user.id, dnaProfile: dna || null });
        get().updateStreak();
    },

    setOnlineStatus: (status) => set({ isOnline: status }),

    awardXP: async (amount) => {
        const { userId, dnaProfile } = get();
        if (!userId || !dnaProfile) return;

        const newTotalXP = dnaProfile.totalXP + amount;
        const newLevel = Math.floor(newTotalXP / 500) + 1; // 500 XP per level

        const updatedDNA = { ...dnaProfile, totalXP: newTotalXP, xpLevel: newLevel };
        await db.dnaProfiles.update(userId, updatedDNA);
        set({ dnaProfile: updatedDNA });
    },

    updateStreak: async () => {
        const { userId, dnaProfile } = get();
        if (!userId || !dnaProfile) return;

        const today = new Date().toISOString().split('T')[0];
        if (dnaProfile.lastLoginDate !== today) {
            // Very basic streak logic (doesn't check if yesterday, just increments for simplicity now)
            const isYesterday = true; // TODO: implement proper date diff
            const newStreak = isYesterday ? dnaProfile.streakDays + 1 : 1;

            const updatedDNA = {
                ...dnaProfile,
                streakDays: newStreak,
                lastLoginDate: today
            };
            await db.dnaProfiles.update(userId, updatedDNA);
            set({ dnaProfile: updatedDNA });
        }
    }
}));

// Listen for online/offline events
window.addEventListener('online', () => useStore.getState().setOnlineStatus(true));
window.addEventListener('offline', () => useStore.getState().setOnlineStatus(false));
