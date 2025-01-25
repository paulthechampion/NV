type StringOrNull = string | null;
type NumberOrNull = number | null;
type BooleanOrNull = boolean | null;

interface User {
  id: number;
  userId: string;
  email: string;
  contactNumber: string | null;
  name: string;
  tags: string[];
  createdAt: string;
  updatedAt: string;
  lastLoginAt: string;
}
