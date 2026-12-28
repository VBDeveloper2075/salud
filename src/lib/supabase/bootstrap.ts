import { createClient } from "@/lib/supabase/client";
import {
  pullRemoteToLocalStorage,
  pushLocalStorageToRemote,
} from "@/lib/supabase/repository";

export const SALUD_CLOUD_SYNC_EVENT = "salud-cloud-sync";

/** false solo mientras se baja/sube la nube (evita pisar datos con local vacío). */
let bootstrapDone = true;

export function isCloudBootstrapDone(): boolean {
  return bootstrapDone;
}

export function setCloudBootstrapDone(done: boolean): void {
  bootstrapDone = done;
}

export function notifyCloudDataApplied(): void {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event(SALUD_CLOUD_SYNC_EVENT));
  }
}

/** Descarga nube → localStorage. Llamar al abrir la app con sesión activa. */
export async function bootstrapCloudFromRemote(userId: string): Promise<void> {
  setCloudBootstrapDone(false);
  try {
    await pullRemoteToLocalStorage(userId);
    notifyCloudDataApplied();
  } finally {
    setCloudBootstrapDone(true);
  }
}

/**
 * Si la nube está vacía pero hay datos locales, sube primero.
 * Si ya hay datos en la nube, baja al dispositivo (evita pisar con local vacío).
 */
export async function bootstrapCloudForSession(userId: string): Promise<void> {
  setCloudBootstrapDone(false);
  try {
    const supabase = createClient();
    if (!supabase) return;

    const { count, error: dayCountError } = await supabase
      .from("daily_logs")
      .select("id", { count: "exact", head: true })
      .eq("user_id", userId);

    const { data: profileRow, error: profileError } = await supabase
      .from("profiles")
      .select("activity_log, saved_food_presets")
      .eq("id", userId)
      .maybeSingle();

    if (dayCountError) {
      console.error("[Salud] bootstrapCloudForSession:", dayCountError.message);
    }
    if (profileError) {
      console.error("[Salud] bootstrapCloudForSession profile:", profileError.message);
    }

    const activityLog = profileRow?.activity_log;
    const presets = profileRow?.saved_food_presets;
    const hasRemoteDays = (count ?? 0) > 0;
    const hasRemoteActivity =
      activityLog &&
      typeof activityLog === "object" &&
      Object.keys(activityLog as object).length > 0;
    const hasRemotePresets = Array.isArray(presets) && presets.length > 0;
    const hasRemote = hasRemoteDays || hasRemoteActivity || hasRemotePresets;

    if (hasRemote) {
      await pullRemoteToLocalStorage(userId);
    } else {
      await pushLocalStorageToRemote(userId);
    }
    notifyCloudDataApplied();
  } finally {
    setCloudBootstrapDone(true);
  }
}
