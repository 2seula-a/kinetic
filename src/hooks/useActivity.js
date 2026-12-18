import { useCallback, useEffect, useState } from "react";

const STORAGE_KEY = "kinetic-activity-v1";
const emptyActivity = { challenges: {}, completedChallenges: [], completionHistory: [], communityIds: [], savedMovementIds: [], savedJournalIds: [] };

function normalize(value) {
  const object = value && typeof value === "object" ? value : {};
  const uniqueStrings = (list) => [...new Set(Array.isArray(list) ? list.filter((item) => typeof item === "string") : [])];
  const challenges = {};
  const completedChallenges = uniqueStrings(object.completedChallenges);
  if (object.challenges && typeof object.challenges === "object") {
    Object.entries(object.challenges).forEach(([id, entry]) => {
      if (entry && typeof entry === "object") challenges[id] = {
        attemptId: typeof entry.attemptId === "string" ? entry.attemptId : `legacy:${id}`,
        startedAt: typeof entry.startedAt === "string" ? entry.startedAt : new Date().toISOString(),
        completedMissionIds: uniqueStrings(entry.completedMissionIds),
      };
    });
  }
  // Legacy accounts recorded one completion per challenge, with no completion timestamp.
  const history = Array.isArray(object.completionHistory) ? object.completionHistory
    : completedChallenges.map((challengeId) => ({
      challengeId, attemptId: challenges[challengeId]?.attemptId ?? `legacy:${challengeId}`, completedAt: null,
    }));
  const uniqueAttempts = new Map();
  for (const record of history) {
    if (typeof record?.challengeId === "string" && typeof record.attemptId === "string") {
      uniqueAttempts.set(record.attemptId, record);
    }
  }
  return { challenges, completedChallenges, completionHistory: [...uniqueAttempts.values()], communityIds: uniqueStrings(object.communityIds), savedMovementIds: uniqueStrings(object.savedMovementIds), savedJournalIds: uniqueStrings(object.savedJournalIds) };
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
  function startAttempt(id, restart = false) {
    const entry = { attemptId: crypto.randomUUID(), startedAt: new Date().toISOString(), completedMissionIds: [] };
    update((previous) => {
      const complete = previous.completedChallenges.includes(id);
      if (restart ? !complete : Boolean(previous.challenges[id]) || complete) return previous;
      return {
        ...previous,
        completedChallenges: restart ? previous.completedChallenges.filter((challengeId) => challengeId !== id) : previous.completedChallenges,
        challenges: { ...previous.challenges, [id]: entry },
      };
    });
  }
  const toggleMission = (challengeId, missionId, missionCount, attemptId) => {
    const completedAt = new Date().toISOString();
    update((previous) => {
      const entry = previous.challenges[challengeId];
      if (!entry || entry.attemptId !== attemptId || previous.completedChallenges.includes(challengeId)) return previous;
      const completedMissionIds = entry.completedMissionIds.includes(missionId)
        ? entry.completedMissionIds.filter((id) => id !== missionId) : [...entry.completedMissionIds, missionId];
      const complete = completedMissionIds.length === missionCount;
      return {
        ...previous,
        completedChallenges: complete ? [...previous.completedChallenges, challengeId] : previous.completedChallenges,
        completionHistory: complete && !previous.completionHistory.some((record) => record.attemptId === attemptId)
          ? [...previous.completionHistory, { challengeId, attemptId, completedAt }]
          : previous.completionHistory,
        challenges: { ...previous.challenges, [challengeId]: { ...entry, completedMissionIds } },
      };
    });
  };
  const cancelChallenge = (id) => update((previous) => {
    if (previous.completedChallenges.includes(id)) return previous;
    const challenges = { ...previous.challenges };
    delete challenges[id];
    return { ...previous, challenges };
  });
  const toggleInList = (key, id) => update((previous) => ({ ...previous, [key]: previous[key].includes(id) ? previous[key].filter((item) => item !== id) : [...previous[key], id] }));
  return { activity, storageError, startChallenge: (id) => startAttempt(id), restartChallenge: (id) => startAttempt(id, true), cancelChallenge, toggleMission, toggleCommunity: (id) => toggleInList("communityIds", id), toggleMovement: (id) => toggleInList("savedMovementIds", id), toggleJournal: (id) => toggleInList("savedJournalIds", id) };
}
