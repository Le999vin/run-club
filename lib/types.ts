// ─── RUNS ─────────────────────────────────────────────────────────────────────

export type RunDay = "Tuesday" | "Thursday" | "Saturday" | "Sunday" | string;
export type RunType = "tempo" | "easy" | "long" | "intervals" | "social";

export interface RunEvent {
  id: string;
  title: string;
  type: RunType;
  day: RunDay;
  time: string; // "06:30"
  meetingPoint: string;
  distanceKm: number;
  estimatedDurationMin: number;
  paceRange: string; // "5:00–6:30/km"
  difficulty: "beginner" | "intermediate" | "advanced" | "all";
  description: string;
  isRecurring: boolean;
  stravaActivityUrl?: string;
}

export interface SpecialEvent extends RunEvent {
  date: string;
  isSpecial: true;
}

// ─── MEMBERS ──────────────────────────────────────────────────────────────────

export type MemberRole = "founder" | "pacer" | "member" | "volunteer";

export interface Member {
  id: string;
  name: string;
  role: MemberRole;
  joinedYear: number;
  avatarUrl: string;
  stravaUrl?: string;
  instagramHandle?: string;
  bio?: string;
  stats?: { totalKm: number; runsCompleted: number };
  featured: boolean;
}

export interface CommunityStats {
  totalMembers: number;
  totalKmLogged: number;
  weeklyRuns: number;
  activeSince: string;
  stravaClubUrl?: string;
}

// ─── SHOP ─────────────────────────────────────────────────────────────────────

export type ProductCategory = "apparel" | "accessories" | "gear" | "limited";

export interface ShopItem {
  id: string;
  slug: string;
  name: string;
  category: ProductCategory;
  priceChf: number;
  description: string;
  images: string[];
  sizes?: string[];
  colors?: { name: string; hex: string }[];
  inStock: boolean;
  isLimited: boolean;
  isFeatured: boolean;
}

// ─── STRAVA ───────────────────────────────────────────────────────────────────

export interface StravaClubActivity {
  id: string;
  athleteName: string;
  athleteAvatarUrl?: string;
  activityName: string;
  distanceKm: number;
  pacePerKm: string; // "5:23/km"
  startDate: string;
  kudosCount: number;
  activityUrl: string;
}

// ─── JOIN FORM ────────────────────────────────────────────────────────────────

export interface JoinFormData {
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  stravaUrl?: string;
  pacePreference: "easy" | "moderate" | "fast" | "varies";
  preferredDays: string[];
  experienceLevel: "beginner" | "1-2y" | "3-5y" | "5y+";
  message?: string;
  consentMarketing: boolean;
}
