import{D as e}from"./index-DNmHN3xn.js";const s={title:"Prerendering a React App for GitHub Pages",description:"How a short build script gives a Vite and TanStack Router site full HTML pages on GitHub Pages, with the code and five problems to watch for.",image:"/images/prerendering-a-react-app-for-github-pages-930.webp",tags:["react","vite","tanstack-router","prerendering","github-pages"]},n=[{id:"why-the-empty-page-matters",text:"Why the empty page matters"},{id:"render-a-route-to-a-string",text:"Render a route to a string"},{id:"write-one-file-per-route",text:"Write one file per route"},{id:"let-react-take-over",text:"Let React take over"},{id:"five-problems-to-watch-for",text:"Five problems to watch for"},{id:"check-it-without-a-browser",text:"Check it without a browser"},{id:"when-not-to-do-this",text:"When not to do this"}],l=6,c=function(t){return Object.keys(t).forEach(function(r){t[r]}),e.createElement("div",{className:"mx-auto w-full min-w-0 max-w-[680px] font-inter font-normal text-[17px] leading-[1.7] l6:text-[18px] l6:leading-[1.75] break-words [&>*+*]:mt-24 [&>h2]:mt-48 l6:[&>h2]:mt-56 [&>h3]:mt-40 [&>h2+*]:mt-12 [&>h3+*]:mt-12 [&>h2+h3]:mt-12 [&>hr]:my-40 [&>hr+h2]:mt-0 [&>hr+h3]:mt-0 l6:[&>hr+h2]:mt-0 [&>*:first-child]:mt-0"},e.createElement("p",null,"This site has had a prerender script since October 2026. It wrote one HTML file per route, each with its own title, description and social tags. It looked finished, but the body of every page was this:"),e.createElement("pre",{tabIndex:"0",className:"bg-surface text-text border border-border p-16 rounded-lg overflow-x-auto max-w-full min-w-0 font-mono text-sm leading-relaxed [&_code]:whitespace-pre"},e.createElement("code",{className:"whitespace-pre-wrap break-words",dangerouslySetInnerHTML:{__html:`&lt;div id=&quot;root&quot;&gt;&lt;/div&gt;
`}})),e.createElement("p",null,"The script filled in the ",e.createElement("code",{className:"whitespace-pre-wrap break-words",dangerouslySetInnerHTML:{__html:"&lt;head&gt;"}})," and left the content out. Every article appeared only after JavaScript had downloaded and run. In December I fixed that without changing framework or host. This post covers how it works and the problems to watch for. The code runs on React 18, Vite 6 and TanStack Router 1."),e.createElement("h2",{id:"why-the-empty-page-matters",className:"font-jost font-semibold text-active text-[24px] l6:text-[28px] leading-[1.3] text-balance scroll-mt-112 l6:scroll-mt-88"},"Why the empty page matters"),e.createElement("p",null,"Google Search does run JavaScript, but ",e.createElement("a",{href:"https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics",className:"underline underline-offset-2"},"its own documentation")," still recommends server-side rendering or prerendering, because it is faster for users and crawlers and because not all bots can run JavaScript."),e.createElement("p",null,"GitHub Pages ",e.createElement("a",{href:"https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages",className:"underline underline-offset-2"},"serves static files"),", so there is no server to render each request. That is fine for a portfolio. Its content changes only when I release, so the build can render every page once."),e.createElement("p",null,"TanStack Start was the obvious alternative. When I checked, its current version needed Vite 8 and this site was on Vite 6. Upgrading the whole build to fill in 23 pages was a poor trade, and TanStack Router can already ",e.createElement("a",{href:"https://tanstack.com/router/latest/docs/framework/react/guide/ssr",className:"underline underline-offset-2"},"render on the server by itself"),". Its docs call the server rendering APIs experimental, so pin your version and test the result."),e.createElement("h2",{id:"render-a-route-to-a-string",className:"font-jost font-semibold text-active text-[24px] l6:text-[28px] leading-[1.3] text-balance scroll-mt-112 l6:scroll-mt-88"},"Render a route to a string"),e.createElement("p",null,"The first piece is a server entry. It takes a path, loads that route and returns HTML."),e.createElement("pre",{tabIndex:"0",className:"bg-surface text-text border border-border p-16 rounded-lg overflow-x-auto max-w-full min-w-0 font-mono text-sm leading-relaxed [&_code]:whitespace-pre"},e.createElement("code",{className:"whitespace-pre-wrap break-words",dangerouslySetInnerHTML:{__html:`// src/entry-server.tsx
import { renderToString } from &apos;react-dom/server&apos;
import { createMemoryHistory } from &apos;@tanstack/react-router&apos;
import { createApp, createAppRouter } from &apos;./mount&apos;

export const render = async (path: string) =&gt; {
  const router = createAppRouter({
    history: createMemoryHistory({ initialEntries: [path] }),
    isServer: true,
  })
  await router.load()

  const failed = router.state.matches.find((match) =&gt; match.status !== &apos;success&apos;)
  if (failed) throw new Error(\`\${path}: \${failed.routeId} ended as &quot;\${failed.status}&quot;\`)

  const html = renderToString(createApp(router))
  if (html.includes(&apos;&lt;!--$!--&gt;&apos;)) throw new Error(\`\${path}: part of the page did not render\`)
  return html
}
`}})),e.createElement("p",null,"The two checks stop a broken page from being deployed as a success. The first catches a route that failed to load, which the router records in its state. The second catches a component that suspended: ",e.createElement("code",{className:"whitespace-pre-wrap break-words",dangerouslySetInnerHTML:{__html:"renderToString"}})," ",e.createElement("a",{href:"https://react.dev/reference/react-dom/server/renderToString",className:"underline underline-offset-2"},"sends the fallback")," instead of waiting, and React 18 marks the spot with ",e.createElement("code",{className:"whitespace-pre-wrap break-words",dangerouslySetInnerHTML:{__html:"&lt;!--$!--&gt;"}}),". That marker is a React internal, so check it again when you upgrade."),e.createElement("h2",{id:"write-one-file-per-route",className:"font-jost font-semibold text-active text-[24px] l6:text-[28px] leading-[1.3] text-balance scroll-mt-112 l6:scroll-mt-88"},"Write one file per route"),e.createElement("p",null,"The second piece runs after ",e.createElement("code",{className:"whitespace-pre-wrap break-words",dangerouslySetInnerHTML:{__html:"vite build"}}),". Vite ",e.createElement("a",{href:"https://vite.dev/guide/ssr",className:"underline underline-offset-2"},"builds the server entry"),", Node imports it, and each result goes into a copy of ",e.createElement("code",{className:"whitespace-pre-wrap break-words",dangerouslySetInnerHTML:{__html:"index.html"}}),"."),e.createElement("pre",{tabIndex:"0",className:"bg-surface text-text border border-border p-16 rounded-lg overflow-x-auto max-w-full min-w-0 font-mono text-sm leading-relaxed [&_code]:whitespace-pre"},e.createElement("code",{className:"whitespace-pre-wrap break-words",dangerouslySetInnerHTML:{__html:`// scripts/prerender.mjs
import { mkdirSync, readFileSync, writeFileSync } from &apos;node:fs&apos;
import { dirname, join, resolve } from &apos;node:path&apos;
import { pathToFileURL } from &apos;node:url&apos;
import { build } from &apos;vite&apos;

const routes = [&apos;/&apos;, &apos;/about&apos;, &apos;/contact&apos;]
const dist = resolve(&apos;dist&apos;)
const serverDist = resolve(&apos;dist-ssr&apos;)
const EMPTY_ROOT = &apos;&lt;div id=&quot;root&quot;&gt;&lt;/div&gt;&apos;

// Read the template before anything overwrites dist/index.html.
const template = readFileSync(join(dist, &apos;index.html&apos;), &apos;utf8&apos;)
if (!template.includes(EMPTY_ROOT)) throw new Error(\`dist/index.html has no \${EMPTY_ROOT}\`)

await build({
  build: {
    ssr: &apos;src/entry-server.tsx&apos;,
    outDir: serverDist,
    emptyOutDir: true,
    copyPublicDir: false,
    rollupOptions: { output: { inlineDynamicImports: true } },
  },
})

// Set before React loads, which picks its production or development build from it.
process.env.NODE_ENV = &apos;production&apos;
const { render } = await import(pathToFileURL(join(serverDist, &apos;entry-server.js&apos;)).href)

const write = (path, html) =&gt; {
  const file = join(dist, path)
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, html)
}

for (const path of routes) {
  const body = await render(path)
  const html = template.replace(
    EMPTY_ROOT,
    () =&gt; \`&lt;div id=&quot;root&quot; data-prerendered=&quot;\${path}&quot;&gt;\${body}&lt;/div&gt;\`,
  )
  write(path === &apos;/&apos; ? &apos;index.html&apos; : \`\${path.slice(1)}.html\`, html)
}

write(&apos;404.html&apos;, template)
`}})),e.createElement("p",null,"Then add it to the build in ",e.createElement("code",{className:"whitespace-pre-wrap break-words",dangerouslySetInnerHTML:{__html:"package.json"}}),":"),e.createElement("pre",{tabIndex:"0",className:"bg-surface text-text border border-border p-16 rounded-lg overflow-x-auto max-w-full min-w-0 font-mono text-sm leading-relaxed [&_code]:whitespace-pre"},e.createElement("code",{className:"whitespace-pre-wrap break-words",dangerouslySetInnerHTML:{__html:`&quot;build&quot;: &quot;tsc -b &amp;&amp; vite build &amp;&amp; node scripts/prerender.mjs&quot;
`}})),e.createElement("p",null,"This is a cut-down version. The script behind this site also reads the post list from Markdown, fills in the ",e.createElement("code",{className:"whitespace-pre-wrap break-words",dangerouslySetInnerHTML:{__html:"&lt;head&gt;"}}),", and writes the sitemap and RSS feed."),e.createElement("h2",{id:"let-react-take-over",className:"font-jost font-semibold text-active text-[24px] l6:text-[28px] leading-[1.3] text-balance scroll-mt-112 l6:scroll-mt-88"},"Let React take over"),e.createElement("p",null,"The browser now receives real HTML, so React should attach to it rather than draw it again. That is the job of ",e.createElement("code",{className:"whitespace-pre-wrap break-words",dangerouslySetInnerHTML:{__html:"hydrateRoot"}}),", which expects the first render to be ",e.createElement("a",{href:"https://react.dev/reference/react-dom/client/hydrateRoot",className:"underline underline-offset-2"},"identical to the server's HTML"),"."),e.createElement("pre",{tabIndex:"0",className:"bg-surface text-text border border-border p-16 rounded-lg overflow-x-auto max-w-full min-w-0 font-mono text-sm leading-relaxed [&_code]:whitespace-pre"},e.createElement("code",{className:"whitespace-pre-wrap break-words",dangerouslySetInnerHTML:{__html:`// src/mount.tsx
import { StrictMode } from &apos;react&apos;
import { createRoot, hydrateRoot } from &apos;react-dom/client&apos;
import { createRouter, RouterProvider, type RouterHistory } from &apos;@tanstack/react-router&apos;
import { routeTree } from &apos;./routeTree.gen&apos;

export const createAppRouter = (
  options: { history?: RouterHistory; isServer?: boolean } = {},
) =&gt; createRouter({ routeTree, ...options })

type AppRouter = ReturnType&lt;typeof createAppRouter&gt;

export const createApp = (router: AppRouter) =&gt; (
  &lt;StrictMode&gt;
    &lt;RouterProvider router={router} /&gt;
  &lt;/StrictMode&gt;
)

export const mountApp = async (container: HTMLElement, router = createAppRouter()) =&gt; {
  // The router drops a trailing slash after the first render, which would not match the HTML.
  const { pathname, search, hash } = router.history.location
  const path = pathname.replace(/(.)\\/+$/, &apos;$1&apos;)
  if (path !== pathname) router.history.replace(path + search + hash)

  // Load the route first, so the first render has its content.
  await router.load()

  if (container.dataset.prerendered === path) {
    router.ssr = { manifest: undefined }
    return hydrateRoot(container, createApp(router))
  }

  container.replaceChildren()
  const root = createRoot(container)
  root.render(createApp(router))
  return root
}
`}})),e.createElement("p",null,"Your ",e.createElement("code",{className:"whitespace-pre-wrap break-words",dangerouslySetInnerHTML:{__html:"main.tsx"}})," then only has to call ",e.createElement("code",{className:"whitespace-pre-wrap break-words",dangerouslySetInnerHTML:{__html:"mountApp(document.getElementById(&apos;root&apos;)!)"}}),"."),e.createElement("p",null,"The ",e.createElement("code",{className:"whitespace-pre-wrap break-words",dangerouslySetInnerHTML:{__html:"data-prerendered"}})," attribute records which address the HTML was built for. If it matches, React hydrates. If it does not, as on the dev server or an unknown address, React starts from an empty container."),e.createElement("h2",{id:"five-problems-to-watch-for",className:"font-jost font-semibold text-active text-[24px] l6:text-[28px] leading-[1.3] text-balance scroll-mt-112 l6:scroll-mt-88"},"Five problems to watch for"),e.createElement("h3",{className:"font-jost font-semibold text-active text-[20px] l6:text-[22px] leading-[1.35] text-balance scroll-mt-112 l6:scroll-mt-88"},"A wrapper that hides everything"),e.createElement("p",null,"My root route was wrapped in a ",e.createElement("code",{className:"whitespace-pre-wrap break-words",dangerouslySetInnerHTML:{__html:"NoSSR"}})," component that returned ",e.createElement("code",{className:"whitespace-pre-wrap break-words",dangerouslySetInnerHTML:{__html:"null"}})," until its first effect ran. Effects do not run in ",e.createElement("code",{className:"whitespace-pre-wrap break-words",dangerouslySetInnerHTML:{__html:"renderToString"}}),", so every page would have come out empty. I deleted the wrapper. Search your own project for this pattern first."),e.createElement("h3",{className:"font-jost font-semibold text-active text-[20px] l6:text-[22px] leading-[1.35] text-balance scroll-mt-112 l6:scroll-mt-88"},"The theme"),e.createElement("p",null,"The build cannot know whether a visitor prefers dark mode. A small inline script in the ",e.createElement("code",{className:"whitespace-pre-wrap break-words",dangerouslySetInnerHTML:{__html:"&lt;head&gt;"}})," sets ",e.createElement("code",{className:"whitespace-pre-wrap break-words",dangerouslySetInnerHTML:{__html:"data-theme"}})," before the first paint, and CSS positions the theme switch from that attribute. In React, ",e.createElement("code",{className:"whitespace-pre-wrap break-words",dangerouslySetInnerHTML:{__html:"useSyncExternalStore"}})," gets a third argument, a server value of ",e.createElement("code",{className:"whitespace-pre-wrap break-words",dangerouslySetInnerHTML:{__html:"light"}}),", so hydration starts from the same state as the HTML."),e.createElement("h3",{className:"font-jost font-semibold text-active text-[20px] l6:text-[22px] leading-[1.35] text-balance scroll-mt-112 l6:scroll-mt-88"},"The router's own Suspense boundary"),e.createElement("p",null,"TanStack Router leaves out one Suspense boundary on the server and expects the client to do the same, but only when ",e.createElement("code",{className:"whitespace-pre-wrap break-words",dangerouslySetInnerHTML:{__html:"router.ssr"}})," is set. Its ",e.createElement("code",{className:"whitespace-pre-wrap break-words",dangerouslySetInnerHTML:{__html:"RouterClient"}})," component normally handles that. It needs loader data that can be turned into JSON, and my loaders return components, so I set the property by hand. Of everything here, I would check this line first after a router upgrade."),e.createElement("h3",{className:"font-jost font-semibold text-active text-[20px] l6:text-[22px] leading-[1.35] text-balance scroll-mt-112 l6:scroll-mt-88"},"Dollar signs in articles"),e.createElement("p",null,e.createElement("code",{className:"whitespace-pre-wrap break-words",dangerouslySetInnerHTML:{__html:"String.replace"}})," ",e.createElement("a",{href:"https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/replace",className:"underline underline-offset-2"},"treats ",e.createElement("code",{className:"whitespace-pre-wrap break-words",dangerouslySetInnerHTML:{__html:"$&amp;"}})," and ",e.createElement("code",{className:"whitespace-pre-wrap break-words",dangerouslySetInnerHTML:{__html:"$$"}})," as special patterns")," in a replacement string, so a post that contains them could corrupt its own page. This post would have. Passing a function, as the script does, avoids it."),e.createElement("h3",{className:"font-jost font-semibold text-active text-[20px] l6:text-[22px] leading-[1.35] text-balance scroll-mt-112 l6:scroll-mt-88"},"Unknown addresses"),e.createElement("p",null,"GitHub Pages lets you supply ",e.createElement("a",{href:"https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-custom-404-page-for-your-github-pages-site",className:"underline underline-offset-2"},"a custom 404 page"),". Mine used to redirect to ",e.createElement("code",{className:"whitespace-pre-wrap break-words",dangerouslySetInnerHTML:{__html:"/?p="}})," plus the path so the router could handle it. With a prerendered home page, visitors would have seen Home flash before the error. Now ",e.createElement("code",{className:"whitespace-pre-wrap break-words",dangerouslySetInnerHTML:{__html:"404.html"}})," is the empty app shell, and the router shows its not-found view at the original address."),e.createElement("h2",{id:"check-it-without-a-browser",className:"font-jost font-semibold text-active text-[24px] l6:text-[28px] leading-[1.3] text-balance scroll-mt-112 l6:scroll-mt-88"},"Check it without a browser"),e.createElement("p",null,"A browser runs your JavaScript, so it hides the problem you are fixing. Use ",e.createElement("code",{className:"whitespace-pre-wrap break-words",dangerouslySetInnerHTML:{__html:"curl"}}),":"),e.createElement("pre",{tabIndex:"0",className:"bg-surface text-text border border-border p-16 rounded-lg overflow-x-auto max-w-full min-w-0 font-mono text-sm leading-relaxed [&_code]:whitespace-pre"},e.createElement("code",{className:"whitespace-pre-wrap break-words",dangerouslySetInnerHTML:{__html:`curl -s https://danswater.github.io/about | grep -c &quot;Building for the User&quot;
curl -s -o /dev/null -w &quot;%{http_code}\\n&quot; https://danswater.github.io/no-such-page
`}})),e.createElement("p",null,"The first command should print ",e.createElement("code",{className:"whitespace-pre-wrap break-words",dangerouslySetInnerHTML:{__html:"1"}})," or more, because that heading is now in the HTML. The second should print ",e.createElement("code",{className:"whitespace-pre-wrap break-words",dangerouslySetInnerHTML:{__html:"404"}}),", so crawlers can tell a missing page from a real one."),e.createElement("p",null,"Hydration needs its own test. Mine renders a page, mounts it, and asserts that ",e.createElement("code",{className:"whitespace-pre-wrap break-words",dangerouslySetInnerHTML:{__html:"console.error"}})," was never called and that the first DOM node is still the same object. The second assertion catches a quiet failure: if React throws the HTML away and starts again, the page still looks right."),e.createElement("h2",{id:"when-not-to-do-this",className:"font-jost font-semibold text-active text-[24px] l6:text-[28px] leading-[1.3] text-balance scroll-mt-112 l6:scroll-mt-88"},"When not to do this"),e.createElement("p",null,"This works because my pages are the same for everyone and there are only a few dozen of them. If your pages depend on who is signed in, or must change between releases, build-time HTML is not enough. If you are starting a new content site, pick a framework that prerenders for you."),e.createElement("p",null,"But if you already have a working React app on a static host, you may not need to migrate it. You need a server entry, a build script and a careful ",e.createElement("code",{className:"whitespace-pre-wrap break-words",dangerouslySetInnerHTML:{__html:"mountApp"}})," function."))};export{c as ReactComponent,s as attributes,l as readingMinutes,n as sections};
