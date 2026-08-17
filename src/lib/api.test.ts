import {describe,expect,it} from 'vitest';
import {formatAnalyticsDate,normalizeAnalytics,normalizeDashboard} from './api';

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
