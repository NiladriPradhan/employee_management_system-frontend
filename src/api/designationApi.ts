import { axiosInstance } from "./axios";

// ── Types ──────────────────────────────────────────────────────────────────
export interface Designation {
  designation_id: number;
  designation_name: string;
  department_id: number;
  department_name?: string;
  created_at?: string;
}

export interface CreateDesignationPayload {
  designation_name: string;
  department_id: number;
}

export interface ApiListResponse<T> {
  success: boolean;
  message: string;
  data: T[];
}

export interface ApiItemResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

// ── API ────────────────────────────────────────────────────────────────────
export const designationApi = {
  getAll: () =>
    axiosInstance.get<ApiListResponse<Designation>>("/designations"),

  getById: (id: number) =>
    axiosInstance.get<ApiItemResponse<Designation>>(`/designations/${id}`),

  create: (data: CreateDesignationPayload) =>
    axiosInstance.post<{ success: boolean; message: string }>("/designations", data),

  update: (id: number, data: Partial<CreateDesignationPayload>) =>
    axiosInstance.put<{ success: boolean; message: string }>(`/designations/${id}`, data),

  delete: (id: number) =>
    axiosInstance.delete<{ success: boolean; message: string }>(`/designations/${id}`),
};
