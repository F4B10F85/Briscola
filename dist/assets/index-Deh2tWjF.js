(function(){const i=document.createElement("link").relList;if(i&&i.supports&&i.supports("modulepreload"))return;for(const e of document.querySelectorAll('link[rel="modulepreload"]'))u(e);new MutationObserver(e=>{for(const t of e)if(t.type==="childList")for(const n of t.addedNodes)n.tagName==="LINK"&&n.rel==="modulepreload"&&u(n)}).observe(document,{childList:!0,subtree:!0});function c(e){const t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin==="use-credentials"?t.credentials="include":e.crossOrigin==="anonymous"?t.credentials="omit":t.credentials="same-origin",t}function u(e){if(e.ep)return;e.ep=!0;const t=c(e);fetch(e.href,t)}})();const h="modulepreload",y=function(l){return"/Briscola/"+l},p={},g=function(i,c,u){let e=Promise.resolve();if(c&&c.length>0){let v=function(o){return Promise.all(o.map(r=>Promise.resolve(r).then(d=>({status:"fulfilled",value:d}),d=>({status:"rejected",reason:d}))))};document.getElementsByTagName("link");const n=document.querySelector("meta[property=csp-nonce]"),s=n?.nonce||n?.getAttribute("nonce");e=v(c.map(o=>{if(o=y(o),o in p)return;p[o]=!0;const r=o.endsWith(".css"),d=r?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${o}"]${d}`))return;const a=document.createElement("link");if(a.rel=r?"stylesheet":h,r||(a.as="script"),a.crossOrigin="",a.href=o,s&&a.setAttribute("nonce",s),document.head.appendChild(a),r)return new Promise((f,b)=>{a.addEventListener("load",f),a.addEventListener("error",()=>b(new Error(`Unable to preload CSS for ${o}`)))})}))}function t(n){const s=new Event("vite:preloadError",{cancelable:!0});if(s.payload=n,window.dispatchEvent(s),!s.defaultPrevented)throw n}return e.then(n=>{for(const s of n||[])s.status==="rejected"&&t(s.reason);return i().catch(t)})},I=document.getElementById("app");function m(){I.innerHTML=`
        <main class="home-screen">

            <div class="home-background-decoration" aria-hidden="true">
                <div class="decoration-circle decoration-circle-one"></div>
                <div class="decoration-circle decoration-circle-two"></div>
            </div>

            <header class="home-header">
                <div class="home-brand">
                    <div class="brand-mark">
                        <span>B</span>
                    </div>

                    <div class="brand-text">
                        <span class="brand-name">BRISCOLA</span>
                        <span class="brand-subtitle">IL GIOCO ITALIANO</span>
                    </div>
                </div>

                <div class="home-edition">
                    EDIZIONE DIGITALE
                </div>
            </header>

            <section class="home-content">

                <div class="home-title">
                    <span class="eyebrow">
                        UN CLASSICO SENZA TEMPO
                    </span>

                    <h1>
                        La partita<br>
                        <span>comincia qui.</span>
                    </h1>

                    <p>
                        Strategia, intuito e un pizzico di fortuna.
                        Le carte sono sul tavolo.
                    </p>
                </div>

                <div class="home-card-display" aria-hidden="true">

                    <div class="decorative-card decorative-card-left">
                        <div class="decorative-card-inner">
                            <span class="decorative-card-symbol">♠</span>
                            <span class="decorative-card-detail">VII</span>
                        </div>
                    </div>

                    <div class="decorative-card decorative-card-center">
                        <div class="decorative-card-inner">
                            <span class="decorative-card-symbol">♦</span>
                            <span class="decorative-card-detail">III</span>
                        </div>
                    </div>

                    <div class="decorative-card decorative-card-right">
                        <div class="decorative-card-inner">
                            <span class="decorative-card-symbol">♣</span>
                            <span class="decorative-card-detail">A</span>
                        </div>
                    </div>

                </div>

                <div class="home-actions">

                    <button
                        class="button button-primary"
                        id="new-game-button"
                    >
                        <span>Nuova partita</span>
                        <span class="button-arrow">→</span>
                    </button>

                    <button
                        class="button button-secondary"
                        id="online-game-button"
                    >
                        <span>Gioca online</span>
                        <span class="coming-soon">PRESTO</span>
                    </button>

                    <button
                        class="button button-quiet"
                        id="settings-button"
                    >
                        Impostazioni
                    </button>

                </div>

            </section>

            <footer class="home-footer">
                <span>40 CARTE</span>
                <span class="footer-separator">•</span>
                <span>2 GIOCATORI</span>
                <span class="footer-separator">•</span>
                <span>INFINITE PARTITE</span>
            </footer>

        </main>
    `,document.getElementById("new-game-button").addEventListener("click",async()=>{(await g(()=>import("./game-BrBu94UY.js"),[])).renderGame()}),document.getElementById("online-game-button").addEventListener("click",()=>{console.log("Multiplayer online non ancora disponibile")}),document.getElementById("settings-button").addEventListener("click",()=>{console.log("Impostazioni")})}const L=Object.freeze(Object.defineProperty({__proto__:null,renderHome:m},Symbol.toStringTag,{value:"Module"}));function E(){m()}E();export{g as _,L as h};
