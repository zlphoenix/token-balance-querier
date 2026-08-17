export type Account={id:string;name:string;cookie:string;color:string};
export type Dashboard={todayCalls:number;todayCost:number;todayTokens:number;dailyRemaining:number;remainingBudget:number;monthTokens:number};
export type AnalyticsRow={time:string;model:string;tokens:number;cost:number;status:string};
export type AnalyticsTrendPoint={time:string;value:number};
export type AnalyticsPage={rows:AnalyticsRow[];trend:AnalyticsTrendPoint[];total:number;page:number;pageSize:number};
export type AccountData={dashboard?:Dashboard;analytics?:AnalyticsPage;loading:boolean;dashboardError?:string;analyticsError?:string};
