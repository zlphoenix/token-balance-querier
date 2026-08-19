import {describe,expect,it} from 'vitest';
import {resolveHost} from './config.mjs';

describe('resolveHost',()=>{
  it('uses the configured host when provided',()=>{
    expect(resolveHost('0.0.0.0','127.0.0.1')).toBe('0.0.0.0');
  });

  it('keeps services loopback-bound by default',()=>{
    expect(resolveHost(undefined,'127.0.0.1')).toBe('127.0.0.1');
    expect(resolveHost('   ','127.0.0.1')).toBe('127.0.0.1');
  });
});
