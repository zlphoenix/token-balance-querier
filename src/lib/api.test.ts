import {afterEach,describe,expect,it,vi} from 'vitest';
import {fetchAnalytics,formatAnalyticsDate,normalizeAnalytics,normalizeDashboard} from './api';

afterEach(()=>vi.unstubAllGlobals());

describe('formatAnalyticsDate',()=>{
  it('formats an analytics date with required seconds',()=>{
    expect(formatAnalyticsDate(new Date('2026-08-14T13:57:15+08:00'))).toBe('2026-08-14 13:57:15');
  });
});

describe('normalizeDashboard',()=>{
  it('maps the known dashboard API field names',()=>{
    expect(normalizeDashboard({code:0,success:true,data:{today_requests:1039,today_cost:130,today_tokens:107547224,month_remaining:2669.974828999998,month_tokens:144855718}})).toEqual({todayCalls:1039,todayCost:130,todayTokens:107547224,dailyRemaining:0,remainingBudget:2669.974828999998,monthTokens:144855718});
  });

  it('maps daily_remaining as the current daily quota',()=>{
    expect(normalizeDashboard({data:{daily_remaining:172.553075,today_requests:1}}).dailyRemaining).toBe(172.553075);
  });
});

describe('normalizeAnalytics',()=>{
  it('uses the aggregated request series for the trend and keeps one transaction page for the table',()=>{
    const page=normalizeAnalytics({success:true,data:{series:{requests:[{requests:12,ts:'2026-08-17T19:00:00+08:00'},{requests:7,ts:'2026-08-17T20:00:00+08:00'}]},transactions:{records:[{time:'2026-08-17 20:10:17',model:'gpt-5.6-terra',input_tokens:198895,output_tokens:157,cache_tokens:192256,amount:-0.053613}],total:7009,page:1,limit:10}}});
    expect(page.trend).toEqual([
      {time:'2026-08-17 19:00:00',value:12},
      {time:'2026-08-17 20:00:00',value:7},
    ]);
    expect(page.rows).toHaveLength(1);
    expect(page).toMatchObject({total:7009,page:1,pageSize:10});
  });

  it('reads transactions.items and sums token fields for the trend',()=>{
    const page=normalizeAnalytics({success:true,data:{transactions:{items:[{time:'2026-08-14 14:22:16',model:'gpt-5.6-terra',input_tokens:154484,output_tokens:291,cache_tokens:20,amount:-0.043814}],total:73,page:1,page_size:10}}});
    expect(page).toMatchObject({total:73,page:1,pageSize:10});
    expect(page.rows).toEqual([{time:'2026-08-14 14:22:16',model:'gpt-5.6-terra',tokens:154795,cost:-0.043814,status:'success'}]);
  });

  it('reads the real transactions.records page shape',()=>{
    const page=normalizeAnalytics({success:true,data:{transactions:{records:[{time:'2026-08-14 13:19:39',model:'gpt-5.6-sol',input_tokens:49009,output_tokens:156,cache_tokens:48128,amount:-0.015069}],total:73,page:1,limit:10}}});
    expect(page).toMatchObject({total:73,page:1,pageSize:10});
    expect(page.rows[0]).toMatchObject({time:'2026-08-14 13:19:39',model:'gpt-5.6-sol',tokens:97293,cost:-0.015069});
  });
});

describe('fetchAnalytics',()=>{
  it('puts the official time range in the query string and keeps only the cookie in the body',async()=>{
    let requestUrl='';
    let requestInit:RequestInit|undefined;
    vi.stubGlobal('fetch',async(input:RequestInfo|URL,init?:RequestInit)=>{
      requestUrl=String(input);
      requestInit=init;
      return new Response(JSON.stringify({success:true,data:{series:{requests:[]},transactions:{records:[],total:0,page:1,limit:10}}}),{status:200,headers:{'Content-Type':'application/json'}});
    });

    await fetchAnalytics({id:'main',name:'main',cookie:'secret',color:'#000'},'2026-08-10 20:10:24','2026-08-17 20:10:24');

    expect(requestUrl).toBe('/api/proxy/analytics?start=2026-08-10+20%3A10%3A24&end=2026-08-17+20%3A10%3A24&type=all');
    expect(requestInit?.method).toBe('POST');
    expect(JSON.parse(String(requestInit?.body))).toEqual({cookie:'secret'});
  });
});
