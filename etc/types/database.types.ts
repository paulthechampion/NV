type User = {
  id: string;
  user_id: string;
  email: string;
  contact_number: string;
  name: string;
  tags: string[];
  created_at: string;
  updated_at: string;
  last_loggedin_at: string;
};

export interface Database {
  User: User;
}
