import axios from "axios";
import type { ProfileRes } from "../interface/profile.interface";

export async function getprofile(userId: string): Promise<ProfileRes> {
  if (!userId) {
    throw new Error("A user ID is required to load this profile.");
  }

  const token = localStorage.getItem("userToken");
  if (!token) {
    throw new Error("Please log in to view this profile.");
  }

  const { data } = await axios.get(
    `https://route-posts.routemisr.com/users/${encodeURIComponent(userId)}/profile`,
    {
      headers: {
        Authorization: `Bearer ${token.replace(/^Bearer\s+/i, "").trim()}`,
      },
    },
  );

  return data;
}
