const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/index-DD8ymZVV.js","assets/index-4XWx2GG1.css","assets/results-C8wXDRpV.js"])))=>i.map(i=>d[i]);
import{_ as P}from"./index-DD8ymZVV.js";const B=["coppe","denari","spade","bastoni"],G=[{rank:"asso",label:"Asso",points:11,strength:10},{rank:"tre",label:"3",points:10,strength:9},{rank:"re",label:"Re",points:4,strength:8},{rank:"cavallo",label:"Cavallo",points:3,strength:7},{rank:"fante",label:"Fante",points:2,strength:6},{rank:"sette",label:"7",points:0,strength:5},{rank:"sei",label:"6",points:0,strength:4},{rank:"cinque",label:"5",points:0,strength:3},{rank:"quattro",label:"4",points:0,strength:2},{rank:"due",label:"2",points:0,strength:1}];function O(){const r=[];for(const n of B)for(const t of G)r.push({id:`${t.rank}_${n}`,suit:n,rank:t.rank,label:t.label,points:t.points,strength:t.strength});return r}function x(r){const n=[...r];for(let t=n.length-1;t>0;t--){const a=Math.floor(Math.random()*(t+1));[n[t],n[a]]=[n[a],n[t]]}return n}function S(r){return r.length===0?{card:null,remainingDeck:[]}:{card:r[0],remainingDeck:r.slice(1)}}function N(r,n,t){return r.suit===n.suit?n.strength>r.strength?1:0:n.suit===t?1:(r.suit===t,0)}function E(r,n){return{id:r,name:n,hand:[],capturedCards:[],points:0}}function F({player1:r="Giocatore 1",player2:n="Giocatore 2",startingPlayer:t=0}={}){if(![0,1].includes(t))throw new Error("Giocatore iniziale non valido.");const a=x(O()),e=[E("player1",r),E("player2",n)];for(let i=0;i<3;i++)e[0].hand.push(a.shift()),e[1].hand.push(a.shift());const o=a.pop();return{players:e,deck:a,trumpCard:o,trumpAvailable:!0,trumpSuit:o.suit,currentPlayer:t,currentTrick:[],tricksPlayed:0,status:"playing",winner:null,history:[]}}function _(r,n,t){if(r.status!=="playing")throw new Error("La partita è terminata.");if(![0,1].includes(n))throw new Error("Indice giocatore non valido.");if(n!==r.currentPlayer)throw new Error("Non è il turno di questo giocatore.");if(r.currentTrick.length>=2)throw new Error("La presa precedente non è stata completata.");const a=r.players[n],e=a.hand.findIndex(l=>l.id===t);if(e===-1)throw new Error("La carta selezionata non è nella mano.");const[o]=a.hand.splice(e,1),i={playerIndex:n,playerName:a.name,card:o};r.currentTrick.push(i);const s={type:"card-played",playerIndex:n,playerName:a.name,card:o};return r.currentTrick.length===1?(r.currentPlayer=1-n,r.history.push(s),{completed:!1,card:o,events:[s]}):H(r,s)}function H(r,n){const t=r.currentTrick[0],a=r.currentTrick[1],o=N(t.card,a.card,r.trumpSuit)===0?t.playerIndex:a.playerIndex,i=r.players[o],s=[t.card,a.card],l=s.reduce((C,D)=>C+D.points,0);i.capturedCards.push(...s),i.points+=l,r.tricksPlayed++;const v={type:"trick-completed",trickNumber:r.tricksPlayed,plays:structuredClone(r.currentTrick),cards:structuredClone(s),winnerIndex:o,winnerName:i.name,points:l};r.currentTrick=[],r.currentPlayer=o;const p=[n,v],f=A(r,o);f&&p.push({type:"card-drawn",playerIndex:o,playerName:i.name,card:f,isTrump:f.id===r.trumpCard.id});const k=1-o,R=r.players[k],b=A(r,k);return b&&p.push({type:"card-drawn",playerIndex:k,playerName:R.name,card:b,isTrump:b.id===r.trumpCard.id}),r.players.every(C=>C.hand.length===0)&&M(r),r.history.push(...p),{completed:!0,winnerIndex:o,winnerName:i.name,cards:s,points:l,events:p}}function A(r,n){let t=null;if(r.deck.length>0){const a=S(r.deck);t=a.card,r.deck=a.remainingDeck}else r.trumpAvailable&&(t=r.trumpCard,r.trumpAvailable=!1);return t?(r.players[n].hand.push(t),t):null}function M(r){const[n,t]=r.players;r.status="finished",n.points>t.points?r.winner=n.id:t.points>n.points?r.winner=t.id:r.winner="draw"}function m(r,n){const t=r.points,a=r.strength,e=r.suit===n?1e3:0;return t*100+e+a}function Y(r,n=[],t){if(!Array.isArray(r)||r.length===0)throw new Error("La mano del BOT è vuota o non valida.");if(!Array.isArray(n)||n.length>1)throw new Error("La presa corrente non è valida.");if(!t)throw new Error("Il seme di briscola non è valido.");for(const s of r)if(!s||!s.id||!s.suit||!Number.isFinite(s.points)||!Number.isFinite(s.strength))throw new Error("La mano contiene una carta non valida.");if(n.length===0)return[...r].sort((l,v)=>{const p=m(l,t),f=m(v,t);return p-f})[0];const a=n[0].card;if(!a)throw new Error("La carta dell'avversario non è valida.");const e=r.filter(s=>N(a,s,t)===1);return[...e.length>0?e:r].sort((s,l)=>m(s,t)-m(l,t))[0]}function z(r,n=1){if(![0,1].includes(n))throw new Error("Indice del BOT non valido.");if(r.status!=="playing")throw new Error("La partita è terminata.");if(r.currentPlayer!==n)throw new Error("Non è il turno del BOT.");const t=r.players[n],a=Y(t.hand,r.currentTrick,r.trumpSuit),e=_(r,n,a.id);return{playerIndex:n,card:a,result:e}}function T(r){if(!Array.isArray(r))throw new Error("L'elenco delle carte non è valido.");return r.reduce((n,t)=>{if(!t||!Number.isFinite(t.points))throw new Error("Una o più carte hanno un punteggio non valido.");return n+t.points},0)}function U(r,n){if(!r||!n||!Number.isFinite(r.points)||!Number.isFinite(n.points))throw new Error("I punteggi dei giocatori non sono validi.");return r.points>n.points?r.id:n.points>r.points?n.id:"draw"}function q(r){if(!r||!Array.isArray(r.players)||r.players.length!==2)throw new Error("La partita non contiene due giocatori validi.");const[n,t]=r.players,a=T(n.capturedCards),e=T(t.capturedCards),o=U({id:n.id,points:a},{id:t.id,points:e});return{status:r.status,winner:o,players:[{id:n.id,name:n.name,points:a,capturedCards:n.capturedCards.length},{id:t.id,name:t.name,points:e,capturedCards:t.capturedCards.length}],totalPoints:a+e,totalCards:n.capturedCards.length+t.capturedCards.length}}function V({humanName:r="Giocatore",botName:n="Computer"}={}){return F({player1:r,player2:n,startingPlayer:0})}function j(r,n,t=0){if(![0,1].includes(t))throw new Error("Indice del giocatore umano non valido.");const a=1-t;if(r.status!=="playing")throw new Error("La partita è terminata.");if(r.currentPlayer!==t)throw new Error("Non è il turno del giocatore umano.");const e=[],o=[],i=_(r,t,n);for(e.push(...i.events??[]);r.status==="playing"&&r.currentPlayer===a;){const s=z(r,a);o.push(s),s.result?.events&&e.push(...s.result.events)}return{humanResult:i,botActions:o,events:e,status:r.status,gameResult:r.status==="finished"?q(r):null}}let h=null,c=null,d=!1,y=null;const W=1800,K=3e3,Z=700,J=1400,I=0,Q=1;function w(r){return new Promise(n=>setTimeout(n,r))}function $(r){return{players:r.players.map(n=>({name:n.name,hand:[...n.hand],points:n.points,capturedCards:[...n.capturedCards]})),currentTrick:r.currentTrick.map(n=>({playerIndex:n.playerIndex,playerName:n.playerName,card:n.card})),deckCount:r.deck.length,trumpAvailable:r.trumpAvailable,message:"La partita è iniziata."}}function ir(){h=V(),c=$(h),d=!1,u()}function X(r){const n=r.label??r.rank??"?",t=r.suit?r.suit.charAt(0).toUpperCase()+r.suit.slice(1):"";return`${n} di ${t}`}function g(r,n=""){if(!r)return'<div class="card-placeholder empty-card"></div>';const t=`assets/images/cards/${r.suit}/${r.rank}.png`;return`
        <div class="playing-card ${n}">
            <img
                class="playing-card-image"
                src="${t}"
                alt="${r.label} di ${r.suit}"
                draggable="false"
            >
        </div>
    `}function L(){return`
        <div class="playing-card card-back">
            <div class="card-back-design"></div>
        </div>
    `}function u(){const r=document.getElementById("app"),n=c.players[I],t=c.players[Q],a=c.currentTrick[0]??null,e=c.currentTrick[1]??null,o=c.trumpAvailable?h.trumpCard:null;r.innerHTML=`
        <main class="game-screen">

            <header class="game-header">
                <button
                    class="button button-secondary"
                    id="home-button"
                    ${d?"disabled":""}
                >
                    Menu
                </button>

                <strong>BRISCOLA</strong>

                <strong>${n.points} - ${t.points}</strong>
            </header>


            <section class="game-table">

                <div class="player-area bot-area">

                    <h2>${t.name}</h2>

                    <p>
                        ${t.points} punti
                        · ${t.capturedCards.length} carte raccolte
                    </p>

                    <div class="player-hand bot-hand">
                        ${t.hand.map(()=>L()).join("")}
                    </div>

                </div>


                <div class="game-center-area">

                    <div class="table-info">

                        <div class="deck-area">
                            <span class="table-label">MAZZO</span>

                            <div class="deck-stack">
                                ${c.deckCount>0?L():'<div class="card-placeholder empty-card"></div>'}
                            </div>

                            <span class="deck-count">
                                ${c.deckCount} carte
                            </span>
                        </div>


                        <div class="trump-area">
                            <span class="table-label">BRISCOLA</span>

                            <div class="trump-card">
                                ${o?g(o):'<div class="card-placeholder empty-card"></div>'}
                            </div>
                        </div>

                    </div>


                    <div class="table-play-area">

                        <div class="played-card-slot">
                            ${a?`
                                    <div class="played-card">
                                        ${g(a.card,a.card.id===y?"played-card-animation":"")}
                                        <span>${a.playerName}</span>
                                    </div>
                                `:'<div class="card-placeholder empty-card"></div>'}
                        </div>


                        <div class="played-card-slot">
                            ${e?`
                                    <div class="played-card">
                                        ${g(e.card,e.card.id===y?"played-card-animation":"")}
                                        <span>${e.playerName}</span>
                                    </div>
                                `:'<div class="card-placeholder empty-card"></div>'}
                        </div>

                    </div>


                    <div class="game-message">
                        ${c.message}
                    </div>

                </div>


                <div class="player-area human-area">

                    <h2>${n.name}</h2>

                    <p>
                        ${n.points} punti
                        · ${n.capturedCards.length} carte raccolte
                    </p>

                    <div class="player-hand human-hand">

                        ${n.hand.map(i=>`
                            <button
                                class="playing-card human-card"
                                data-card-id="${i.id}"
                                ${d?"disabled":""}
                            >
                                <img
                                    class="playing-card-image"
                                    src="assets/images/cards/${i.suit}/${i.rank}.png"
                                    alt="${i.label} di ${i.suit}"
                                    draggable="false"
                                >
                            </button>
                        `).join("")}

                    </div>

                </div>

            </section>


            <footer class="game-footer">
                ${d?"Attendi il completamento della giocata...":"Seleziona una carta per giocare."}
            </footer>

        </main>
    `,document.getElementById("home-button").addEventListener("click",async()=>{if(d)return;(await P(()=>import("./index-DD8ymZVV.js").then(s=>s.h),__vite__mapDeps([0,1]))).renderHome()}),document.querySelectorAll(".human-card").forEach(i=>{i.addEventListener("click",()=>{rr(i.dataset.cardId)})})}async function rr(r){if(!d){d=!0;try{const n=j(h,r,I);if(await nr(n.events),n.status==="finished"){(await P(()=>import("./results-C8wXDRpV.js"),__vite__mapDeps([2,0,1]))).renderResults(n.gameResult);return}c=$(h),d=!1,y=null,u()}catch(n){console.error("Errore durante la giocata:",n),c=$(h),d=!1,u()}}}async function nr(r){for(const n of r)n.type==="card-played"?await tr(n):n.type==="trick-completed"?await ar(n):n.type==="card-drawn"&&await er(n)}async function tr(r){const n=c.players[r.playerIndex],t=n.hand.findIndex(a=>a.id===r.card.id);t!==-1&&n.hand.splice(t,1),c.currentTrick.push({playerIndex:r.playerIndex,playerName:r.playerName,card:r.card}),c.message=`${r.playerName} gioca ${X(r.card)}.`,y=r.card.id,u(),await w(W),y=null}async function ar(r){const n=c.players[r.winnerIndex];n.points+=r.points,n.capturedCards.push(...r.cards),c.message=`${r.winnerName} vince la presa e raccoglie ${r.points} punti.`,u(),await w(K),c.currentTrick=[],u(),await w(Z)}async function er(r){c.players[r.playerIndex].hand.push(r.card),r.isTrump?(c.trumpAvailable=!1,c.message=`${r.playerName} pesca l'ultima briscola dal tavolo.`):(c.deckCount--,c.message=`${r.playerName} pesca una carta dal mazzo.`),u(),await w(J)}export{ir as renderGame};
