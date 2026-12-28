import { isCloudBootstrapDone } from "@/lib/supabase/bootstrap";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import {
  fetchRemoteDay,
  getSessionUserId,
  saveRemoteActivityLog,
  saveRemoteDay,
  saveRemotePresets,
  upsertRemoteProfile,
} from "@/lib/supabase/repository";
import type { ActivityLog } from "@/types/activities";
import type { SavedFoodPreset } from "@/types/food";
import type { DailyNutritionState, UserProfile } from "@/types/nutrition";

export function cloudSyncEnabled(): boolean {
  return isSupabaseConfigured() && typeof window !== "undefined";
}

export async function syncProfileToCloud(profile: UserProfile): Promise<void> {
  if (!cloudSyncEnabled() || !isCloudBootstrapDone()) return;
  const userId = await getSessionUserId();
  if (!userId) return;
  const ok = await upsertRemoteProfile(userId, profile);
  if (!ok) console.error("[Salud] No se pudo guardar el perfil en la nube.");
}

export async function syncDayToCloud(state: DailyNutritionState): Promise<void> {
  if (!cloudSyncEnabled() || !isCloudBootstrapDone()) return;
  const userId = await getSessionUserId();
  if (!userId) return;
  const ok = await saveRemoteDay(userId, state);
  if (!ok) console.error("[Salud] No se pudo guardar el día en la nube.");
}

export async function loadDayFromCloud(
  logDate: string,
): Promise<DailyNutritionState | null> {
  if (!cloudSyncEnabled()) return null;
  const userId = await getSessionUserId();
  if (!userId) return null;
  return fetchRemoteDay(userId, logDate);
}

export async function syncActivityLogToCloud(log: ActivityLog): Promise<void> {
  if (!cloudSyncEnabled() || !isCloudBootstrapDone()) return;
  const userId = await getSessionUserId();
  if (!userId) return;
  const ok = await saveRemoteActivityLog(userId, log);
  if (!ok) console.error("[Salud] No se pudo guardar actividades en la nube.");
}

export async function syncPresetsToCloud(presets: SavedFoodPreset[]): Promise<void> {
  if (!cloudSyncEnabled() || !isCloudBootstrapDone()) return;
  const userId = await getSessionUserId();
  if (!userId) return;
  const ok = await saveRemotePresets(userId, presets);
  if (!ok) console.error("[Salud] No se pudieron guardar habituales en la nube.");
}
