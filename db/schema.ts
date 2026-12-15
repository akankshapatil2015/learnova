import { index, pgEnum, pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core";

export const enquiryStatus = pgEnum("enquiry_status", ["new", "contacted", "closed"]);

export const enquiries = pgTable(
  "enquiries",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    name: text("name").notNull(),
    email: text("email").notNull(),
    company: text("company").notNull(),
    message: text("message"),
    status: enquiryStatus("status").notNull().default("new"),
    /** HMAC of the sender's IP, used only for rate limiting. */
    ipHash: text("ip_hash"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    /** Set once the notification email has been sent; null means it still needs a follow-up. */
    notifiedAt: timestamp("notified_at", { withTimezone: true }),
  },
  (table) => [index("enquiries_ip_hash_created_at_idx").on(table.ipHash, table.createdAt)],
);

export type EnquiryRow = typeof enquiries.$inferSelect;
export type NewEnquiryRow = typeof enquiries.$inferInsert;
