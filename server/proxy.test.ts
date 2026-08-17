import {describe,expect,it,vi} from 'vitest';
import {validateAnalyticsRange} from './proxy.mjs';

describe('validateAnalyticsRange',()=>{
  it.each([
    '2026-02-30 00:00:00',
    '2026-08-17 24:00:00',
    '2026-13-17 20:10:24',
    '2026-08-17 20:60:24',
    '2026-08-17 20:10:60',
  ])('rejects impossible calendar time %s',(start)=>{
    expect(()=>validateAnalyticsRange(start,'2026-09-17 20:10:24')).toThrow('时间范围格式无效');
  });
});

describe('proxyAnalytics',()=>{
  it('forwards the selected range once and returns only the upstream page',async()=>{
    const upstreamResponse={success:true,data:{meta:{bucket_count:169},series:{requests:[{requests:12,ts:'2026-08-17T20:00:00+08:00'}]},transactions:{records:[{time:'2026-08-17 20:10:17'}],total:7009,page:1,limit:10}}};
    const fetchImpl=vi.fn(async()=>new Response(JSON.stringify(upstreamResponse),{status:200,headers:{'Content-Type':'application/json'}}));
    const module=await import('./proxy.mjs').catch(()=>({proxyAnalytics:async()=>({missing:true})}));

    const result=await module.proxyAnalytics({
      fetchImpl,
      upstream:'https://cc.nf.video/8081/api/applet/codex/openai/users',
      cookie:'session=secret',
      start:'2026-08-10 20:10:24',
      end:'2026-08-17 20:10:24',
      type:'all',
    });

    expect(fetchImpl).toHaveBeenCalledTimes(1);
    expect(fetchImpl.mock.calls[0]?.[0]).toBe('https://cc.nf.video/8081/api/applet/codex/openai/users/analytics?start=2026-08-10+20%3A10%3A24&end=2026-08-17+20%3A10%3A24&type=all');
    expect(result).toEqual(upstreamResponse);
  });
});
