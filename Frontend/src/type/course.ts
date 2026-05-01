export type Course = {
  _id: string;

  title: string;
  category: string;
  description: string;

  duration: string;
  price: number;
  // rating: number;
  level: string;

  video?: string;

  status?: "pending" | "approved" | "rejected";

  teacherId?: {
    _id: string;
    name: string;
    email: string;
  };
};