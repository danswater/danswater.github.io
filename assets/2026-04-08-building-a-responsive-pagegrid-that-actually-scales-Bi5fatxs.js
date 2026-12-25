import{Q as e}from"./index-D8SEie6x.js";const n={title:"Building a Responsive Page Grid That Actually Scales",description:"Building a Responsive Page Grid That Actually Scales",image:"/images/building-a-responsive-pagegrid-that-actually-scales.webp",tags:["css","grid"]},o=function(t){return Object.keys(t).forEach(function(a){t[a]}),e.createElement("div",{className:"flex flex-col gap-8 min-w-0 w-full"},e.createElement("h1",{className:"font-jost font-semibold text-[28px] whitespace-pre-wrap break-words my-16"},"Building a Responsive Page Grid That Actually Scales"),e.createElement("p",{className:"font-jost text-[16px] font-normal whitespace-pre-wrap break-words mb-16"},"Most responsive grid systems stop at three breakpoints — mobile, tablet, desktop. That works fine for simple layouts, but once you're building a design system that needs to support a wide range of screen sizes with precise column control, three breakpoints isn't enough."),e.createElement("p",{className:"font-jost text-[16px] font-normal whitespace-pre-wrap break-words mb-16"},"This post walks through a pattern for building a ",e.createElement("code",{className:"whitespace-pre",dangerouslySetInnerHTML:{__html:"PageGrid"}})," component that supports granular, named breakpoints and adapts its column count at each one — without being tied to any specific styling library."),e.createElement("hr",{className:"mb-8"}),e.createElement("h2",{className:"font-jost font-semibold text-[24px] whitespace-pre-wrap break-words mb-8"},"The Core Idea: Named Breakpoints with Column Counts"),e.createElement("p",{className:"font-jost text-[16px] font-normal whitespace-pre-wrap break-words mb-16"},"Instead of the typical ",e.createElement("code",{className:"whitespace-pre",dangerouslySetInnerHTML:{__html:"sm / md / lg"}})," trio, this approach defines breakpoints by their column count. The name tells you exactly what the grid looks like at that size:"),e.createElement("pre",{className:"font-jost mb-16 bg-slate-900 text-slate-50 p-8 rounded-lg overflow-x-auto max-w-full min-w-0 font-mono text-sm leading-relaxed"},e.createElement("code",{className:"whitespace-pre",dangerouslySetInnerHTML:{__html:`const PAGE_GRID_COLUMNS = {
  s4: 4,   // small &#x2014; 4 columns
  m8: 8,   // medium &#x2014; 8 columns
  l6: 6,   // large, narrow variant &#x2014; 6 columns
  l8: 8,   // large &#x2014; 8 columns
  l10: 10, // large &#x2014; 10 columns
  l12: 12, // large &#x2014; 12 columns
  l14: 14, // large &#x2014; 14 columns
  l16: 16, // large &#x2014; 16 columns
  lMax: 16 // max width &#x2014; capped at 16 columns
};
`}})),e.createElement("p",{className:"font-jost text-[16px] font-normal whitespace-pre-wrap break-words mb-16"},"This is a ",e.createElement("code",{className:"whitespace-pre",dangerouslySetInnerHTML:{__html:"ResponsiveSize"}})," config object. The naming convention (",e.createElement("code",{className:"whitespace-pre",dangerouslySetInnerHTML:{__html:"s4"}}),", ",e.createElement("code",{className:"whitespace-pre",dangerouslySetInnerHTML:{__html:"m8"}}),", ",e.createElement("code",{className:"whitespace-pre",dangerouslySetInnerHTML:{__html:"l12"}}),", etc.) encodes both the size tier and the column count, making it self-documenting."),e.createElement("hr",{className:"mb-8"}),e.createElement("h2",{className:"font-jost font-semibold text-[24px] whitespace-pre-wrap break-words mb-8"},"The Component Structure"),e.createElement("p",{className:"font-jost text-[16px] font-normal whitespace-pre-wrap break-words mb-16"},"The component renders two nested elements:"),e.createElement("pre",{className:"font-jost mb-16 bg-slate-900 text-slate-50 p-8 rounded-lg overflow-x-auto max-w-full min-w-0 font-mono text-sm leading-relaxed"},e.createElement("code",{className:"whitespace-pre",dangerouslySetInnerHTML:{__html:`&lt;div style=&quot;display: flex; width: 100%;&quot;&gt;        &lt;!-- full-width flex wrapper --&gt;
  &lt;div style=&quot;display: grid; ...&quot;&gt;               &lt;!-- the actual CSS grid --&gt;
    {children}
  &lt;/div&gt;
&lt;/div&gt;
`}})),e.createElement("p",{className:"font-jost text-[16px] font-normal whitespace-pre-wrap break-words mb-16"},"The outer wrapper is a simple full-width flex container. Its job is to stretch the grid to fill the viewport. The inner div is where all the grid logic lives."),e.createElement("hr",{className:"mb-8"}),e.createElement("h2",{className:"font-jost font-semibold text-[24px] whitespace-pre-wrap break-words mb-8"},"Deriving CSS from the Config"),e.createElement("p",{className:"font-jost text-[16px] font-normal whitespace-pre-wrap break-words mb-16"},"The column config drives four separate style concerns, each handled by a dedicated utility function:"),e.createElement("p",{className:"font-jost text-[16px] font-normal whitespace-pre-wrap break-words mb-16"},e.createElement("strong",null,"1. ",e.createElement("code",{className:"whitespace-pre",dangerouslySetInnerHTML:{__html:"grid-template-columns"}}))),e.createElement("p",{className:"font-jost text-[16px] font-normal whitespace-pre-wrap break-words mb-16"},"Sets how many equal columns the grid has at each breakpoint:"),e.createElement("pre",{className:"font-jost mb-16 bg-slate-900 text-slate-50 p-8 rounded-lg overflow-x-auto max-w-full min-w-0 font-mono text-sm leading-relaxed"},e.createElement("code",{className:"whitespace-pre",dangerouslySetInnerHTML:{__html:`/* s4 breakpoint */
grid-template-columns: repeat(4, 1fr);

/* m8 breakpoint */
grid-template-columns: repeat(8, 1fr);

/* l12 breakpoint */
grid-template-columns: repeat(12, 1fr);
`}})),e.createElement("p",{className:"font-jost text-[16px] font-normal whitespace-pre-wrap break-words mb-16"},e.createElement("strong",null,"2. ",e.createElement("code",{className:"whitespace-pre",dangerouslySetInnerHTML:{__html:"grid-column"}})," span")),e.createElement("p",{className:"font-jost text-[16px] font-normal whitespace-pre-wrap break-words mb-16"},"Controls how many columns the grid container itself spans within a parent grid (useful when ",e.createElement("code",{className:"whitespace-pre",dangerouslySetInnerHTML:{__html:"PageGrid"}})," is nested):"),e.createElement("pre",{className:"font-jost mb-16 bg-slate-900 text-slate-50 p-8 rounded-lg overflow-x-auto max-w-full min-w-0 font-mono text-sm leading-relaxed"},e.createElement("code",{className:"whitespace-pre",dangerouslySetInnerHTML:{__html:`grid-column: span 4;   /* s4 */
grid-column: span 8;   /* m8 */
grid-column: span 16;  /* lMax */
`}})),e.createElement("p",{className:"font-jost text-[16px] font-normal whitespace-pre-wrap break-words mb-16"},e.createElement("strong",null,"3. Column gaps")),e.createElement("p",{className:"font-jost text-[16px] font-normal whitespace-pre-wrap break-words mb-16"},"The column gap stays consistent within size tiers but increases at larger breakpoints:"),e.createElement("pre",{className:"font-jost mb-16 bg-slate-900 text-slate-50 p-8 rounded-lg overflow-x-auto max-w-full min-w-0 font-mono text-sm leading-relaxed"},e.createElement("code",{className:"whitespace-pre",dangerouslySetInnerHTML:{__html:`/* small/medium */
column-gap: 2rem;  /* 32px */

/* large */
column-gap: 3rem;  /* 48px */
`}})),e.createElement("p",{className:"font-jost text-[16px] font-normal whitespace-pre-wrap break-words mb-16"},e.createElement("strong",null,"4. Horizontal margins")),e.createElement("p",{className:"font-jost text-[16px] font-normal whitespace-pre-wrap break-words mb-16"},"Margins grow with the viewport to maintain comfortable reading widths:"),e.createElement("pre",{className:"font-jost mb-16 bg-slate-900 text-slate-50 p-8 rounded-lg overflow-x-auto max-w-full min-w-0 font-mono text-sm leading-relaxed"},e.createElement("code",{className:"whitespace-pre",dangerouslySetInnerHTML:{__html:`/* s4 */
margin-inline: 1rem;   /* 16px */

/* m8 */
margin-inline: 1.5rem; /* 24px */

/* l6 and above */
margin-inline: 3rem;   /* 48px */
`}})),e.createElement("hr",{className:"mb-8"}),e.createElement("h2",{className:"font-jost font-semibold text-[24px] whitespace-pre-wrap break-words mb-8"},"The Scrollbar Width Problem"),e.createElement("p",{className:"font-jost text-[16px] font-normal whitespace-pre-wrap break-words mb-16"},"Here's a subtle issue that trips up a lot of grid implementations: when a scrollbar appears, it takes up space inside the viewport. If your grid is ",e.createElement("code",{className:"whitespace-pre",dangerouslySetInnerHTML:{__html:"width: 100%"}}),", it'll shift slightly when the scrollbar shows or hides — causing layout jump."),e.createElement("p",{className:"font-jost text-[16px] font-normal whitespace-pre-wrap break-words mb-16"},"The fix is to detect the scrollbar width and subtract it from the grid's max width:"),e.createElement("pre",{className:"font-jost mb-16 bg-slate-900 text-slate-50 p-8 rounded-lg overflow-x-auto max-w-full min-w-0 font-mono text-sm leading-relaxed"},e.createElement("code",{className:"whitespace-pre",dangerouslySetInnerHTML:{__html:`// A hook that measures the scrollbar width
function useScrollbarWidth(): number {
  const [width, setWidth] = useState(0);

  useEffect(() =&gt; {
    const outer = document.createElement(&apos;div&apos;);
    outer.style.visibility = &apos;hidden&apos;;
    outer.style.overflow = &apos;scroll&apos;;
    document.body.appendChild(outer);

    const inner = document.createElement(&apos;div&apos;);
    outer.appendChild(inner);

    setWidth(outer.offsetWidth - inner.offsetWidth);
    document.body.removeChild(outer);
  }, []);

  return width;
}
`}})),e.createElement("p",{className:"font-jost text-[16px] font-normal whitespace-pre-wrap break-words mb-16"},"Then in the component, at the maximum breakpoint, instead of using a percentage width, you inject an inline style hello world:"),e.createElement("pre",{className:"font-jost mb-16 bg-slate-900 text-slate-50 p-8 rounded-lg overflow-x-auto max-w-full min-w-0 font-mono text-sm leading-relaxed"},e.createElement("code",{className:"whitespace-pre",dangerouslySetInnerHTML:{__html:`&lt;div
  style={{
    width: scrollbarWidth ? \`calc(1832px - \${scrollbarWidth}px)\` : undefined
  }}
&gt;
`}})),e.createElement("p",{className:"font-jost text-[16px] font-normal whitespace-pre-wrap break-words mb-16"},e.createElement("code",{className:"whitespace-pre",dangerouslySetInnerHTML:{__html:"1832px"}})," is the max content width for this design system. The grid shrinks by exactly the scrollbar width, so the layout stays stable whether or not a scrollbar is present."),e.createElement("hr",{className:"mb-8"}),e.createElement("h2",{className:"font-jost font-semibold text-[24px] whitespace-pre-wrap break-words mb-8"},"The ",e.createElement("code",{className:"whitespace-pre",dangerouslySetInnerHTML:{__html:"displayOnly"}})," Debug Mode"),e.createElement("p",{className:"font-jost text-[16px] font-normal whitespace-pre-wrap break-words mb-16"},"During development, it's useful to visually confirm which breakpoint is active. A ",e.createElement("code",{className:"whitespace-pre",dangerouslySetInnerHTML:{__html:"displayOnly"}})," prop applies a distinct background color per breakpoint:"),e.createElement("pre",{className:"font-jost mb-16 bg-slate-900 text-slate-50 p-8 rounded-lg overflow-x-auto max-w-full min-w-0 font-mono text-sm leading-relaxed"},e.createElement("code",{className:"whitespace-pre",dangerouslySetInnerHTML:{__html:`&lt;PageGrid displayOnly&gt;
  {/* background changes color as you resize the window */}
&lt;/PageGrid&gt;
`}})),e.createElement("p",{className:"font-jost text-[16px] font-normal whitespace-pre-wrap break-words mb-16"},"Each breakpoint gets its own color — orange for ",e.createElement("code",{className:"whitespace-pre",dangerouslySetInnerHTML:{__html:"s4"}}),", yellow for ",e.createElement("code",{className:"whitespace-pre",dangerouslySetInnerHTML:{__html:"m8"}}),", green for ",e.createElement("code",{className:"whitespace-pre",dangerouslySetInnerHTML:{__html:"l6"}}),", and so on. It's a simple but effective way to verify your breakpoint config is working correctly without reaching for browser devtools."),e.createElement("hr",{className:"mb-8"}),e.createElement("h2",{className:"font-jost font-semibold text-[24px] whitespace-pre-wrap break-words mb-8"},"Putting It Together"),e.createElement("p",{className:"font-jost text-[16px] font-normal whitespace-pre-wrap break-words mb-16"},"The full component is essentially a config-driven CSS grid wrapper:"),e.createElement("pre",{className:"font-jost mb-16 bg-slate-900 text-slate-50 p-8 rounded-lg overflow-x-auto max-w-full min-w-0 font-mono text-sm leading-relaxed"},e.createElement("code",{className:"whitespace-pre",dangerouslySetInnerHTML:{__html:`export const PageGrid = ({ children, displayOnly = false, className = &apos;&apos; }) =&gt; {
  const scrollbarWidth = useScrollbarWidth();

  return (
    &lt;div style={{ display: &apos;flex&apos;, width: &apos;100%&apos; }}&gt;
      &lt;div
        className={buildGridClasses(PAGE_GRID_COLUMNS, { displayOnly, className })}
        style={scrollbarWidth ? { width: \`calc(1832px - \${scrollbarWidth}px)\` } : undefined}
      &gt;
        {children}
      &lt;/div&gt;
    &lt;/div&gt;
  );
};
`}})),e.createElement("p",{className:"font-jost text-[16px] font-normal whitespace-pre-wrap break-words mb-16"},"The ",e.createElement("code",{className:"whitespace-pre",dangerouslySetInnerHTML:{__html:"buildGridClasses"}})," function (or however you generate your styles) takes the column config and produces the appropriate CSS for each breakpoint. The component itself stays clean — it just wires the config to the DOM."),e.createElement("hr",{className:"mb-8"}),e.createElement("h2",{className:"font-jost font-semibold text-[24px] whitespace-pre-wrap break-words mb-8"},"Why This Pattern Works"),e.createElement("p",{className:"font-jost text-[16px] font-normal whitespace-pre-wrap break-words mb-16"},"A few things make this approach solid:"),e.createElement("ul",{className:"list-disc mb-8"},e.createElement("li",{className:"font-inter text-[16px] font-normal whitespace-pre-wrap break-words"},"The column config is a plain data object — easy to read, test, and override per use case"),e.createElement("li",{className:"font-inter text-[16px] font-normal whitespace-pre-wrap break-words"},"Each style concern (template columns, spans, gaps, margins) is isolated in its own utility"),e.createElement("li",{className:"font-inter text-[16px] font-normal whitespace-pre-wrap break-words"},"The scrollbar fix is handled once at the grid level, not scattered across child components"),e.createElement("li",{className:"font-inter text-[16px] font-normal whitespace-pre-wrap break-words"},e.createElement("code",{className:"whitespace-pre",dangerouslySetInnerHTML:{__html:"displayOnly"}})," gives you a free visual debugging tool during development"),e.createElement("li",{className:"font-inter text-[16px] font-normal whitespace-pre-wrap break-words"},"The component accepts a ",e.createElement("code",{className:"whitespace-pre",dangerouslySetInnerHTML:{__html:"className"}})," prop, so consumers can extend it without forking it")),e.createElement("p",{className:"font-jost text-[16px] font-normal whitespace-pre-wrap break-words mb-16"},"The tradeoff is verbosity in the utility functions — mapping every possible column count to a style rule generates a lot of code. But that's a build-time cost, not a runtime one, and it keeps the component itself simple."),e.createElement("hr",{className:"mb-8"}),e.createElement("p",{className:"font-jost text-[16px] font-normal whitespace-pre-wrap break-words mb-16"},"This pattern scales well for design systems where layout consistency across many breakpoints is a hard requirement. Once the grid is set up, child components just declare how many columns they span at each size — and the grid handles the rest."))};export{o as ReactComponent,n as attributes};
