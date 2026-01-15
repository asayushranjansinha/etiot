import type { User, UserRole } from "@/types";
import type { LoginRequest, LoginResponse } from "./api.types";

/**
 * Mock user database for simulating authentication
 */
const MOCK_USERS: Record<string, { password: string; user: User }> = {
  "tpi@bpcl.com": {
    password: "password123",
    user: {
      id: "usr_tpi_001",
      email: "tpi@bpcl.com",
      name: "Rajesh Kumar",
      role: "TPI_Engineer" as UserRole,
      avatar: undefined,
    },
  },
  "contractor@bpcl.com": {
    password: "password123",
    user: {
      id: "usr_cont_001",
      email: "contractor@bpcl.com",
      name: "Amit Sharma",
      role: "Contractor" as UserRole,
      avatar: undefined,
    },
  },
  "bpcl@bpcl.com": {
    password: "password123",
    user: {
      id: "usr_bpcl_001",
      email: "bpcl@bpcl.com",
      name: "Priya Singh",
      role: "BPCL_Engineer" as UserRole,
      avatar: undefined,
    },
  },
  "patrolman@bpcl.com": {
    password: "password123",
    user: {
      id: "usr_pat_001",
      email: "patrolman@bpcl.com",
      name: "Vijay Patel",
      role: "Patrolman" as UserRole,
      avatar: undefined,
    },
  },
};

/**
 * Generate a mock JWT-like token
 */
const generateMockToken = (userId: string): string => {
  const header = btoa(JSON.stringify({ alg: "HS256", typ: "JWT" }));
  const payload = btoa(
    JSON.stringify({
      sub: userId,
      iat: Date.now(),
      exp: Date.now() + 24 * 60 * 60 * 1000, // 24 hours
    })
  );
  const signature = btoa("mock_signature");
  return `${header}.${payload}.${signature}`;
};

/**
 * Simulate network delay
 */
const delay = (ms: number): Promise<void> =>
  new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Authentication API service (mock implementation)
 */
export const authApi = {
  /**
   * Login with email and password
   */
  login: async (credentials: LoginRequest): Promise<LoginResponse> => {
    await delay(500); // Simulate network latency

    const mockUser = MOCK_USERS[credentials.email.toLowerCase()];

    if (!mockUser) {
      throw new Error("User not found");
    }

    if (mockUser.password !== credentials.password) {
      throw new Error("Invalid password");
    }

    const accessToken = generateMockToken(mockUser.user.id);

    return {
      accessToken,
      user: mockUser.user,
    };
  },

  /**
   * Validate existing token
   */
  validateToken: async (token: string): Promise<User | null> => {
    await delay(200);

    try {
      // Decode token payload
      const payload = JSON.parse(atob(token.split(".")[1]));

      // Check expiration
      if (payload.exp < Date.now()) {
        return null;
      }

      // Find user by ID
      const userEntry = Object.values(MOCK_USERS).find(
        (entry) => entry.user.id === payload.sub
      );

      return userEntry?.user ?? null;
    } catch {
      return null;
    }
  },

  /**
   * Logout - clear session
   */
  logout: async (): Promise<void> => {
    await delay(100);
    // In real implementation, this would invalidate the token on the server
  },
};
