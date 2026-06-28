import { createContext, useContext, type ReactNode } from "react";
import {
  getPlayers as mockGetPlayers,
  getPlayerById as mockGetPlayerById,
} from "../services/mockApi";
import type { Player } from "../types/player";

export interface PlayerDataSource {
  getPlayers: () => Promise<Player[]>;
  getPlayerById: (id: number) => Promise<Player | undefined>;
}

const PlayerDataContext = createContext<PlayerDataSource>({
  getPlayers: mockGetPlayers,
  getPlayerById: mockGetPlayerById,
});

/**
 * Optional provider — wrap your app (or a subtree) to supply your own player
 * data. Any TeamBuilder component that fetches players will use these instead
 * of the built-in mock API.
 *
 * @example
 * ```tsx
 * import { PlayerDataProvider, PlayersPage } from "@courtside/team-builder";
 *
 * const mySource = {
 *   getPlayers: () => fetch("/api/players").then(r => r.json()),
 *   getPlayerById: (id) => fetch(`/api/players/${id}`).then(r => r.json()),
 * };
 *
 * <PlayerDataProvider source={mySource}>
 *   <PlayersPage />
 * </PlayerDataProvider>
 * ```
 */
export function PlayerDataProvider({
  source,
  children,
}: {
  source: PlayerDataSource;
  children: ReactNode;
}) {
  return (
    <PlayerDataContext.Provider value={source}>
      {children}
    </PlayerDataContext.Provider>
  );
}

export function usePlayerData(): PlayerDataSource {
  return useContext(PlayerDataContext);
}
