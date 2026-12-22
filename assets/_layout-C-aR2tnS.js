import{j as t,r as n,u as I,a as w,s as R,b as $,c as F,d as G,P as j,G as O,S as x,T as p,e as H,f as l,g as V,H as y,D as v,t as q,L as K,O as U}from"./index-3f5GNUBF.js";const Y=({icon:e,selected:s=!1,disabled:o=!1,onClick:a})=>t.jsxs("div",{onClick:o||s?void 0:a,className:["flex items-center justify-center p-8 rounded-lg h-32 text-center leading-none cursor-pointer","hover:opacity-90 hover:transition-transform hover:duration-100 hover:ease-in-out","[&_svg]:m-0 [&_svg]:p-0 [&_svg]:w-16 [&_svg]:h-16 [&_svg]:block [&_svg]:leading-none [&_svg]:align-middle",s?"bg-[var(--fill-active)] cursor-default [&_svg_path]:fill-[var(--fill-background)]":"bg-[var(--tint-medium)] [&_svg_path]:fill-[var(--fill-active)]",o?"cursor-default [&_svg_path]:opacity-30":""].join(" "),children:[e," ",t.jsx("span",{className:"font-inter font-semibold text-[14px] leading-[20px] m-0 whitespace-nowrap",children:"Back"})]}),T=()=>{const[e,s]=n.useState(!1);return n.useEffect(()=>{const o=()=>s(window.scrollY>0);return o(),window.addEventListener("scroll",o,{passive:!0}),()=>{window.removeEventListener("scroll",o)}},[]),{scrolled:e}},Z=["/","about","contact"],J=()=>{const e=I(),{pathname:s}=w(),{scrolled:o}=T(),a=n.useMemo(()=>Z.includes(s||""),[s]);n.useEffect(()=>{e(R({isTitleVisible:!a&&o}))},[e,a,o])},N="theme",C=e=>e==="light"||e==="dark",g=new Set,Q=()=>{try{const e=window.localStorage.getItem(N);return C(e)?e:null}catch{return null}},X=()=>{try{return window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}catch{return"light"}},ee=()=>Q()??X(),te=e=>{try{window.localStorage.setItem(N,e)}catch{}},k=()=>{const e=document.documentElement.getAttribute("data-theme");return C(e)?e:ee()},se=e=>{const s=document.documentElement;s.setAttribute("data-theme",e),s.style.colorScheme=e,g.forEach(o=>o())},oe=e=>(g.add(e),()=>{g.delete(e)}),ae=()=>{const e=n.useSyncExternalStore(oe,k),s=n.useCallback(a=>{se(a),te(a)},[]),o=n.useCallback(()=>{s(k()==="dark"?"light":"dark")},[s]);return{theme:e,isDark:e==="dark",setTheme:s,toggleTheme:o}},ne=({pathname:e})=>{const{scrolled:s}=T(),o=$(),{isTitleVisible:a,title:i}=F(u=>u.pageTitle,G),r=()=>{o.navigate({to:"/"})},d=()=>window.history.back(),c=()=>window.history.forward();return t.jsx("div",{className:"w-full transition-colors duration-300",style:s?{backgroundColor:"var(--tint-strong)",backdropFilter:"blur(12px)"}:void 0,children:t.jsx(j,{children:t.jsx(O,{children:t.jsxs("nav",{className:"w-full flex items-center justify-between py-8 h-64 gap-16",children:[t.jsx(A,{className:"text-[20px]"}),t.jsxs("div",{className:l("flex gap-16 shrink-0",{hidden:S(e)}),children:[t.jsx(Y,{icon:t.jsx(x,{}),onClick:r}),t.jsx("span",{className:"invisible hidden",children:t.jsx(p,{icon:t.jsx(x,{}),onClick:d})}),t.jsx("span",{className:"invisible hidden",children:t.jsx(p,{icon:t.jsx(H,{}),onClick:c})})]}),a?t.jsx("div",{className:"min-w-0 bg-[var(--tint-medium)] px-32 py-8 rounded-lg inline-flex items-center justify-center h-32 w-full text-center",children:t.jsx(V,{linesToShow:1,as:"h1",variant:"heading5",text:i||""})}):t.jsx("div",{className:"flex min-w-0 flex-1 justify-center overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",children:t.jsx(y,{})}),t.jsx("div",{className:"shrink-0",children:t.jsx(L,{})})]})})})})},re=({pathname:e})=>{const s=()=>window.history.back();return t.jsxs("nav",{"aria-label":"Main",className:"flex flex-wrap w-full relative px-8 py-8 items-center gap-8 m8:flex-nowrap backdrop-blur-[12px] bg-[var(--tint-strong)]",children:[t.jsx("div",{className:l("flex shrink-0",S(e)&&"hidden"),children:t.jsx(p,{label:"Back",icon:t.jsx(x,{}),onClick:s,className:"w-32 h-32 [&_svg]:w-16 [&_svg]:h-16"})}),t.jsx(A,{className:"text-[18px]"}),t.jsx("div",{className:"order-last flex min-w-0 basis-full items-center justify-center h-32 m8:order-none m8:flex-1 m8:basis-0",children:t.jsx(y,{})}),t.jsx(L,{className:"ml-auto"})]})},ie=()=>{const{pathname:e}=w();return t.jsxs("div",{className:"sticky top-0 w-full z-50 lg:z-40",children:[t.jsx(v,{desktop:!0,children:t.jsx(ne,{pathname:e})}),t.jsx(v,{phone:!0,tablet:!0,children:t.jsx(re,{pathname:e})})]})},S=e=>q.some(s=>s.value===e),le=({children:e})=>(J(),t.jsx("div",{"data-testid":"global-layout",className:"flex flex-col min-h-screen bg-background text-text",children:t.jsxs("div",{"data-testid":"page-content",className:"page-content m-0 relative w-full overflow-x-clip",children:[t.jsx(ie,{}),t.jsx(j,{className:"global-grid",children:e})]})}));/**
 * @license lucide-react v1.7.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _=(...e)=>e.filter((s,o,a)=>!!s&&s.trim()!==""&&a.indexOf(s)===o).join(" ").trim();/**
 * @license lucide-react v1.7.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ce=e=>e.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase();/**
 * @license lucide-react v1.7.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const de=e=>e.replace(/^([A-Z])|[\s-_]+(\w)/g,(s,o,a)=>a?a.toUpperCase():o.toLowerCase());/**
 * @license lucide-react v1.7.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const b=e=>{const s=de(e);return s.charAt(0).toUpperCase()+s.slice(1)};/**
 * @license lucide-react v1.7.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var m={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v1.7.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ue=e=>{for(const s in e)if(s.startsWith("aria-")||s==="role"||s==="title")return!0;return!1},he=n.createContext({}),me=()=>n.useContext(he),xe=n.forwardRef(({color:e,size:s,strokeWidth:o,absoluteStrokeWidth:a,className:i="",children:r,iconNode:d,...c},u)=>{const{size:h=24,strokeWidth:f=2,absoluteStrokeWidth:M=!1,color:W="currentColor",className:B=""}=me()??{},z=a??M?Number(o??f)*24/Number(s??h):o??f;return n.createElement("svg",{ref:u,...m,width:s??h??m.width,height:s??h??m.height,stroke:e??W,strokeWidth:z,className:_("lucide",B,i),...!r&&!ue(c)&&{"aria-hidden":"true"},...c},[...d.map(([D,P])=>n.createElement(D,P)),...Array.isArray(r)?r:[r]])});/**
 * @license lucide-react v1.7.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const E=(e,s)=>{const o=n.forwardRef(({className:a,...i},r)=>n.createElement(xe,{ref:r,iconNode:s,className:_(`lucide-${ce(b(e))}`,`lucide-${e}`,a),...i}));return o.displayName=b(e),o};/**
 * @license lucide-react v1.7.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pe=[["path",{d:"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401",key:"kfwtm"}]],ge=E("moon",pe);/**
 * @license lucide-react v1.7.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fe=[["circle",{cx:"12",cy:"12",r:"4",key:"4exip2"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M12 20v2",key:"1lh1kg"}],["path",{d:"m4.93 4.93 1.41 1.41",key:"149t6j"}],["path",{d:"m17.66 17.66 1.41 1.41",key:"ptbguv"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"m6.34 17.66-1.41 1.41",key:"1m8zz5"}],["path",{d:"m19.07 4.93-1.41 1.41",key:"1shlcs"}]],ve=E("sun",fe),L=({className:e})=>{const{isDark:s,toggleTheme:o}=ae();return t.jsx("button",{type:"button",role:"switch","aria-checked":s,"aria-label":s?"Toggle light mode":"Toggle dark mode",onClick:o,className:l("relative inline-flex h-[28px] w-[52px] shrink-0 cursor-pointer items-center rounded-full border p-[3px] transition-colors duration-200","focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-active",s?"border-active bg-active":"border-subtle bg-surface",e),children:t.jsx("span",{"aria-hidden":"true",className:l("flex h-[20px] w-[20px] items-center justify-center rounded-full transition-transform duration-200",s?"translate-x-[24px] bg-background text-active":"translate-x-0 bg-subtle text-background"),children:s?t.jsx(ge,{size:12,strokeWidth:2.5}):t.jsx(ve,{size:12,strokeWidth:2.5})})})},A=({className:e})=>t.jsx(K,{to:"/","aria-label":"Francis Lamayo — home",className:l("shrink-0 whitespace-nowrap no-underline font-jost font-extrabold leading-none text-text",e),children:"Francis Lamayo"});function be(){return t.jsx(le,{children:t.jsx(U,{})})}export{be as component};
