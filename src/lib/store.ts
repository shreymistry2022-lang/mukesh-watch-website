import fs from "node:fs/promises";
import path from "node:path";
import crypto from "node:crypto";
import { list, put } from "@vercel/blob";

const HAS_BLOB_TOKEN = Boolean(process.env.BLOB_READ_WRITE_TOKEN);
const IS_VERCEL = Boolean(process.env.VERCEL);
const DATA_DIR = IS_VERCEL
  ? path.join("/tmp", "mukesh-watch-data")
  : path.join(process.cwd(), "data");
const UPLOADS_DIR = IS_VERCEL
  ? path.join("/tmp", "mukesh-watch-uploads")
  : path.join(process.cwd(), "public", "uploads");

export interface RestorationProject {
  id: string;
  slug: string;
  title: string;
  watchType: string;
  originalCondition: string;
  repairWork: string;
  description: string;
  completionDate?: string;
  beforeImage: string;
  afterImage: string;
  additionalImages: string[];
  published: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface WatchProduct {
  id: string;
  name: string;
  category: string;
  price?: string;
  description: string;
  image?: string;
  published: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface ShopSettings {
  openingHours: string;
  googleReviewsUrl: string;
}

export interface ContactEnquiry {
  id: string;
  name: string;
  phone: string;
  watchType: string;
  problemDescription: string;
  createdAt: string;
}

const DEFAULT_SETTINGS: ShopSettings = {
  openingHours: "Please call +91 9574563880 or message on WhatsApp to confirm shop timings before visiting.",
  googleReviewsUrl:
    "https://www.google.com/maps/search/?api=1&query=Mukesh+Watch+Gotri+Vadodara",
};

async function ensureDir(dir: string) {
  await fs.mkdir(dir, { recursive: true });
}

async function readJsonFile<T>(filename: string, fallback: T): Promise<T> {
  if (HAS_BLOB_TOKEN) {
    try {
      const { blobs } = await list({
        prefix: `data/${filename}`,
        limit: 5,
      });
      const exact = blobs.find((b) => b.pathname === `data/${filename}`);
      if (exact) {
        const res = await fetch(exact.url, { cache: "no-store" });
        if (res.ok) {
          return (await res.json()) as T;
        }
      }
      return fallback;
    } catch {
      return fallback;
    }
  }

  const candidates = [
    path.join(DATA_DIR, filename),
    path.join(process.cwd(), "data", filename),
  ];
  for (const filePath of candidates) {
    try {
      const raw = await fs.readFile(/*turbopackIgnore: true*/ filePath, "utf8");
      return JSON.parse(raw) as T;
    } catch {
      // Try next location or return fallback
    }
  }
  return fallback;
}

async function writeJsonFile<T>(filename: string, data: T): Promise<void> {
  const payload = JSON.stringify(data, null, 2);
  if (HAS_BLOB_TOKEN) {
    await put(`data/${filename}`, payload, {
      access: "public",
      addRandomSuffix: false,
      allowOverwrite: true,
      contentType: "application/json",
    });
    return;
  }

  await ensureDir(DATA_DIR);
  const filePath = path.join(DATA_DIR, filename);
  await fs.writeFile(/*turbopackIgnore: true*/ filePath, payload, "utf8");
}

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

// --- Restorations ---

export async function getAllRestorations(): Promise<RestorationProject[]> {
  const items = await readJsonFile<RestorationProject[]>("restorations.json", []);
  return items.sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}

export async function getPublishedRestorations(): Promise<RestorationProject[]> {
  const items = await getAllRestorations();
  return items.filter((item) => item.published);
}

export async function getRestorationBySlug(
  slug: string
): Promise<RestorationProject | null> {
  const items = await getPublishedRestorations();
  return items.find((item) => item.slug === slug) ?? null;
}

export async function saveRestoration(
  input: Omit<RestorationProject, "id" | "slug" | "createdAt" | "updatedAt"> & {
    id?: string;
    slug?: string;
  }
): Promise<RestorationProject> {
  const items = await getAllRestorations();
  const now = new Date().toISOString();

  if (input.id) {
    const idx = items.findIndex((item) => item.id === input.id);
    if (idx !== -1) {
      const baseSlug = input.slug ? slugify(input.slug) : slugify(input.title);
      const uniqueSlug = ensureUniqueSlug(items, baseSlug, input.id);
      const updated: RestorationProject = {
        ...items[idx],
        ...input,
        slug: uniqueSlug || items[idx].slug,
        updatedAt: now,
      };
      items[idx] = updated;
      await writeJsonFile("restorations.json", items);
      return updated;
    }
  }

  const id = crypto.randomUUID();
  const baseSlug = slugify(input.slug || input.title) || id.slice(0, 8);
  const uniqueSlug = ensureUniqueSlug(items, baseSlug);

  const created: RestorationProject = {
    id,
    slug: uniqueSlug,
    title: input.title,
    watchType: input.watchType,
    originalCondition: input.originalCondition,
    repairWork: input.repairWork,
    description: input.description,
    completionDate: input.completionDate || undefined,
    beforeImage: input.beforeImage,
    afterImage: input.afterImage,
    additionalImages: input.additionalImages || [],
    published: Boolean(input.published),
    createdAt: now,
    updatedAt: now,
  };

  items.unshift(created);
  await writeJsonFile("restorations.json", items);
  return created;
}

export async function deleteRestoration(id: string): Promise<boolean> {
  const items = await getAllRestorations();
  const next = items.filter((item) => item.id !== id);
  if (next.length === items.length) return false;
  await writeJsonFile("restorations.json", next);
  return true;
}

function ensureUniqueSlug(
  items: { id: string; slug: string }[],
  baseSlug: string,
  ignoreId?: string
): string {
  let candidate = baseSlug;
  let counter = 2;
  while (items.some((item) => item.slug === candidate && item.id !== ignoreId)) {
    candidate = `${baseSlug}-${counter}`;
    counter += 1;
  }
  return candidate;
}

// --- Watch Sales Collection ---

export async function getAllWatches(): Promise<WatchProduct[]> {
  const items = await readJsonFile<WatchProduct[]>("watches.json", []);
  return items.sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}

export async function getPublishedWatches(): Promise<WatchProduct[]> {
  const items = await getAllWatches();
  return items.filter((item) => item.published);
}

export async function saveWatch(
  input: Omit<WatchProduct, "id" | "createdAt" | "updatedAt"> & { id?: string }
): Promise<WatchProduct> {
  const items = await getAllWatches();
  const now = new Date().toISOString();

  if (input.id) {
    const idx = items.findIndex((item) => item.id === input.id);
    if (idx !== -1) {
      const updated: WatchProduct = {
        ...items[idx],
        ...input,
        updatedAt: now,
      };
      items[idx] = updated;
      await writeJsonFile("watches.json", items);
      return updated;
    }
  }

  const created: WatchProduct = {
    id: crypto.randomUUID(),
    name: input.name,
    category: input.category,
    price: input.price || undefined,
    description: input.description,
    image: input.image || undefined,
    published: Boolean(input.published),
    createdAt: now,
    updatedAt: now,
  };

  items.unshift(created);
  await writeJsonFile("watches.json", items);
  return created;
}

export async function deleteWatch(id: string): Promise<boolean> {
  const items = await getAllWatches();
  const next = items.filter((item) => item.id !== id);
  if (next.length === items.length) return false;
  await writeJsonFile("watches.json", next);
  return true;
}

// --- Settings ---

export async function getShopSettings(): Promise<ShopSettings> {
  const saved = await readJsonFile<Partial<ShopSettings>>("settings.json", {});
  return {
    openingHours: saved.openingHours || DEFAULT_SETTINGS.openingHours,
    googleReviewsUrl: saved.googleReviewsUrl || DEFAULT_SETTINGS.googleReviewsUrl,
  };
}

export async function saveShopSettings(
  next: Partial<ShopSettings>
): Promise<ShopSettings> {
  const current = await getShopSettings();
  const updated: ShopSettings = {
    openingHours:
      typeof next.openingHours === "string"
        ? next.openingHours.trim()
        : current.openingHours,
    googleReviewsUrl:
      typeof next.googleReviewsUrl === "string"
        ? next.googleReviewsUrl.trim()
        : current.googleReviewsUrl,
  };
  await writeJsonFile("settings.json", updated);
  return updated;
}

// --- Contact Enquiries ---

export async function getEnquiries(): Promise<ContactEnquiry[]> {
  const items = await readJsonFile<ContactEnquiry[]>("enquiries.json", []);
  return items.sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}

export async function saveEnquiry(
  input: Omit<ContactEnquiry, "id" | "createdAt">
): Promise<ContactEnquiry> {
  const items = await getEnquiries();
  const created: ContactEnquiry = {
    id: crypto.randomUUID(),
    name: input.name.trim(),
    phone: input.phone.trim(),
    watchType: input.watchType.trim(),
    problemDescription: input.problemDescription.trim(),
    createdAt: new Date().toISOString(),
  };
  items.unshift(created);
  await writeJsonFile("enquiries.json", items);
  return created;
}

// --- File Upload Helper ---

export async function saveUploadedImage(
  file: File,
  subfolder: "restorations" | "watches"
): Promise<string> {
  const allowedTypes = new Set([
    "image/jpeg",
    "image/jpg",
    "image/png",
    "image/webp",
    "image/avif",
  ]);
  if (!allowedTypes.has(file.type)) {
    throw new Error("Unsupported image format. Please upload JPG, PNG, WebP, or AVIF.");
  }
  const maxBytes = 8 * 1024 * 1024;
  if (file.size > maxBytes) {
    throw new Error("Image exceeds 8MB size limit.");
  }

  const extMap: Record<string, string> = {
    "image/jpeg": ".jpg",
    "image/jpg": ".jpg",
    "image/png": ".png",
    "image/webp": ".webp",
    "image/avif": ".avif",
  };
  const ext = extMap[file.type] || ".jpg";
  const filename = `${Date.now()}-${crypto.randomBytes(6).toString("hex")}${ext}`;

  if (HAS_BLOB_TOKEN) {
    const blob = await put(`uploads/${subfolder}/${filename}`, file, {
      access: "public",
      addRandomSuffix: false,
      contentType: file.type,
    });
    return blob.url;
  }

  const dir = path.join(UPLOADS_DIR, subfolder);
  await ensureDir(dir);
  const buffer = Buffer.from(await file.arrayBuffer());
  await fs.writeFile(path.join(dir, filename), buffer);

  return `/uploads/${subfolder}/${filename}`;
}
