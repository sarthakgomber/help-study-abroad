/**
 * Zustand Store
 *
 * Why Zustand over Redux:
 * - Minimal boilerplate: no actions, reducers, or dispatchers needed
 * - Built-in async support: async functions work natively in stores
 * - Small footprint: ~1kb vs Redux's ~16kb
 * - Simple API: useStore hook directly, no Provider wrapping needed
 * - Perfect for small-medium apps like this dashboard
 */

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import axios from 'axios';
import { User, Product } from '@/types';

const BASE_URL = 'https://dummyjson.com';

// ─── Auth Store ────────────────────────────────────────────────────────────────
interface AuthState {
  token: string | null;
  user: Partial<User> | null;
  setToken: (token: string) => void;
  setUser: (user: Partial<User>) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      token: null,
      user: null,
      setToken: (token) => set({ token }),
      setUser: (user) => set({ user }),
      logout: () => set({ token: null, user: null }),
    }),
    { name: 'auth-storage' }
  )
);

// ─── Users Store ───────────────────────────────────────────────────────────────
interface UsersState {
  users: User[];
  total: number;
  loading: boolean;
  error: string | null;
  /**
   * Caching strategy: store pages by key "limit-skip-search"
   * This avoids re-fetching the same page when navigating back.
   * Cache is stored in memory (Zustand state) for the session.
   */
  cache: Record<string, { users: User[]; total: number }>;
  fetchUsers: (limit: number, skip: number, search?: string) => Promise<void>;
  clearError: () => void;
}

export const useUsersStore = create<UsersState>((set, get) => ({
  users: [],
  total: 0,
  loading: false,
  error: null,
  cache: {},

  fetchUsers: async (limit, skip, search = '') => {
    const cacheKey = `${limit}-${skip}-${search}`;
    const cached = get().cache[cacheKey];

    // Return cached data if available — avoids unnecessary API calls
    if (cached) {
      set({ users: cached.users, total: cached.total });
      return;
    }

    set({ loading: true, error: null });
    try {
      const url = search
        ? `${BASE_URL}/users/search?q=${search}&limit=${limit}&skip=${skip}`
        : `${BASE_URL}/users?limit=${limit}&skip=${skip}`;

      const res = await axios.get(url);
      const { users, total } = res.data;

      set((state) => ({
        users,
        total,
        loading: false,
        cache: { ...state.cache, [cacheKey]: { users, total } },
      }));
    } catch {
      set({ loading: false, error: 'Failed to fetch users' });
    }
  },

  clearError: () => set({ error: null }),
}));

// ─── Products Store ────────────────────────────────────────────────────────────
interface ProductsState {
  products: Product[];
  total: number;
  categories: string[];
  loading: boolean;
  error: string | null;
  /**
   * Caching strategy: same as Users — key by "limit-skip-search-category"
   * Prevents redundant API calls on filter/pagination changes.
   */
  cache: Record<string, { products: Product[]; total: number }>;
  fetchProducts: (limit: number, skip: number, search?: string, category?: string) => Promise<void>;
  fetchCategories: () => Promise<void>;
  clearError: () => void;
}

export const useProductsStore = create<ProductsState>((set, get) => ({
  products: [],
  total: 0,
  categories: [],
  loading: false,
  error: null,
  cache: {},

  fetchProducts: async (limit, skip, search = '', category = '') => {
    const cacheKey = `${limit}-${skip}-${search}-${category}`;
    const cached = get().cache[cacheKey];

    if (cached) {
      set({ products: cached.products, total: cached.total });
      return;
    }

    set({ loading: true, error: null });
    try {
      let url = '';
      if (search) {
        url = `${BASE_URL}/products/search?q=${search}&limit=${limit}&skip=${skip}`;
      } else if (category) {
        url = `${BASE_URL}/products/category/${category}?limit=${limit}&skip=${skip}`;
      } else {
        url = `${BASE_URL}/products?limit=${limit}&skip=${skip}`;
      }

      const res = await axios.get(url);
      const { products, total } = res.data;

      set((state) => ({
        products,
        total,
        loading: false,
        cache: { ...state.cache, [cacheKey]: { products, total } },
      }));
    } catch {
      set({ loading: false, error: 'Failed to fetch products' });
    }
  },

  fetchCategories: async () => {
    if (get().categories.length > 0) return; // already cached
    try {
      const res = await axios.get(`${BASE_URL}/products/categories`);
      // API returns array of {slug, name, url} objects
      const cats = res.data.map((c: { slug: string; name: string }) => c.slug || c.name || c);
      set({ categories: cats });
    } catch {
      console.error('Failed to fetch categories');
    }
  },

  clearError: () => set({ error: null }),
}));
