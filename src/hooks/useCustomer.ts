import useSWR from "swr";
import {
  fetchUsersByEmail,
  fetchPostsByUserId,
  type User,
  type Post,
} from "../lib";

export function useCustomerByEmail(email: string | null | undefined) {
  const swr = useSWR<User[] | null>(
    email ? ["user-by-email", email] : null,
    async ([, e]) => {
      const users = await fetchUsersByEmail(e as string);
      return users;
    }
  );
  return swr;
}

export function useLastPostsByUserId(userId: number | null | undefined) {
  const swr = useSWR<Post[] | null>(
    typeof userId === "number" ? ["posts-by-user", userId] : null,
    async ([, id]) => {
      const posts = await fetchPostsByUserId(id as number);
      return posts.slice(-3);
    }
  );
  return swr;
}
