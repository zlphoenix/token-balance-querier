export function createLatestRequestGuard(){
  const generations=new Map<string,number>();
  return{
    begin(key:string){const next=(generations.get(key)||0)+1;generations.set(key,next);return next},
    isCurrent(key:string,generation:number){return generations.get(key)===generation},
  };
}
