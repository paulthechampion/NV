import { Database } from "../types/database.types";

function mapUser(user: Database["User"]): Partial<User> {
  return {
    name: user.name,
    email: user.email,
    contactNumber: user.contact_number,
    tags: user.tags,
  };
}

export { mapUser };
