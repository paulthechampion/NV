type StringOrNull = string | null;
type NumberOrNull = number | null;
type BooleanOrNull = boolean | null;

interface User {
  id: number;
  userId: string | null;
  email: string;
  contactNumber: string | null;
  name: string;
  tags: string[];
  createdAt: string | null;
  updatedAt: string | null;
  lastLoginAt: string | null;
}
