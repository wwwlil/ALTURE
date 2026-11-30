import { isScenario } from '../../../../lib/phase5/fixtures';
import { readDemo } from '../../../../lib/phase5/server';
const headers = { 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' };
export function GET(request: Request) {
  const url = new URL(request.url);
  const keys = Array.from(url.searchParams.keys());
  const values = url.searchParams.getAll('scenario');
  const scenario = values[0] ?? 'not_started';
  if (keys.some(k => k !== 'scenario') || values.length > 1 || !isScenario(scenario)) {
    return Response.json({error:'Invalid demo scenario'}, {status:400,headers});
  }
  const result = readDemo(scenario, process.env.ALTURE_INTEGRATION_MODE);
  if (!result) return Response.json({error:'Integration unavailable'}, {status:503,headers});
  return Response.json(result,{headers});
}
