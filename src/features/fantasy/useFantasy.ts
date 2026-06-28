import { useState, useMemo, useCallback } from "react";
import type { Player, Position } from "../../types/player";

const MAX_BUDGET = 100;
const MAX_SQUAD = 11;

const POSITION_LIMITS: Record<Position, number> = {
  GK: 1,
  DEF: 4,
  MID: 4,
  FWD: 3,
};

export const useFantasy = () => {
  const [selected, setSelected] = useState<Player[]>([]);

  const totalSpent = useMemo(
    () => selected.reduce((acc, p) => acc + p.price, 0),
    [selected],
  );

  const remaining = MAX_BUDGET - totalSpent;

  const positionCount = useMemo(() => {
    const counts: Record<Position, number> = { GK: 0, DEF: 0, MID: 0, FWD: 0 };
    for (const p of selected) counts[p.position]++;
    return counts;
  }, [selected]);

  const canAdd = useCallback(
    (player: Player) => {
      if (selected.length >= MAX_SQUAD) return false;
      if (totalSpent + player.price > MAX_BUDGET) return false;
      if (selected.some((p) => p.id === player.id)) return false;
      if (positionCount[player.position] >= POSITION_LIMITS[player.position]) return false;
      return true;
    },
    [selected, totalSpent, positionCount],
  );

  const isSelected = useCallback(
    (id: number) => selected.some((p) => p.id === id),
    [selected],
  );

  const addPlayer = useCallback(
    (player: Player) => {
      if (!canAdd(player)) return;
      setSelected((prev) => [...prev, player]);
    },
    [canAdd],
  );

  const removePlayer = useCallback((id: number) => {
    setSelected((prev) => prev.filter((p) => p.id !== id));
  }, []);

  const clearTeam = useCallback(() => setSelected([]), []);

  const generateBestTeam = useCallback((players: Player[]) => {
    const scored = players.map((p) => ({
      ...p,
      score: p.goals * 4 + p.assists * 3 + p.rating * 2 - p.price,
    }));

    const pick = (pos: Position, count: number) =>
      scored
        .filter((p) => p.position === pos)
        .sort((a, b) => b.score - a.score)
        .slice(0, count);

    const team = [
      ...pick("GK", 1),
      ...pick("DEF", 4),
      ...pick("MID", 4),
      ...pick("FWD", 2),
    ];

    const totalCost = team.reduce((s, p) => s + p.price, 0);
    if (totalCost <= MAX_BUDGET) {
      setSelected(team);
    } else {
      const sorted = scored.sort((a, b) => b.score - a.score);
      const fallback: Player[] = [];
      const counts: Record<Position, number> = { GK: 0, DEF: 0, MID: 0, FWD: 0 };
      let spent = 0;
      for (const p of sorted) {
        if (fallback.length >= MAX_SQUAD) break;
        if (counts[p.position] >= POSITION_LIMITS[p.position]) continue;
        if (spent + p.price > MAX_BUDGET) continue;
        fallback.push(p);
        counts[p.position]++;
        spent += p.price;
      }
      setSelected(fallback);
    }
  }, []);

  return {
    selected,
    totalSpent,
    remaining,
    positionCount,
    canAdd,
    isSelected,
    addPlayer,
    removePlayer,
    clearTeam,
    generateBestTeam,
    maxBudget: MAX_BUDGET,
    maxSquad: MAX_SQUAD,
    positionLimits: POSITION_LIMITS,
  };
};
