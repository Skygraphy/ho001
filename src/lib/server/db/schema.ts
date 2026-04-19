import { pgTable, uuid, varchar, text, integer, boolean, timestamp, jsonb, unique } from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm';
import { sql } from 'drizzle-orm';

export const models = pgTable('models', {
	id: uuid('id').primaryKey().default(sql`gen_random_uuid()`),
	name: varchar('name', { length: 255 }).notNull(),
	slug: varchar('slug', { length: 255 }).notNull().unique(),
	description: text('description'),
	shortDesc: varchar('short_desc', { length: 500 }),
	images: text('images').array().notNull().default(sql`'{}'::text[]`),
	basePriceCents: integer('base_price_cents').notNull().default(0),
	isActive: boolean('is_active').notNull().default(true),
	isFeatured: boolean('is_featured').notNull().default(false),
	sortOrder: integer('sort_order').notNull().default(0),
	createdAt: timestamp('created_at').notNull().default(sql`now()`),
	updatedAt: timestamp('updated_at').notNull().default(sql`now()`)
});

export const pricingRules = pgTable('pricing_rules', {
	id: uuid('id').primaryKey().default(sql`gen_random_uuid()`),
	modelId: uuid('model_id').notNull().references(() => models.id, { onDelete: 'cascade' }),
	quantity: integer('quantity').notNull(),
	priceCents: integer('price_cents').notNull()
}, (t) => [unique().on(t.modelId, t.quantity)]);

export const colorSurcharges = pgTable('color_surcharges', {
	id: uuid('id').primaryKey().default(sql`gen_random_uuid()`),
	modelId: uuid('model_id').notNull().references(() => models.id, { onDelete: 'cascade' }),
	color: varchar('color', { length: 50 }).notNull(),
	surchargeCents: integer('surcharge_cents').notNull().default(0)
}, (t) => [unique().on(t.modelId, t.color)]);

export const orders = pgTable('orders', {
	id: uuid('id').primaryKey().default(sql`gen_random_uuid()`),
	orderNumber: varchar('order_number', { length: 32 }).notNull().unique(),
	status: varchar('status', { length: 50 }).notNull().default('pending'),
	customerEmail: varchar('customer_email', { length: 255 }).notNull(),
	customerName: varchar('customer_name', { length: 255 }).notNull(),
	customerPhone: varchar('customer_phone', { length: 50 }),
	shippingName: varchar('shipping_name', { length: 255 }),
	shippingLine1: varchar('shipping_line1', { length: 255 }),
	shippingLine2: varchar('shipping_line2', { length: 255 }),
	shippingCity: varchar('shipping_city', { length: 100 }),
	shippingState: varchar('shipping_state', { length: 100 }),
	shippingPostalCode: varchar('shipping_postal_code', { length: 20 }),
	shippingCountry: varchar('shipping_country', { length: 2 }).notNull().default('DE'),
	subtotalCents: integer('subtotal_cents').notNull(),
	shippingCents: integer('shipping_cents').notNull().default(0),
	totalCents: integer('total_cents').notNull(),
	stripePaymentIntentId: varchar('stripe_payment_intent_id', { length: 255 }).unique(),
	stripeChargeId: varchar('stripe_charge_id', { length: 255 }),
	trackingNumber: varchar('tracking_number', { length: 255 }),
	trackingUrl: varchar('tracking_url', { length: 500 }),
	accessToken: varchar('access_token', { length: 64 }).notNull(),
	notes: text('notes'),
	createdAt: timestamp('created_at').notNull().default(sql`now()`),
	updatedAt: timestamp('updated_at').notNull().default(sql`now()`)
});

export const orderItems = pgTable('order_items', {
	id: uuid('id').primaryKey().default(sql`gen_random_uuid()`),
	orderId: uuid('order_id').notNull().references(() => orders.id, { onDelete: 'cascade' }),
	modelId: uuid('model_id').references(() => models.id, { onDelete: 'set null' }),
	modelName: varchar('model_name', { length: 255 }).notNull(),
	modelSlug: varchar('model_slug', { length: 255 }).notNull(),
	quantity: integer('quantity').notNull(),
	sizeMm: integer('size_mm').notNull(),
	color: varchar('color', { length: 50 }).notNull(),
	unitPriceCents: integer('unit_price_cents').notNull(),
	lineTotalCents: integer('line_total_cents').notNull(),
	createdAt: timestamp('created_at').notNull().default(sql`now()`)
});

export const adminUsers = pgTable('admin_users', {
	id: uuid('id').primaryKey().default(sql`gen_random_uuid()`),
	email: varchar('email', { length: 255 }).notNull().unique(),
	passwordHash: varchar('password_hash', { length: 255 }).notNull(),
	name: varchar('name', { length: 255 }),
	createdAt: timestamp('created_at').notNull().default(sql`now()`)
});

export const cartSessions = pgTable('cart_sessions', {
	id: uuid('id').primaryKey().default(sql`gen_random_uuid()`),
	sessionId: varchar('session_id', { length: 128 }).notNull().unique(),
	items: jsonb('items').notNull().default(sql`'[]'::jsonb`),
	createdAt: timestamp('created_at').notNull().default(sql`now()`),
	expiresAt: timestamp('expires_at').notNull().default(sql`now() + interval '7 days'`)
});

export const modelsRelations = relations(models, ({ many }) => ({
	pricingRules: many(pricingRules),
	colorSurcharges: many(colorSurcharges),
	orderItems: many(orderItems)
}));

export const pricingRulesRelations = relations(pricingRules, ({ one }) => ({
	model: one(models, { fields: [pricingRules.modelId], references: [models.id] })
}));

export const colorSurchargesRelations = relations(colorSurcharges, ({ one }) => ({
	model: one(models, { fields: [colorSurcharges.modelId], references: [models.id] })
}));

export const ordersRelations = relations(orders, ({ many }) => ({
	items: many(orderItems)
}));

export const orderItemsRelations = relations(orderItems, ({ one }) => ({
	order: one(orders, { fields: [orderItems.orderId], references: [orders.id] }),
	model: one(models, { fields: [orderItems.modelId], references: [models.id] })
}));
