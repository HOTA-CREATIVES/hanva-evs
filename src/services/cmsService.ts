import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  orderBy,
  query,
  setDoc,
  updateDoc,
} from "firebase/firestore";
import { db, isFirebaseConfigured } from "../lib/firebase";
import {
  DEFAULT_GALLERY,
  DEFAULT_INQUIRIES,
  DEFAULT_PORTFOLIOS,
  DEFAULT_SETTINGS,
  DEFAULT_TESTIMONIALS,
} from "../data/defaultData";
import type {
  GalleryItem,
  InquiryItem,
  InquiryStatus,
  PortfolioItem,
  SiteSettings,
  TestimonialItem,
} from "../types/cms";

const LS_KEYS = {
  portfolios: "hanav_evs_portfolios",
  testimonials: "hanav_evs_testimonials",
  inquiries: "hanav_evs_inquiries",
  gallery: "hanav_evs_gallery",
  settings: "hanav_evs_settings",
};

function readLocal<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return parsed ?? fallback;
  } catch {
    return fallback;
  }
}

function writeLocal<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore storage quota errors
  }
}

function stripId<T extends { id: string }>(obj: T): Omit<T, "id"> {
  const copy = { ...obj };
  delete (copy as Partial<T>).id;
  return copy;
}

function sortByRank<T extends { rank: number }>(items: T[]): T[] {
  return [...items].sort((a, b) => (a.rank ?? 999) - (b.rank ?? 999));
}

// ---------------- PORTFOLIOS ----------------
export async function fetchPortfolios(): Promise<PortfolioItem[]> {
  if (isFirebaseConfigured) {
    try {
      const q = query(collection(db, "portfolios"), orderBy("rank", "asc"));
      const snap = await getDocs(q);
      if (!snap.empty) {
        const items = snap.docs.map((d) => ({
          ...(d.data() as Omit<PortfolioItem, "id">),
          id: d.id,
        }));
        writeLocal(LS_KEYS.portfolios, items);
        return items;
      }
    } catch (err) {
      console.warn("Firestore fetchPortfolios fallback to local:", err);
    }
  }
  const local = readLocal<PortfolioItem[]>(LS_KEYS.portfolios, DEFAULT_PORTFOLIOS);
  return sortByRank(local.length > 0 ? local : DEFAULT_PORTFOLIOS);
}

export async function savePortfolio(
  item: Omit<PortfolioItem, "id"> & { id?: string }
): Promise<PortfolioItem> {
  const id = item.id || `portfolio_${Date.now()}`;
  const now = new Date().toISOString();
  const payload: PortfolioItem = {
    ...item,
    id,
    updatedAt: now,
    createdAt: item.createdAt || now,
  };

  const current = readLocal<PortfolioItem[]>(LS_KEYS.portfolios, DEFAULT_PORTFOLIOS);
  const exists = current.some((p) => p.id === id);
  const updated = exists
    ? current.map((p) => (p.id === id ? payload : p))
    : [...current, payload];
  writeLocal(LS_KEYS.portfolios, sortByRank(updated));

  if (isFirebaseConfigured) {
    await setDoc(doc(db, "portfolios", id), stripId(payload), { merge: true });
  }
  return payload;
}

export async function deletePortfolio(id: string): Promise<void> {
  const current = readLocal<PortfolioItem[]>(LS_KEYS.portfolios, DEFAULT_PORTFOLIOS);
  writeLocal(
    LS_KEYS.portfolios,
    current.filter((p) => p.id !== id)
  );
  if (isFirebaseConfigured) {
    await deleteDoc(doc(db, "portfolios", id));
  }
}

// ---------------- TESTIMONIALS ----------------
export async function fetchTestimonials(onlyPublished = false): Promise<TestimonialItem[]> {
  let items: TestimonialItem[] = [];
  if (isFirebaseConfigured) {
    try {
      const q = query(collection(db, "testimonials"), orderBy("rank", "asc"));
      const snap = await getDocs(q);
      if (!snap.empty) {
        items = snap.docs.map((d) => {
          const data = d.data() as Partial<TestimonialItem>;
          const tagRating = data.tags?.find((t) => t.startsWith("rating-"));
          const parsedRating = tagRating ? Number(tagRating.replace("rating-", "")) : 5;
          return {
            id: d.id,
            rank: data.rank ?? 1,
            name: data.name ?? "",
            description: data.description ?? "",
            workingtitle: data.workingtitle ?? "",
            tags: data.tags ?? [],
            portfolioId: data.portfolioId ?? "",
            rating: data.rating ?? (Number.isFinite(parsedRating) ? parsedRating : 5),
            isPublished: data.isPublished ?? true,
            createdAt: data.createdAt,
            updatedAt: data.updatedAt,
          };
        });
        writeLocal(LS_KEYS.testimonials, items);
      }
    } catch (err) {
      console.warn("Firestore fetchTestimonials fallback to local:", err);
    }
  }

  if (items.length === 0) {
    const local = readLocal<TestimonialItem[]>(LS_KEYS.testimonials, DEFAULT_TESTIMONIALS);
    items = sortByRank(local.length > 0 ? local : DEFAULT_TESTIMONIALS);
  }
  return onlyPublished ? items.filter((t) => t.isPublished !== false) : items;
}

export async function saveTestimonial(
  item: Omit<TestimonialItem, "id"> & { id?: string }
): Promise<TestimonialItem> {
  const id = item.id || `testimonial_${Date.now()}`;
  const now = new Date().toISOString();
  const payload: TestimonialItem = {
    ...item,
    id,
    updatedAt: now,
    createdAt: item.createdAt || now,
  };

  const current = readLocal<TestimonialItem[]>(LS_KEYS.testimonials, DEFAULT_TESTIMONIALS);
  const exists = current.some((t) => t.id === id);
  const updated = exists
    ? current.map((t) => (t.id === id ? payload : t))
    : [...current, payload];
  writeLocal(LS_KEYS.testimonials, sortByRank(updated));

  if (isFirebaseConfigured) {
    await setDoc(doc(db, "testimonials", id), stripId(payload), { merge: true });
  }
  return payload;
}

export async function deleteTestimonial(id: string): Promise<void> {
  const current = readLocal<TestimonialItem[]>(LS_KEYS.testimonials, DEFAULT_TESTIMONIALS);
  writeLocal(
    LS_KEYS.testimonials,
    current.filter((t) => t.id !== id)
  );
  if (isFirebaseConfigured) {
    await deleteDoc(doc(db, "testimonials", id));
  }
}

// ---------------- INQUIRIES ----------------
export async function fetchInquiries(): Promise<InquiryItem[]> {
  if (isFirebaseConfigured) {
    try {
      const q = query(collection(db, "inquiries"), orderBy("timestamp", "desc"));
      const snap = await getDocs(q);
      if (!snap.empty) {
        const items = snap.docs.map((d) => ({
          ...(d.data() as Omit<InquiryItem, "id">),
          id: d.id,
        }));
        writeLocal(LS_KEYS.inquiries, items);
        return items;
      }
    } catch (err) {
      console.warn("Firestore fetchInquiries fallback to local:", err);
    }
  }
  const local = readLocal<InquiryItem[]>(LS_KEYS.inquiries, DEFAULT_INQUIRIES);
  return local.length > 0 ? local : DEFAULT_INQUIRIES;
}

export async function createInquiry(
  data: Omit<InquiryItem, "id" | "timestamp" | "status">
): Promise<InquiryItem> {
  const id = `inq_${Date.now()}`;
  const payload: InquiryItem = {
    ...data,
    id,
    timestamp: new Date().toISOString(),
    status: "New",
  };
  const current = readLocal<InquiryItem[]>(LS_KEYS.inquiries, DEFAULT_INQUIRIES);
  writeLocal(LS_KEYS.inquiries, [payload, ...current]);

  if (isFirebaseConfigured) {
    try {
      await setDoc(doc(db, "inquiries", id), stripId(payload));
    } catch (err) {
      console.warn("Firestore createInquiry failed, kept in localStorage:", err);
    }
  }
  return payload;
}

export async function updateInquiryStatus(
  id: string,
  status: InquiryStatus,
  notes?: string
): Promise<void> {
  const current = readLocal<InquiryItem[]>(LS_KEYS.inquiries, DEFAULT_INQUIRIES);
  writeLocal(
    LS_KEYS.inquiries,
    current.map((item) =>
      item.id === id ? { ...item, status, ...(notes !== undefined ? { notes } : {}) } : item
    )
  );
  if (isFirebaseConfigured) {
    await updateDoc(doc(db, "inquiries", id), {
      status,
      ...(notes !== undefined ? { notes } : {}),
    });
  }
}

export async function deleteInquiry(id: string): Promise<void> {
  const current = readLocal<InquiryItem[]>(LS_KEYS.inquiries, DEFAULT_INQUIRIES);
  writeLocal(
    LS_KEYS.inquiries,
    current.filter((item) => item.id !== id)
  );
  if (isFirebaseConfigured) {
    await deleteDoc(doc(db, "inquiries", id));
  }
}

// ---------------- GALLERY ----------------
export async function fetchGallery(): Promise<GalleryItem[]> {
  if (isFirebaseConfigured) {
    try {
      const q = query(collection(db, "gallery"), orderBy("rank", "asc"));
      const snap = await getDocs(q);
      if (!snap.empty) {
        const items = snap.docs.map((d) => ({
          ...(d.data() as Omit<GalleryItem, "id">),
          id: d.id,
        }));
        writeLocal(LS_KEYS.gallery, items);
        return items;
      }
    } catch (err) {
      console.warn("Firestore fetchGallery fallback to local:", err);
    }
  }
  const local = readLocal<GalleryItem[]>(LS_KEYS.gallery, DEFAULT_GALLERY);
  return sortByRank(local.length > 0 ? local : DEFAULT_GALLERY);
}

export async function saveGalleryItem(
  item: Omit<GalleryItem, "id"> & { id?: string }
): Promise<GalleryItem> {
  const id = item.id || `gal_${Date.now()}`;
  const payload: GalleryItem = {
    ...item,
    id,
    createdAt: item.createdAt || new Date().toISOString(),
  };
  const current = readLocal<GalleryItem[]>(LS_KEYS.gallery, DEFAULT_GALLERY);
  const exists = current.some((g) => g.id === id);
  const updated = exists
    ? current.map((g) => (g.id === id ? payload : g))
    : [...current, payload];
  writeLocal(LS_KEYS.gallery, sortByRank(updated));

  if (isFirebaseConfigured) {
    await setDoc(doc(db, "gallery", id), stripId(payload), { merge: true });
  }
  return payload;
}

export async function deleteGalleryItem(id: string): Promise<void> {
  const current = readLocal<GalleryItem[]>(LS_KEYS.gallery, DEFAULT_GALLERY);
  writeLocal(
    LS_KEYS.gallery,
    current.filter((g) => g.id !== id)
  );
  if (isFirebaseConfigured) {
    await deleteDoc(doc(db, "gallery", id));
  }
}

// ---------------- SITE SETTINGS ----------------
export async function fetchSiteSettings(): Promise<SiteSettings> {
  if (isFirebaseConfigured) {
    try {
      const snap = await getDoc(doc(db, "settings", "main"));
      if (snap.exists()) {
        const data = snap.data() as SiteSettings;
        writeLocal(LS_KEYS.settings, data);
        return data;
      }
    } catch (err) {
      console.warn("Firestore fetchSiteSettings fallback to local:", err);
    }
  }
  return readLocal<SiteSettings>(LS_KEYS.settings, DEFAULT_SETTINGS);
}

export async function saveSiteSettings(settings: SiteSettings): Promise<SiteSettings> {
  writeLocal(LS_KEYS.settings, settings);
  if (isFirebaseConfigured) {
    await setDoc(doc(db, "settings", "main"), settings, { merge: true });
  }
  return settings;
}

export async function seedFirestoreDefaults(): Promise<void> {
  if (!isFirebaseConfigured) {
    throw new Error("Firebase is not configured yet.");
  }

  for (const p of DEFAULT_PORTFOLIOS) {
    await setDoc(doc(db, "portfolios", p.id), stripId(p), { merge: true });
  }
  for (const t of DEFAULT_TESTIMONIALS) {
    await setDoc(doc(db, "testimonials", t.id), stripId(t), { merge: true });
  }
  for (const g of DEFAULT_GALLERY) {
    await setDoc(doc(db, "gallery", g.id), stripId(g), { merge: true });
  }
  await setDoc(doc(db, "settings", "main"), DEFAULT_SETTINGS, { merge: true });
}
