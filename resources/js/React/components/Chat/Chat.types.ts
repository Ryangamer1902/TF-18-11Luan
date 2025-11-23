// Chat.types.ts
export type ChatMessage = {
    id: number;
    text: string;
    self: boolean;
    from: string | null;
    type: "system" | "message" | "reaction";
    reaction?: string;
};

export type ReactionType = "approved" | "rejected";

export const REACTIONS = {
    approved: "✅",
    rejected: "❌"
} as const;
