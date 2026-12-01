import { summary } from '@/lib/llms';
export const GET = () => new Response(summary(), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
