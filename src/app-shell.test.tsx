// @vitest-environment jsdom
import {readFileSync} from 'node:fs';
import {renderToStaticMarkup} from 'react-dom/server';
import {afterEach,describe,expect,it,vi} from 'vitest';
import App from './App';

afterEach(()=>vi.unstubAllGlobals());

describe('application shell',()=>{
  it('uses TokenScope as the browser tab title',()=>{
    const html=readFileSync('index.html','utf8');
    const document=new DOMParser().parseFromString(html,'text/html');
    expect(document.title).toBe('TokenScope');
  });

  it('renders the dashboard without the unused sidebar navigation',()=>{
    vi.stubGlobal('localStorage',{getItem:()=>null,setItem:()=>{},removeItem:()=>{},clear:()=>{}});
    const html=renderToStaticMarkup(<App/>);
    const document=new DOMParser().parseFromString(html,'text/html');
    expect(document.querySelector('aside')).toBeNull();
    expect(document.querySelector('main')).not.toBeNull();
    expect(document.body.textContent).not.toContain('WORKSPACE');
  });
});
