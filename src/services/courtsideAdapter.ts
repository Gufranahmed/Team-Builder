import type { Player, Position } from "../types/player";
import type { CourtsideUser } from "../types/courtside";

/**
 * Map a tag name (e.g. "Striker", "Goalkeeper") to a Team-Builder position.
 * Extend this map as your Courtside tags grow.
 */
const TAG_TO_POSITION: Record<string, Position> = {
  goalkeeper: "GK",
  keeper: "GK",
  gk: "GK",
  defender: "DEF",
  "centre-back": "DEF",
  "center-back": "DEF",
  fullback: "DEF",
  "full-back": "DEF",
  def: "DEF",
  midfielder: "MID",
  mid: "MID",
  "central-mid": "MID",
  winger: "MID",
  forward: "FWD",
  striker: "FWD",
  fwd: "FWD",
  attacker: "FWD",
};

function inferPosition(user: CourtsideUser): Position {
  for (const tag of user.tags) {
    const mapped = TAG_TO_POSITION[tag.name.toLowerCase()];
    if (mapped) return mapped;
  }
  // Check designation too
  const designation = user.user_designation?.toLowerCase() ?? "";
  const mapped = TAG_TO_POSITION[designation];
  if (mapped) return mapped;

  return "MID"; // sensible default
}

function computeAge(dob: string): number {
  const birth = new Date(dob);
  const today = new Date();
  let age = today.getFullYear() - birth.getFullYear();
  const monthDiff = today.getMonth() - birth.getMonth();
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
    age--;
  }
  return age;
}

/**
 * Derive a stable numeric ID from a UUID string so it works with
 * Team-Builder's `Player.id` (number) and route params like `/player/:id`.
 */
function uuidToNumericId(uuid: string): number {
  // Use the first 8 hex chars → 32-bit integer, always positive
  return parseInt(uuid.replace(/-/g, "").slice(0, 8), 16);
}

/**
 * Convert a Courtside API user object into a Team-Builder `Player`.
 *
 * Fields that don't exist on the Courtside model (goals, assists, rating, etc.)
 * default to zero / empty. You can pass an optional `overrides` partial to fill
 * in any stats your backend does provide.
 *
 * @example
 * ```ts
 * const player = courtsideUserToPlayer(apiUser);
 * const playerWithStats = courtsideUserToPlayer(apiUser, { goals: 12, rating: 8.5 });
 * ```
 */
export function courtsideUserToPlayer(
  user: CourtsideUser,
  overrides?: Partial<Player>,
): Player {
  const teamName =
    user.teams.length > 0 ? user.teams[0].name : "Unassigned";

  return {
    id: uuidToNumericId(user.id),
    name: user.full_name,
    team: teamName,
    position: inferPosition(user),
    price: 0,
    goals: 0,
    assists: 0,
    rating: 0,
    age: user.dob ? computeAge(user.dob) : 0,
    nationality: user.otherDetails?.contact?.current_address?.country ?? "",
    passAccuracy: 0,
    form: [],
    recentMatches: [],
    careerHistory: user.teams.map((t) => ({
      club: t.name,
      from: new Date(t.created_at).getFullYear(),
      to: t.deleted_at ? new Date(t.deleted_at).getFullYear() : null,
      appearances: 0,
      goals: 0,
      trophies: [],
    })),
    seasonStats: [],
    strengths: user.tags.map((t) => t.name),
    weaknesses: [],
    image:
      user.avatar?.path ||
      `https://ui-avatars.com/api/?name=${encodeURIComponent(user.full_name)}&background=111827&color=00e676&size=256&bold=true&font-size=0.36`,
    // Allow caller to patch in any real stats
    ...overrides,
  };
}

/**
 * Convenience: convert an array of Courtside users to Players.
 */
export function courtsideUsersToPlayers(
  users: CourtsideUser[],
  overridesMap?: Map<string, Partial<Player>>,
): Player[] {
  return users.map((u) =>
    courtsideUserToPlayer(u, overridesMap?.get(u.id)),
  );
}
