import {describe,expect,it} from 'vitest';
import {createLatestRequestGuard} from './latest-request';

describe('createLatestRequestGuard',()=>{
  it('marks an older request stale after a newer request starts for the same account',()=>{
    const guard=createLatestRequestGuard();
    const older=guard.begin('account-1');
    const newer=guard.begin('account-1');

    expect(guard.isCurrent('account-1',older)).toBe(false);
    expect(guard.isCurrent('account-1',newer)).toBe(true);
  });

  it('tracks different accounts independently',()=>{
    const guard=createLatestRequestGuard();
    const firstAccount=guard.begin('account-1');
    guard.begin('account-2');

    expect(guard.isCurrent('account-1',firstAccount)).toBe(true);
  });
});
