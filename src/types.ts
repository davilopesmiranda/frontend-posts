export interface User {
  id: number;
  name: string;
  email: string;
  password?: string;
}

export interface Post {
  id: number;
  title: string;
  content: string;
  user: User;
}

export interface Comment {
  id: number;
  content: string;
  userEmail: string;
  post: Post;
}
