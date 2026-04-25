!function(){try{var e="undefined"!=typeof window?window:"undefined"!=typeof global?global:"undefined"!=typeof globalThis?globalThis:"undefined"!=typeof self?self:{},n=(new e.Error).stack;n&&(e._posthogChunkIds=e._posthogChunkIds||{},e._posthogChunkIds[n]="019d99df-1433-70c1-a21a-be54c59452a8")}catch(e){}}();import{o as e}from"./chunk-CFjPhJqf.js";import{l as t,m as n}from"./react-BfpPUFQh.js";import{t as r}from"./react-Ca0nn9kB.js";import{n as i,r as a,t as o}from"./emotion-react-jsx-runtime.browser.esm-mc3jWDhr.js";import{d as s}from"./customizables-DDRZ_D_E.js";import{n as c}from"./EnvironmentContext-B9g3yC5E.js";import{t as l}from"./InternalThemeProvider-DdFilo7P.js";import{t as u}from"./emotion-react.browser.esm-RX8XD2JZ.js";import{t as d}from"./Modal-DjqQgabR.js";import{t as f}from"./Portal-a7Xugmqb.js";import{i as p,n as m,r as h,t as g}from"./shared-e42pyTkx.js";var _=e(r(),1),v=`https://dashboard.clerk.com/~/organizations-settings`,y=({caller:e,onSuccess:t,onClose:r})=>{let l=n(),[h,g]=(0,_.useState)(!1),[y,b]=(0,_.useState)(!1),[x,S]=(0,_.useState)(null),[T,E]=(0,_.useState)(!1),O=(0,_.useRef)(null),k=c(),N=(0,_.useId)(),P=!e.startsWith(`use`),F=k?.organizationSettings.forceOrganizationSelection!==void 0;return i(f,{children:i(d,{canCloseModal:!1,containerSx:()=>({alignItems:`center`}),initialFocusRef:O,children:a(m,{sx:()=>({display:`flex`,flexDirection:`column`,width:`30rem`,maxWidth:`calc(100vw - 2rem)`}),children:[a(s,{direction:`col`,sx:e=>({padding:`${e.sizes.$4} ${e.sizes.$6}`,paddingBottom:e.sizes.$4,gap:e.sizes.$2}),children:[a(s,{as:`header`,align:`center`,sx:e=>({gap:e.sizes.$2}),children:[i(M,{isEnabled:y}),i(`h1`,{css:[p,u`
                    color: white;
                    font-size: 0.875rem;
                    font-weight: 500;
                    outline: none;
                  `],tabIndex:-1,ref:O,children:y?`Organizations feature enabled`:`Organizations feature required`})]}),i(s,{direction:`col`,align:`start`,sx:e=>({gap:e.sizes.$0x5}),children:y?a(`p`,{css:[p,u`
                      color: #b4b4b4;
                      font-size: 0.8125rem;
                      font-weight: 400;
                      line-height: 1.3;
                    `],children:[l.user&&x?`The Organizations feature has been enabled for your application. A default organization named "${x}" was created automatically. You can manage or rename it in your`:`The Organizations feature has been enabled for your application. You can manage it in your`,` `,i(j,{href:v,target:`_blank`,rel:`noopener noreferrer`,children:`dashboard`}),`.`]}):a(o,{children:[a(`p`,{id:N,css:[p,u`
                        color: #b4b4b4;
                        font-size: 0.8125rem;
                        font-weight: 400;
                        line-height: 1.23;
                      `],children:[`Enable Organizations to use`,` `,i(`code`,{css:[p,u`
                          font-size: 0.75rem;
                          color: white;
                          font-family: monospace;
                          line-height: 1.23;
                        `],children:P?`<${e} />`:e}),` `]}),i(j,{href:`https://clerk.com/docs/guides/organizations/overview`,target:`_blank`,rel:`noopener noreferrer`,children:`Learn more`})]})}),F&&!y&&i(s,{sx:e=>({marginTop:e.sizes.$2}),direction:`col`,children:a(D,{value:T?`optional`:`required`,onChange:e=>E(e===`optional`),labelledBy:N,children:[i(A,{value:`required`,label:a(s,{wrap:`wrap`,sx:e=>({columnGap:e.sizes.$2,rowGap:e.sizes.$1}),children:[i(`span`,{children:`Membership required`}),i(w,{children:`Standard`})]}),description:a(o,{children:[i(`span`,{className:`block`,children:`Users need to belong to at least one organization.`}),i(`span`,{children:`Common for most B2B SaaS applications`})]})}),i(A,{value:`optional`,label:`Membership optional`,description:`Users can work outside of an organization with a personal account`})]})})]}),i(`span`,{css:u`
              height: 1px;
              display: block;
              width: calc(100% - 2px);
              margin-inline: auto;
              background-color: #151515;
              box-shadow: 0px 1px 0px 0px #424242;
            `}),i(s,{justify:`center`,sx:e=>({padding:`${e.sizes.$4} ${e.sizes.$6}`,gap:e.sizes.$3,justifyContent:`flex-end`}),children:y?i(C,{variant:`solid`,onClick:()=>{l.user?t?.():(l.redirectToSignIn(),l.__internal_closeEnableOrganizationsPrompt?.())},children:l.user?`Continue`:`Sign in to continue`}):a(o,{children:[i(C,{variant:`outline`,onClick:()=>{l?.__internal_closeEnableOrganizationsPrompt?.(),r?.()},children:`I'll remove it myself`}),i(C,{variant:`solid`,onClick:()=>{g(!0);let e={enable_organizations:!0};F&&(e.organization_allow_personal_accounts=T),k.__internal_enableEnvironmentSetting(e).then(async()=>{S((await l.user?.getOrganizationMemberships())?.data[0]?.organization.name??null),b(!0),g(!1)}).catch(()=>{g(!1)})},disabled:h,children:`Enable Organizations`})]})})]})})})},b=e=>i(l,{children:i(y,{...e})}),x=u`
  ${p};
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  height: 1.75rem;
  padding: 0.375rem 0.625rem;
  border-radius: 0.375rem;
  font-size: 0.75rem;
  font-weight: 500;
  letter-spacing: 0.12px;
  color: white;
  text-shadow: 0px 1px 2px rgba(0, 0, 0, 0.32);
  white-space: nowrap;
  user-select: none;
  color: white;
  outline: none;

  &:not(:disabled) {
    transition: 120ms ease-in-out;
    transition-property: background-color, border-color, box-shadow, color;
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }

  &:focus-visible:not(:disabled) {
    outline: 2px solid white;
    outline-offset: 2px;
  }
`,S={solid:u`
  background: linear-gradient(180deg, rgba(0, 0, 0, 0) 30.5%, rgba(0, 0, 0, 0.05) 100%), #454545;
  box-shadow:
    0 0 3px 0 rgba(253, 224, 71, 0) inset,
    0 0 0 1px rgba(255, 255, 255, 0.04) inset,
    0 1px 0 0 rgba(255, 255, 255, 0.04) inset,
    0 0 0 1px rgba(0, 0, 0, 0.12),
    0 1.5px 2px 0 rgba(0, 0, 0, 0.48);

  &:hover:not(:disabled) {
    background: linear-gradient(180deg, rgba(0, 0, 0, 0) 30.5%, rgba(0, 0, 0, 0.15) 100%), #5f5f5f;
    box-shadow:
      0 0 3px 0 rgba(253, 224, 71, 0) inset,
      0 0 0 1px rgba(255, 255, 255, 0.04) inset,
      0 1px 0 0 rgba(255, 255, 255, 0.04) inset,
      0 0 0 1px rgba(0, 0, 0, 0.12),
      0 1.5px 2px 0 rgba(0, 0, 0, 0.48);
  }
`,outline:u`
  border: 1px solid rgba(118, 118, 132, 0.25);
  background: rgba(69, 69, 69, 0.1);

  &:hover:not(:disabled) {
    border-color: rgba(118, 118, 132, 0.5);
  }
`},C=(0,_.forwardRef)(({variant:e=`solid`,...t},n)=>i(`button`,{ref:n,type:`button`,css:[x,S[e]],...t})),w=({children:e})=>i(`span`,{css:u`
        ${p};
        display: inline-flex;
        align-items: center;
        padding: 0.125rem 0.375rem;
        border-radius: 0.25rem;
        font-size: 0.6875rem;
        font-weight: 500;
        line-height: 1.23;
        background-color: #ebebeb;
        color: #2b2b34;
        white-space: nowrap;
      `,children:e}),[T,E]=t(`RadioGroupContext`),D=({value:e,onChange:t,children:n,labelledBy:r})=>{let a=(0,_.useId)(),o=_.useMemo(()=>({value:{name:a,value:e,onChange:t}}),[a,e,t]);return i(T.Provider,{value:o,children:i(s,{role:`radiogroup`,direction:`col`,gap:3,"aria-orientation":`vertical`,"aria-labelledby":r,children:n})})},O=`1rem`,k=`0.5rem`,A=({value:e,label:t,description:n})=>{let{name:r,value:o,onChange:c}=E(),l=(0,_.useId)(),d=e===o;return a(s,{direction:`col`,gap:1,children:[a(`label`,{css:u`
          ${p};
          display: flex;
          align-items: flex-start;
          gap: ${k};
          cursor: pointer;
          user-select: none;

          &:has(input:focus-visible) > span:first-of-type {
            outline: 2px solid white;
            outline-offset: 2px;
          }

          &:hover:has(input:not(:checked)) > span:first-of-type {
            background-color: rgba(255, 255, 255, 0.08);
          }

          &:hover:has(input:checked) > span:first-of-type {
            background-color: rgba(108, 71, 255, 0.8);
            background-color: color-mix(in srgb, #6c47ff 80%, transparent);
          }
        `,children:[i(`input`,{type:`radio`,name:r,value:e,checked:d,onChange:()=>c(e),"aria-describedby":n?l:void 0,css:u`
            ${p};
            position: absolute;
            width: 1px;
            height: 1px;
            padding: 0;
            margin: -1px;
            overflow: hidden;
            clip: rect(0, 0, 0, 0);
            white-space: nowrap;
            border-width: 0;
          `}),i(`span`,{"aria-hidden":`true`,css:u`
            ${p};
            position: relative;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            width: ${O};
            height: ${O};
            margin-top: 0.125rem;
            flex-shrink: 0;
            border-radius: 50%;
            border: 1px solid rgba(255, 255, 255, 0.3);
            background-color: transparent;
            transition: 120ms ease-in-out;
            transition-property: border-color, background-color, box-shadow;

            ${d&&u`
              border-width: 2px;
              border-color: #6c47ff;
              background-color: #6c47ff;
              background-color: color-mix(in srgb, #6c47ff 100%, transparent);
              box-shadow: 0 0 0 2px rgba(108, 71, 255, 0.2);
            `}

            &::after {
              content: '';
              position: absolute;
              width: 0.375rem;
              height: 0.375rem;
              border-radius: 50%;
              background-color: white;
              opacity: ${d?1:0};
              transform: scale(${d?1:0});
              transition: 120ms ease-in-out;
              transition-property: opacity, transform;
            }
          `}),i(`span`,{css:[p,u`
              font-size: 0.875rem;
              font-weight: 500;
              line-height: 1.25;
              color: white;
            `],children:t})]}),n&&i(`span`,{id:l,css:[p,u`
              padding-inline-start: calc(${O} + ${k});
              font-size: 0.75rem;
              line-height: 1.33;
              color: #c3c3c6;
              text-wrap: pretty;
            `],children:n})]})},j=(0,_.forwardRef)(({children:e,css:t,...n},r)=>i(`a`,{ref:r,...n,css:[p,u`
            color: #a8a8ff;
            font-size: inherit;
            font-weight: 500;
            line-height: 1.3;
            font-size: 0.8125rem;
            min-width: 0;
          `,t],children:e})),M=({isEnabled:e})=>{let[t,n]=(0,_.useState)(0);(0,_.useLayoutEffect)(()=>{if(e){n(e=>e===0?180:0);return}let t=setInterval(()=>{n(e=>e===0?180:0)},2e3);return()=>clearInterval(t)},[e]);let r=`idle`,o=`warning`;e&&(t===0?(r=`success`,o=`warning`):(o=`success`,r=`idle`));let s=e=>{switch(e){case`idle`:return i(g,{});case`success`:return i(h,{css:u`
              width: 1.25rem;
              height: 1.25rem;
            `});case`warning`:return a(`svg`,{css:u`
              width: 1.25rem;
              height: 1.25rem;
            `,viewBox:`0 0 20 20`,fill:`none`,xmlns:`http://www.w3.org/2000/svg`,children:[i(`path`,{opacity:`0.2`,d:`M17.25 10C17.25 14.0041 14.0041 17.25 10 17.25C5.99594 17.25 2.75 14.0041 2.75 10C2.75 5.99594 5.99594 2.75 10 2.75C14.0041 2.75 17.25 5.99594 17.25 10Z`,fill:`#EAB308`}),i(`path`,{fillRule:`evenodd`,clipRule:`evenodd`,d:`M10 3.5C6.41015 3.5 3.5 6.41015 3.5 10C3.5 13.5899 6.41015 16.5 10 16.5C13.5899 16.5 16.5 13.5899 16.5 10C16.5 6.41015 13.5899 3.5 10 3.5ZM2 10C2 5.58172 5.58172 2 10 2C14.4183 2 18 5.58172 18 10C18 14.4183 14.4183 18 10 18C5.58172 18 2 14.4183 2 10Z`,fill:`#EAB308`}),i(`path`,{fillRule:`evenodd`,clipRule:`evenodd`,d:`M10 6C10.5523 6 11 6.44772 11 7V9C11 9.55228 10.5523 10 10 10C9.44772 10 9 9.55228 9 9V7C9 6.44772 9.44772 6 10 6Z`,fill:`#EAB308`}),i(`path`,{fillRule:`evenodd`,clipRule:`evenodd`,d:`M10 12C10.5523 12 11 12.4477 11 13V13.01C11 13.5623 10.5523 14.01 10 14.01C9.44772 14.01 9 13.5623 9 13.01V13C9 12.4477 9.44772 12 10 12Z`,fill:`#EAB308`})]})}};return i(`div`,{css:u`
        perspective: 1000px;
        width: 1.25rem;
        height: 1.25rem;
      `,children:a(`div`,{css:u`
          position: relative;
          width: 100%;
          height: 100%;
          transform-style: preserve-3d;
          transition: transform 0.6s ease-in-out;
          transform: rotateY(${t}deg);

          @media (prefers-reduced-motion: reduce) {
            transition: none;
          }
        `,children:[i(`span`,{"aria-hidden":!0,css:u`
            position: absolute;
            width: 100%;
            height: 100%;
            backface-visibility: hidden;
            display: flex;
            align-items: center;
            justify-content: center;
            -webkit-font-smoothing: antialiased;
            transform: rotateY(0deg);
          `,children:s(r)}),i(`span`,{"aria-hidden":!0,css:u`
            position: absolute;
            width: 100%;
            height: 100%;
            backface-visibility: hidden;
            transform: rotateY(180deg);
            display: flex;
            align-items: center;
            justify-content: center;
            -webkit-font-smoothing: antialiased;
          `,children:s(o)})]})})};export{b as EnableOrganizationsPrompt};
//# chunkId=019d99df-1433-70c1-a21a-be54c59452a8