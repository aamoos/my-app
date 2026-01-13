import axios from "axios";
import { env } from "@/shared/config/env";

export const http = axios.create({
  baseURL: env.apiBaseUrl,
  withCredentials: true, // ✅ refresh 쿠키 쓰면 필수
  timeout: 15000,
});
