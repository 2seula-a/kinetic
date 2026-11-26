import { useCallback, useEffect, useState } from "react";

const STORAGE_KEY = "kinetic-activity-v1";
const emptyActivity = { challenges: {}, completedChallenges: [], communityIds: [], savedMovementIds: [], savedJournalIds: [] };

function normalize(value) {
  const object = value && typeof value === "object" ? value : {};
  const uniqueStrings = (list) => [...new Set(Array.isArray(list) ? list.filter((item) => typeof item === "string") : [])];
  const challenges = {};
  if (object.challenges && typeof object.challenges === "object") {
    Object.entries(object.challenges).forEach(([id, entry]) => {
      if (entry && typeof entry === "object") challenges[id] = { startedAt: typeof entry.startedAt === "string" ? entry.startedAt : new Date().toISOString(), completedMissionIds: uniqueStrings(entry.completedMissionIds) };
    });
  }
  return { challenges, completedChallenges: uniqueStrings(object.completedChallenges), communityIds: uniqueStrings(object.communityIds), savedMovementIds: uniqueStrings(object.savedMovementIds), savedJournalIds: uniqueStrings(object.savedJournalIds) };
}

function loadActivity(key) {
  if (!key) return emptyActivity;
  try { return normalize(JSON.parse(localStorage.getItem(key) || "null")); } catch { return emptyActivity; }
}

export function useActivity(memberId) {
  const key = memberId ? `${STORAGE_KEY}:${memberId}` : null;
  const [activity, setActivity] = useState(() => loadActivity(key));
  const [storageError, setStorageError] = useState(false);
  useEffect(() => {
    if (!key) return;
    try { localStorage.setItem(key, JSON.stringify(activity)); setStorageError(false); }
    catch { setStorageError(true); }
  }, [activity, key]);
  const update = useCallback((recipe) => setActivity((previous) => normalize(recipe(previous))), []);
  const startChallenge = (id) => update((previous) => previous.challenges[id] ? previous : ({ ...previous, challenges: { ...previous.challenges, [id]: { startedAt: new Date().toISOString(), completedMissionIds: [] } } }));
  const toggleMission = (challengeId, missionId, missionCount) => update((previous) => {
    const entry = previous.challenges[challengeId];
    if (!entry || previous.completedChallenges.includes(challengeId)) return previous;
    const completedMissionIds = entry.completedMissionIds.includes(missionId) ? entry.completedMissionIds.filter((id) => id !== missionId) : [...entry.completedMissionIds, missionId];
    const completedChallenges = completedMissionIds.length === missionCount ? [...new Set([...previous.completedChallenges, challengeId])] : previous.completedChallenges.filter((id) => id !== challengeId);
    return { ...previous, completedChallenges, challenges: { ...previous.challenges, [challengeId]: { ...entry, completedMissionIds } } };
  });
  const cancelChallenge = (id) => update((previous) => {
    if (previous.completedChallenges.includes(id)) return previous;
    const challenges = { ...previous.challenges };
    delete challenges[id];
    return { ...previous, challenges };
  });
  const toggleInList = (key, id) => update((previous) => ({ ...previous, [key]: previous[key].includes(id) ? previous[key].filter((item) => item !== id) : [...previous[key], id] }));
  return { activity, storageError, startChallenge, cancelChallenge, toggleMission, toggleCommunity: (id) => toggleInList("communityIds", id), toggleMovement: (id) => toggleInList("savedMovementIds", id), toggleJournal: (id) => toggleInList("savedJournalIds", id) };
}
