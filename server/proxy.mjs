export async function upstreamJson({fetchImpl=fetch,upstream,path,params,cookie}){
  const query=new URLSearchParams(params).toString();
  const url=`${upstream}/${path}${query?`?${query}`:''}`;
  const response=await fetchImpl(url,{headers:{Cookie:cookie,Accept:'application/json','User-Agent':'TokenScope/1.0'}});
  if(!response.ok)throw new Error(`上游服务返回 HTTP ${response.status}`);
  const contentType=response.headers.get('content-type')||'';
  if(!contentType.includes('application/json'))throw new Error('上游服务返回了非 JSON 响应');
  return response.json();
}

export function validateAnalyticsRange(start,end){
  const pattern=/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/;
  if(typeof start!=='string'||typeof end!=='string'||!pattern.test(start)||!pattern.test(end))throw new Error('时间范围格式无效，应为 YYYY-MM-DD HH:mm:ss');
  const parse=(value)=>{const [date,time]=value.split(' '),[year,month,day]=date.split('-').map(Number),[hour,minute,second]=time.split(':').map(Number);if(month<1||month>12||day<1||day>new Date(year,month,0).getDate()||hour>23||minute>59||second>59)throw new Error('时间范围格式无效，应为 YYYY-MM-DD HH:mm:ss');return new Date(year,month-1,day,hour,minute,second).getTime()};
  if(parse(start)>=parse(end))throw new Error('开始时间必须早于结束时间');
}

export async function proxyAnalytics({fetchImpl=fetch,upstream,cookie,start,end,type='all',page}){
  validateAnalyticsRange(start,end);
  const params={start,end,type};
  if(page!==undefined&&page!=='')params.page=String(page);
  return upstreamJson({fetchImpl,upstream,path:'analytics',params,cookie});
}
