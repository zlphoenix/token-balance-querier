export function resolveHost(value,fallback){
  return typeof value==='string'&&value.trim()?value.trim():fallback;
}
