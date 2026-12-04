export const backendOrigin = (process.env.BACKEND_URL || (
  process.env.VERCEL === "1" ? "https://brewbot-backend-jet.vercel.app" : "http://127.0.0.1:8000"
)).replace(/\/$/, "")
