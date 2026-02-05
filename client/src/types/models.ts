import { z } from "zod";

export const UserDTO = z.object({
  id: z.number(),
  name: z.string(),
  username: z.string().nullable(),
  employeeCode: z.string().nullable(),
  role: z.enum(['admin', 'employee']),
  officeId: z.number().nullable(),
});

export const OfficeDTO = z.object({
  id: z.number(),
  name: z.string(),
  latitude: z.number(),
  longitude: z.number(),
});

export const AttendanceDTO = z.object({
  id: z.number(),
  userId: z.number(),
  officeId: z.number(),
  latitude: z.number(),
  longitude: z.number(),
  status: z.enum(['present', 'late', 'half-day', 'absent']),
  createdAt: z.string(),
});
