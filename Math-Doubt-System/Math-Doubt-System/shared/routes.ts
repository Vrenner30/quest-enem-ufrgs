import { z } from 'zod';
import { insertTicketSchema, tickets } from './schema';

export const api = {
  tickets: {
    list: {
      method: 'GET' as const,
      path: '/api/tickets' as const,
      responses: {
        200: z.array(z.custom<typeof tickets.$inferSelect>()),
      },
    },
    vote: {
      method: 'POST' as const,
      path: '/api/tickets/vote' as const,
      input: insertTicketSchema,
      responses: {
        200: z.custom<typeof tickets.$inferSelect>(), // Returns updated ticket
        201: z.custom<typeof tickets.$inferSelect>(), // Returns new ticket
        400: z.object({ message: z.string() }),
      },
    },
  },
};

export function buildUrl(path: string, params?: Record<string, string | number>): string {
  let url = path;
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (url.includes(`:${key}`)) {
        url = url.replace(`:${key}`, String(value));
      }
    });
  }
  return url;
}
