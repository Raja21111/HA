import { z } from 'zod';
import { insertUserSchema, users, financialMetrics, projects, employeeStats, salesMetrics } from './schema';

export const api = {
  auth: {
    login: {
      method: 'POST' as const,
      path: '/api/auth/login',
      input: z.object({ username: z.string(), password: z.string() }),
      responses: {
        200: z.custom<typeof users.$inferSelect>(),
        401: z.object({ message: z.string() }),
      },
    },
    logout: {
      method: 'POST' as const,
      path: '/api/auth/logout',
      responses: {
        200: z.object({ message: z.string() }),
      },
    },
    me: {
      method: 'GET' as const,
      path: '/api/auth/me',
      responses: {
        200: z.custom<typeof users.$inferSelect>(),
        401: z.null(),
      },
    },
  },
  dashboard: {
    financials: {
      method: 'GET' as const,
      path: '/api/dashboard/financials',
      responses: {
        200: z.array(z.custom<typeof financialMetrics.$inferSelect>()),
      },
    },
    projects: {
      method: 'GET' as const,
      path: '/api/dashboard/projects',
      responses: {
        200: z.array(z.custom<typeof projects.$inferSelect>()),
      },
    },
    hr: {
      method: 'GET' as const,
      path: '/api/dashboard/hr',
      responses: {
        200: z.array(z.custom<typeof employeeStats.$inferSelect>()),
      },
    },
    sales: {
      method: 'GET' as const,
      path: '/api/dashboard/sales',
      responses: {
        200: z.array(z.custom<typeof salesMetrics.$inferSelect>()),
      },
    },
  },
};
