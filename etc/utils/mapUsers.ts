import camelcaseKeys from "camelcase-keys";
import { Tables } from "../types/database.types";

function mapUser(user: Tables<"users">): Partial<User> {
  const data = camelcaseKeys(user, { deep: true });
  return {
    ...data,
    tags: data.tags ?? [],
  };
}

export { mapUser };
