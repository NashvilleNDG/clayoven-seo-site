import { full } from '@/lib/llms';
export const GET = () => new Response(full(), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
