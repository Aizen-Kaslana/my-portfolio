import { relations, sql } from "drizzle-orm";
import { index, sqliteTable } from "drizzle-orm/sqlite-core";

import { type GithubData } from "@/lib/types";

// Better Auth core tables
export const user = sqliteTable("user", (d) => ({
  id: d
    .text({ length: 255 })
    .notNull()
    .primaryKey()
    .$defaultFn(() => crypto.randomUUID()),
  name: d.text({ length: 255 }),
  email: d.text({ length: 255 }).notNull().unique(),
  emailVerified: d.integer({ mode: "boolean" }).default(false),
  image: d.text({ length: 255 }),
  createdAt: d
    .integer({ mode: "timestamp" })
    .default(sql`(unixepoch())`)
    .notNull(),
  updatedAt: d.integer({ mode: "timestamp" }).$onUpdate(() => new Date()),
}));

export const userRelations = relations(user, ({ many }) => ({
  account: many(account),
  session: many(session),
}));

export const account = sqliteTable(
  "account",
  (d) => ({
    id: d
      .text({ length: 255 })
      .notNull()
      .primaryKey()
      .$defaultFn(() => crypto.randomUUID()),
    userId: d
      .text({ length: 255 })
      .notNull()
      .references(() => user.id),
    accountId: d.text({ length: 255 }).notNull(),
    providerId: d.text({ length: 255 }).notNull(),
    accessToken: d.text(),
    refreshToken: d.text(),
    accessTokenExpiresAt: d.integer({ mode: "timestamp" }),
    refreshTokenExpiresAt: d.integer({ mode: "timestamp" }),
    scope: d.text({ length: 255 }),
    idToken: d.text(),
    password: d.text(),
    createdAt: d
      .integer({ mode: "timestamp" })
      .default(sql`(unixepoch())`)
      .notNull(),
    updatedAt: d.integer({ mode: "timestamp" }).$onUpdate(() => new Date()),
  }),
  (t) => [index("account_user_id_idx").on(t.userId)],
);

export const accountRelations = relations(account, ({ one }) => ({
  user: one(user, { fields: [account.userId], references: [user.id] }),
}));

export const session = sqliteTable(
  "session",
  (d) => ({
    id: d
      .text({ length: 255 })
      .notNull()
      .primaryKey()
      .$defaultFn(() => crypto.randomUUID()),
    userId: d
      .text({ length: 255 })
      .notNull()
      .references(() => user.id),
    token: d.text({ length: 255 }).notNull().unique(),
    expiresAt: d.integer({ mode: "timestamp" }).notNull(),
    ipAddress: d.text({ length: 255 }),
    userAgent: d.text({ length: 255 }),
    createdAt: d
      .integer({ mode: "timestamp" })
      .default(sql`(unixepoch())`)
      .notNull(),
    updatedAt: d.integer({ mode: "timestamp" }).$onUpdate(() => new Date()),
  }),
  (t) => [index("session_user_id_idx").on(t.userId)],
);

export const sessionRelations = relations(session, ({ one }) => ({
  user: one(user, { fields: [session.userId], references: [user.id] }),
}));

export const verification = sqliteTable(
  "verification",
  (d) => ({
    id: d
      .text({ length: 255 })
      .notNull()
      .primaryKey()
      .$defaultFn(() => crypto.randomUUID()),
    identifier: d.text({ length: 255 }).notNull(),
    value: d.text({ length: 255 }).notNull(),
    expiresAt: d.integer({ mode: "timestamp" }).notNull(),
    createdAt: d
      .integer({ mode: "timestamp" })
      .default(sql`(unixepoch())`)
      .notNull(),
    updatedAt: d.integer({ mode: "timestamp" }).$onUpdate(() => new Date()),
  }),
  (t) => [index("verification_identifier_idx").on(t.identifier)],
);

// Isi portofolio (PRD bagian 8). Kolom `En` boleh kosong, teks Indonesia menjadi cadangan.
const createId = () => crypto.randomUUID();
const now = sql`(unixepoch())`;

/** Tabel pengaturan selalu berisi satu baris, dengan id ini. */
export const SINGLE_ROW_ID = 1;

export const profile = sqliteTable("profile", (d) => ({
  id: d.integer().primaryKey().default(SINGLE_ROW_ID),
  name: d.text().notNull(),
  headlineId: d.text().notNull(),
  headlineEn: d.text(),
  summaryId: d.text().notNull(),
  summaryEn: d.text(),
  photoUrl: d.text(),
  email: d.text().notNull(),
  githubUrl: d.text(),
  linkedinUrl: d.text(),
  cvIdUrl: d.text(),
  cvEnUrl: d.text(),
}));

export const project = sqliteTable(
  "project",
  (d) => ({
    id: d.text().primaryKey().$defaultFn(createId),
    slug: d.text().notNull().unique(),
    title: d.text().notNull(),
    summaryId: d.text().notNull(),
    summaryEn: d.text(),
    roleId: d.text().notNull(),
    roleEn: d.text(),
    contentId: d.text().notNull(),
    contentEn: d.text(),
    coverUrl: d.text(),
    techStack: d.text({ mode: "json" }).$type<string[]>().notNull(),
    repoUrl: d.text(),
    demoUrl: d.text(),
    // Bulan dalam format `YYYY-MM`.
    startDate: d.text(),
    endDate: d.text(),
    status: d
      .text({ enum: ["draft", "published"] })
      .notNull()
      .default("draft"),
    isFeatured: d.integer({ mode: "boolean" }).notNull().default(false),
    sortOrder: d.integer().notNull(),
    createdAt: d.integer({ mode: "timestamp" }).notNull().default(now),
    // Diisi oleh router, supaya mengubah urutan tidak dianggap mengubah isi.
    updatedAt: d.integer({ mode: "timestamp" }).notNull().default(now),
  }),
  (t) => [index("project_status_order_idx").on(t.status, t.sortOrder)],
);

export const experience = sqliteTable(
  "experience",
  (d) => ({
    id: d.text().primaryKey().$defaultFn(createId),
    type: d.text({ enum: ["work", "organization", "education"] }).notNull(),
    titleId: d.text().notNull(),
    titleEn: d.text(),
    organization: d.text().notNull(),
    descriptionId: d.text(),
    descriptionEn: d.text(),
    startDate: d.text().notNull(),
    // Kosong berarti masih berjalan.
    endDate: d.text(),
    sortOrder: d.integer().notNull(),
    createdAt: d.integer({ mode: "timestamp" }).notNull().default(now),
    updatedAt: d.integer({ mode: "timestamp" }).notNull().default(now),
  }),
  (t) => [index("experience_type_order_idx").on(t.type, t.sortOrder)],
);

export const skillGroup = sqliteTable("skill_group", (d) => ({
  id: d.text().primaryKey().$defaultFn(createId),
  nameId: d.text().notNull(),
  nameEn: d.text(),
  sortOrder: d.integer().notNull(),
  createdAt: d.integer({ mode: "timestamp" }).notNull().default(now),
  updatedAt: d.integer({ mode: "timestamp" }).notNull().default(now),
}));

export const skill = sqliteTable(
  "skill",
  (d) => ({
    id: d.text().primaryKey().$defaultFn(createId),
    groupId: d
      .text()
      .notNull()
      .references(() => skillGroup.id, { onDelete: "cascade" }),
    name: d.text().notNull(),
    sortOrder: d.integer().notNull(),
    createdAt: d.integer({ mode: "timestamp" }).notNull().default(now),
    updatedAt: d.integer({ mode: "timestamp" }).notNull().default(now),
  }),
  (t) => [index("skill_group_order_idx").on(t.groupId, t.sortOrder)],
);

export const skillGroupRelations = relations(skillGroup, ({ many }) => ({
  skills: many(skill),
}));

export const skillRelations = relations(skill, ({ one }) => ({
  group: one(skillGroup, {
    fields: [skill.groupId],
    references: [skillGroup.id],
  }),
}));

export const githubSettings = sqliteTable("github_settings", (d) => ({
  id: d.integer().primaryKey().default(SINGLE_ROW_ID),
  username: d.text().notNull(),
  includeForks: d.integer({ mode: "boolean" }).notNull().default(true),
  excludedRepos: d.text({ mode: "json" }).$type<string[]>().notNull(),
}));

export const githubCache = sqliteTable("github_cache", (d) => ({
  id: d.integer().primaryKey().default(SINGLE_ROW_ID),
  payload: d.text({ mode: "json" }).$type<GithubData>().notNull(),
  fetchedAt: d.integer({ mode: "timestamp" }).notNull(),
}));
