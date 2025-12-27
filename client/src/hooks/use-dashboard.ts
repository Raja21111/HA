import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@shared/routes";

// ============================================
// DASHBOARD HOOKS
// ============================================

export function useFinancials() {
  return useQuery({
    queryKey: [api.dashboard.financials.path],
    queryFn: async () => {
      const res = await fetch(api.dashboard.financials.path, { credentials: "include" });
      if (!res.ok) throw new Error('Failed to fetch financial data');
      return api.dashboard.financials.responses[200].parse(await res.json());
    },
  });
}

export function useProjects() {
  return useQuery({
    queryKey: [api.dashboard.projects.path],
    queryFn: async () => {
      const res = await fetch(api.dashboard.projects.path, { credentials: "include" });
      if (!res.ok) throw new Error('Failed to fetch project data');
      return api.dashboard.projects.responses[200].parse(await res.json());
    },
  });
}

export function useHRStats() {
  return useQuery({
    queryKey: [api.dashboard.hr.path],
    queryFn: async () => {
      const res = await fetch(api.dashboard.hr.path, { credentials: "include" });
      if (!res.ok) throw new Error('Failed to fetch HR data');
      return api.dashboard.hr.responses[200].parse(await res.json());
    },
  });
}

export function useSalesMetrics() {
  return useQuery({
    queryKey: [api.dashboard.sales.path],
    queryFn: async () => {
      const res = await fetch(api.dashboard.sales.path, { credentials: "include" });
      if (!res.ok) throw new Error('Failed to fetch sales data');
      return api.dashboard.sales.responses[200].parse(await res.json());
    },
  });
}
