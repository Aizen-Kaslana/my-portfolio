import { db } from "@/server/db";
import { session, user } from "@/server/db/schema";
import { createTables } from "../tests/create-tables";
import { SESSION_TOKEN, testEnv } from "./environment";

const id = "admin";

await createTables();
await db
  .insert(user)
  .values({ id, name: id, email: testEnv.ADMIN_EMAILS, emailVerified: true });
await db.insert(session).values({
  userId: id,
  token: SESSION_TOKEN,
  expiresAt: new Date(Date.now() + 86_400_000),
});

process.exit(0);
