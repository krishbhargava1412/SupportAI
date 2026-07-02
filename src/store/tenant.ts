import { create } from 'zustand';

interface TenantState {
  organizationId: string | null;
  workspaceId: string | null;
  setOrganization: (id: string) => void;
  setWorkspace: (id: string) => void;
}

export const useTenantStore = create<TenantState>((set) => ({
  organizationId: typeof window !== 'undefined' ? localStorage.getItem('organization_id') : null,
  workspaceId: null,
  setOrganization: (id) => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('organization_id', id);
    }
    set({ organizationId: id });
  },
  setWorkspace: (id) => set({ workspaceId: id }),
}));
