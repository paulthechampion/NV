import camelcaseKeys from "camelcase-keys";
import { Tables } from "../types/database.types";

function mapUser(user: Tables<"users">): User {
  const data = camelcaseKeys(user, { deep: true });
  return {
    ...data,
    tags: data.tags ?? [],
    lastLoginAt: data.lastLoggedIn,
  };
}

export { mapUser };
