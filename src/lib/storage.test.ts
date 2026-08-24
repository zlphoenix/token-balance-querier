import {describe,expect,it} from 'vitest';
import {clearAccountsIfConfirmed,decodeAccounts,encodeAccounts,mergeAccounts} from './storage';

const first={id:'a',name:'主账号',cookie:'satoken-user=one',color:'#23b6a6'};
const replacement={id:'a',name:'主账号（更新）',cookie:'satoken-user=two',color:'#8168f0'};
const second={id:'b',name:'团队账号',cookie:'satoken-user=three',color:'#f49b4e'};

describe('account backup serialization',()=>{
  it('round-trips valid accounts with a versioned export format',()=>{
    expect(decodeAccounts(encodeAccounts([first]))).toEqual([first]);
  });

  it('rejects a malformed backup without yielding accounts',()=>{
    expect(decodeAccounts('{"accounts":[{"name":"缺少 Cookie"}]}')).toEqual([]);
  });

  it('merges imported accounts by id without dropping existing accounts',()=>{
    expect(mergeAccounts([first],[replacement,second])).toEqual([replacement,second]);
  });

  it('only clears accounts after explicit confirmation',()=>{
    expect(clearAccountsIfConfirmed([first],()=>false)).toBe(false);
    expect(clearAccountsIfConfirmed([first],()=>true)).toEqual([]);
  });
});
