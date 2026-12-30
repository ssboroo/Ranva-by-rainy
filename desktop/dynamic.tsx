import React, { lazy, Suspense } from 'react'
export default function dynamic(load,options={}) {
  const View=lazy(async()=>{const m=await load();return {default:m.default||m}})
  return function LocalComponent(props){
    return <Suspense fallback={options.loading?.()??null}><View {...props}/></Suspense>
  }
}
