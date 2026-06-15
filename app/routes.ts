import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route("health", "routes/health.tsx"),
  route("admin", "routes/admin.tsx"),
  route("account", "routes/account.tsx"),
] satisfies RouteConfig;
