import "dotenv/config";

const websiteUrl =
    process.env.url?.trim() ||
    process.env.RENDER_EXTERNAL_URL?.trim() ||
    "http://localhost:3000";

export const websiteOrigin = new URL(websiteUrl).origin;
