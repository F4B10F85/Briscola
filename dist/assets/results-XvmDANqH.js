const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/game-4c7p1FAm.js","assets/index-HmGukC9O.js","assets/index-BwucgqiA.css"])))=>i.map(i=>d[i]);
import{_ as s}from"./index-HmGukC9O.js";const r=document.getElementById("app");function m(t){const e=t.players[0],a=t.players[1];let n="PARTITA TERMINATA",o="La partita è finita in pareggio.";t.winner===e.id&&(n="HAI VINTO!",o="Complimenti, hai conquistato la vittoria."),t.winner===a.id&&(n="HA VINTO IL COMPUTER",o="Questa volta il BOT ha avuto la meglio."),r.innerHTML=`
        <main class="home-screen">

            <header class="home-header">
                <div class="brand-mark">B</div>
                <span>IL GIOCO DELLA BRISCOLA</span>
            </header>

            <section class="home-content">

                <div class="home-title">
                    <span class="eyebrow">RISULTATO FINALE</span>

                    <h1>${n}</h1>

                    <p>${o}</p>
                </div>

                <div class="results-score">

                    <div class="result-player">
                        <span>${e.name}</span>
                        <strong>${e.points}</strong>
                        <small>PUNTI</small>
                    </div>

                    <div class="result-separator">-</div>

                    <div class="result-player">
                        <span>${a.name}</span>
                        <strong>${a.points}</strong>
                        <small>PUNTI</small>
                    </div>

                </div>

                <div class="home-actions">

                    <button class="button button-primary" id="new-game-button">
                        Nuova partita
                    </button>

                    <button class="button button-secondary" id="home-button">
                        Torna al menu
                    </button>

                </div>

            </section>

            <footer class="home-footer">
                BRISCOLA · EDIZIONE DIGITALE
            </footer>

        </main>
    `,document.getElementById("new-game-button").addEventListener("click",async()=>{(await s(()=>import("./game-4c7p1FAm.js"),__vite__mapDeps([0,1,2]))).renderGame()}),document.getElementById("home-button").addEventListener("click",async()=>{(await s(()=>import("./index-HmGukC9O.js").then(l=>l.h),__vite__mapDeps([1,2]))).renderHome()})}export{m as renderResults};
