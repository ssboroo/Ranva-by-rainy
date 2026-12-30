declare global {
  interface Window {
    ranvaHome?: () => Promise<void>
    ranvaOpen?: (doc: import('@/lib/types').DesignRecord) => Promise<void>
    ranvaMedia?: (id:string) => string
  }
}
export const desktop = process.env.NEXT_PUBLIC_RANVA_DESKTOP === '1'
export function librarySource(id:string) {
  return desktop ? (window.ranvaMedia?.(id) ?? '') : '/api/media/'+id
}
