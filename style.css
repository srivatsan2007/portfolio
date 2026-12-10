/* Terminal theme: dark dotted canvas, JetBrains Mono, glowing headings, bracket buttons, dock nav, hanging ID card */
:root{--ease:cubic-bezier(.22,1,.36,1);--ease-io:cubic-bezier(.65,0,.35,1);--bg:#050505;--fg:#f4f4f4;--mut:#9b9b9f;--line:rgba(255,255,255,.15);--line2:rgba(255,255,255,.32);--panel:#0e0e11;--dot:rgba(255,255,255,.13);--glow:0 0 26px rgba(255,255,255,.38);--acc:#4ade80;--card:#f2f1ea;--cardfg:#111;--st:-30px;--strap:300px;--pad:clamp(20px,8vw,150px);color-scheme:dark}
*{margin:0;padding:0;box-sizing:border-box}
html{scroll-behavior:smooth;scroll-padding-top:20px;overflow-x:hidden}
body{background:var(--bg) radial-gradient(var(--dot) 1.6px,transparent 1.6px) 0 0/34px 34px;color:var(--fg);font-family:'JetBrains Mono',ui-monospace,Menlo,Consolas,monospace;line-height:1.6;overflow-x:hidden}
a{color:inherit;text-decoration:none}ul{list-style:none}img{max-width:100%;display:block}
:focus-visible{outline:2px solid var(--acc);outline-offset:3px}
::selection{background:var(--fg);color:var(--bg)}

/* splash + progress */
.splash-screen{position:fixed;inset:0;z-index:1000;display:grid;place-items:center;background:var(--bg) radial-gradient(var(--dot) 1.6px,transparent 1.6px) 0 0/34px 34px;transition:opacity .8s var(--ease-io)}
.splash-content{text-align:center;width:min(440px,86vw)}
.splash-name{font-size:clamp(30px,6vw,56px);font-weight:800;letter-spacing:.06em;text-shadow:var(--glow)}
.quotes-container{position:relative;height:28px;margin:26px 0 30px;color:var(--mut)}
.quote{position:absolute;inset:0;opacity:0;transition:opacity .4s;font-size:14px}.quote.active{opacity:1}
.loading-bar-container{height:2px;background:var(--line);overflow:hidden}
.loading-bar{height:100%;width:0;background:var(--fg);animation:load 3s linear forwards}
@keyframes load{to{width:100%}}
.scroll-progress{position:fixed;top:0;left:0;width:100%;height:2px;z-index:900}
.scroll-progress-bar{height:100%;width:0;background:var(--fg);box-shadow:0 0 10px var(--fg);transition:width .15s linear}

/* top banner + hero */
.top{position:relative;overflow-x:clip}
.header{margin:18px 14px 0;border:1px solid var(--line);background:var(--bg);padding:20px 22px;display:flex;align-items:center;gap:24px}
.logo{font-size:18px;font-weight:800;letter-spacing:.04em;white-space:nowrap}.logo span{color:var(--mut)}
.tagline{flex:1;text-align:center;color:var(--mut);font-size:clamp(11px,1.2vw,15px);padding-right:clamp(90px,14vw,260px)}
.home{display:grid;align-content:center;min-height:calc(100svh - 70px);padding:40px var(--pad) 150px;padding-right:calc(clamp(16px,7vw,140px) + 320px)}
.home-content h3:first-of-type{font-size:clamp(15px,1.6vw,20px);color:var(--mut);font-weight:500;letter-spacing:.08em}
.home-content h1{font-size:clamp(42px,6.4vw,96px);line-height:1.05;font-weight:800;margin:18px 0 22px;text-shadow:var(--glow)}
.home-content h3:last-of-type{font-size:clamp(20px,2.6vw,38px);color:var(--mut);font-weight:500;min-height:1.5em}
.typing-text{color:var(--fg)}
.cursor{display:inline-block;width:.55em;height:1.05em;background:var(--mut);vertical-align:-.15em;margin-left:4px;animation:blink 1s steps(1) infinite}
@keyframes blink{50%{opacity:0}}
.home-content p{max-width:54ch;color:var(--mut);margin-top:26px;font-size:14.5px;line-height:1.8}
.social-icons{display:flex;gap:14px;margin-top:28px}
.social-icons a{width:46px;height:46px;border:1px solid var(--line);background:var(--panel);display:grid;place-items:center;transition:background .35s var(--ease),color .35s var(--ease)}
.social-icons a:hover{background:var(--fg);color:var(--bg)}
.btn-group{display:flex;flex-wrap:wrap;gap:20px;margin-top:34px}

/* buttons */
.btn{display:inline-flex;align-items:center;gap:.6em;border:1px solid var(--line);background:transparent;color:var(--fg);padding:17px 26px;font-family:inherit;font-size:13px;letter-spacing:.16em;text-transform:uppercase;cursor:pointer;transition:background .35s var(--ease),color .35s var(--ease)}
.btn::before{content:"[";opacity:.6}.btn::after{content:"]";opacity:.6}
.btn:hover{background:var(--fg);color:var(--bg)}
.btn-secondary,.btn-outline{color:var(--mut)}
.btn-small{padding:12px 15px;font-size:11px;letter-spacing:.1em}
.btn-apk{width:100%;justify-content:center}
.view-more-container{text-align:center;margin-top:48px}

/* dock */
.dock{position:fixed;left:50%;transform:translateX(-50%);bottom:max(14px,env(safe-area-inset-bottom,0px));z-index:100;display:flex;gap:10px;padding:12px;border-radius:28px;border:1px solid var(--line);background:color-mix(in srgb,var(--panel) 82%,transparent);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);max-width:calc(100vw - 12px)}
.dock a{position:relative;width:56px;height:56px;border-radius:16px;border:1px solid var(--line);background:var(--panel);display:grid;place-items:center;font-size:19px;transition:transform .45s cubic-bezier(.34,1.56,.64,1)}
.dock a:hover{transform:translateY(-8px) scale(1.12)}
.dock a::before{content:attr(data-label);position:absolute;bottom:calc(100% + 14px);left:50%;transform:translateX(-50%);background:var(--fg);color:var(--bg);font-size:11px;padding:5px 9px;white-space:nowrap;opacity:0;pointer-events:none;transition:opacity .25s var(--ease)}
.dock a:hover::before{opacity:1}
.dock a.active::after{content:"";position:absolute;bottom:-10px;width:6px;height:6px;border-radius:50%;background:var(--acc)}

/* sections */
section:not(.home){padding:110px var(--pad) 30px;max-width:1400px;margin:0 auto}
.heading{font-size:clamp(28px,4vw,46px);line-height:1.2;margin-bottom:40px;text-shadow:var(--glow)}
.heading::before{content:"> ";color:var(--acc)}
.glass-card{background:var(--panel);border:1px solid var(--line);padding:24px;transition:border-color .35s var(--ease),translate .45s var(--ease)}
.glass-card:hover{border-color:var(--line2);translate:0 -4px}
.reveal{opacity:0;transform:translateY(32px);transition:opacity .9s var(--ease),transform .9s var(--ease),translate .45s var(--ease),border-color .35s var(--ease)}
.reveal.active{opacity:1;transform:none}

.about-content{display:grid;grid-template-columns:minmax(0,1.5fr) minmax(0,1fr);gap:40px;align-items:start}
.about-text h3{font-size:20px;margin-bottom:16px}
.about-text p{color:var(--mut);font-size:14px;line-height:1.9;max-width:70ch}
.stats-container{display:grid;gap:16px}
.stat-box{display:grid;grid-template-columns:auto 1fr;grid-template-areas:"i n" "i l";column-gap:18px;align-items:center}
.stat-box i{grid-area:i;font-size:22px;color:var(--mut)}
.stat-box h3{grid-area:n;font-size:34px;line-height:1.1;text-shadow:var(--glow)}
.stat-box p{grid-area:l;color:var(--mut);font-size:13px}

.timeline{position:relative;max-width:1100px;margin:0 auto;padding:10px 0}
.timeline::before{content:"";position:absolute;left:50%;top:0;bottom:0;width:1px;background:linear-gradient(transparent,rgba(255,255,255,.75) 8%,rgba(255,255,255,.75) 92%,transparent)}
.timeline-item{position:relative;display:flex;margin-bottom:70px}
.timeline-item:last-child{margin-bottom:0}
.timeline-item:nth-child(even){justify-content:flex-end}
.timeline-dot{position:absolute;left:50%;top:50%;z-index:1;width:30px;height:30px;margin:-15px 0 0 -15px;border-radius:50%;border:3px solid var(--fg);background:var(--bg);box-shadow:0 0 22px rgba(255,255,255,.45)}
.timeline-dot::after{content:"";position:absolute;inset:6px;border-radius:50%;background:var(--fg)}
.timeline-content{display:flex;flex-direction:column;width:calc(50% - 64px);padding:34px 36px;border-radius:22px;background:#0f0f11}
.timeline-content.glass-card:hover{translate:none;border-color:var(--line2)}
.timeline-content h3{font-size:clamp(20px,2.4vw,30px);line-height:1.25}
.timeline-content h4{color:var(--mut);font-weight:400;font-size:16px;margin:6px 0 16px}
.timeline-content p{color:var(--mut);font-size:14px;line-height:1.75}
.timeline-content p:nth-of-type(3){order:4}
.timeline-content p:nth-of-type(2){order:5;align-self:flex-end;margin-top:18px;color:var(--fg);font-size:15px}
.timeline-year{position:absolute;top:50%;left:calc(50% + 44px);transform:translateY(-50%);display:inline-flex;align-items:center;gap:10px;margin:0;padding:11px 22px;border:1px solid var(--line2);border-radius:99px;background:var(--panel);color:var(--mut);font-size:15px;white-space:nowrap}
.timeline-item:nth-child(even) .timeline-year{left:auto;right:calc(50% + 44px)}
.timeline-item.reveal:nth-child(odd){transform:translateX(-48px)}
.timeline-item.reveal:nth-child(even){transform:translateX(48px)}
.timeline-item.reveal.active:nth-child(n){transform:none}

.sk-path{margin-bottom:6px;font-size:15px;letter-spacing:.04em;color:var(--mut)}
.sk-label{margin:0 0 22px 6px;font-size:16px;font-weight:500;letter-spacing:.3em;text-transform:uppercase;color:var(--mut)}
.core-row{display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:18px;margin-bottom:44px}
.core-tile{display:grid;place-items:center;height:122px;font-size:54px;border:1px solid #2a2a2e;background:#0e0e10;transition:border-color .35s var(--ease),translate .45s var(--ease),box-shadow .35s var(--ease)}
.core-tile:hover{translate:0 -5px;border-color:var(--line2);box-shadow:0 14px 30px rgba(0,0,0,.45)}
.kt{width:1em;height:1em;display:block}
.sk-tabs{display:flex;gap:8px;margin-bottom:30px;padding:8px;border:1px solid var(--line);background:rgba(0,0,0,.35);overflow-x:auto;scrollbar-width:none}
.sk-tabs::-webkit-scrollbar{display:none}
.sk-tab{flex:none;padding:15px 28px;border:1px solid transparent;background:none;color:var(--mut);font:inherit;font-size:17px;letter-spacing:.06em;cursor:pointer;transition:color .3s var(--ease),background .3s var(--ease),border-color .3s var(--ease)}
.sk-tab:hover{color:var(--fg)}
.sk-tab.active{background:#1c1c1f;border-color:#3a3a3f;color:var(--fg)}
.skills-container{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:26px}
.skill-box{display:grid;grid-template-columns:1fr auto;grid-template-rows:1fr auto;grid-template-areas:"badge badge" "bar pct";gap:16px 14px;min-height:230px;padding:26px 24px;border-radius:0;background:#0e0e10;--bc:#2a2a2e;--bt:#fff}
.skill-box[hidden]{display:none}
.skill-info{display:contents}
.skill-info>span:first-child{grid-area:badge;align-self:center;justify-self:center;display:inline-flex;align-items:center;gap:14px;padding:16px 22px;background:var(--bc);color:var(--bt);font-size:18px;font-weight:800;letter-spacing:.15em;text-transform:uppercase}
.skill-info>span:first-child i{font-size:1.15em}
.skill-info>span:first-child .kt{font-size:1.15em}
.skill-info>span:nth-child(2){grid-area:pct;font-size:14px;color:var(--mut)}
.progress-line{grid-area:bar;align-self:center;height:3px;background:var(--line)}
.progress-line span{display:block;height:100%;width:0;background:var(--fg);box-shadow:0 0 10px rgba(255,255,255,.5);transition:width 1.4s cubic-bezier(.2,.7,.2,1)}
.skill-box[data-skill="html"]{--bc:#c85a38}
.skill-box[data-skill="css"]{--bc:#3b72b8}
.skill-box[data-skill="js"]{--bc:#f0e04a;--bt:#1a1a1a}
.skill-box[data-skill="python"]{--bc:#3a6ea5}
.skill-box[data-skill="node"]{--bc:#3f7d3a}
.skill-box[data-skill="kotlin"]{--bc:#7f52ff}
.skills-container.swap .skill-box{animation:tileIn .55s var(--ease) both;animation-delay:calc(var(--i,0) * 80ms)}
@keyframes tileIn{from{opacity:0;transform:translateY(16px) scale(.98)}}

.projects-container{display:grid;grid-template-columns:repeat(auto-fill,minmax(320px,1fr));gap:24px}
.project-card{padding:0;overflow:hidden;display:flex;flex-direction:column}
.project-img{position:relative;height:210px;overflow:hidden;border-bottom:1px solid var(--line);background:#000}
.project-img img{width:100%;height:100%;object-fit:cover;transition:transform .5s}
.project-card:hover .project-img img{transform:scale(1.05)}
.project-overlay{position:absolute;inset:0;background:rgba(5,5,5,.78);display:grid;place-items:center;opacity:0;transition:opacity .3s}
.project-card:hover .project-overlay{opacity:1}
.project-links{display:flex;gap:14px}
.icon-link{width:48px;height:48px;border:1px solid var(--line2);background:var(--panel);display:grid;place-items:center;transition:background .35s var(--ease),color .35s var(--ease)}
.icon-link:hover{background:var(--fg);color:var(--bg)}
.project-content{padding:22px;display:flex;flex-direction:column;flex:1}
.project-content h3{font-size:18px;margin-bottom:10px}
.project-content p{color:var(--mut);font-size:13px;line-height:1.75}
.tech-stack{display:flex;flex-wrap:wrap;gap:8px;margin:18px 0}
.tech-stack span{border:1px solid var(--line);padding:5px 11px;font-size:11px;color:var(--mut)}
.project-actions{display:flex;flex-wrap:wrap;gap:12px;margin-top:auto}
.project-actions.vibentra-actions{flex-direction:column;align-items:stretch}
.project-actions-row{display:flex;flex-wrap:wrap;gap:12px}
.hidden-project{display:none}

.experience-container{display:grid;gap:22px;max-width:920px}
.exp-header{display:flex;align-items:center;gap:18px;flex-wrap:wrap}
.exp-icon{width:52px;height:52px;border:1px solid var(--line);display:grid;place-items:center;font-size:20px}
.exp-title{flex:1;min-width:180px}.exp-title h3{font-size:18px}
.exp-title h4{color:var(--mut);font-weight:500;font-size:14px}
.badge{border:1px solid var(--line);padding:6px 12px;font-size:12px;color:var(--mut);white-space:nowrap}
.exp-body{margin-top:22px;padding-top:20px;border-top:1px solid var(--line)}
.exp-body h4{font-size:14px;margin-bottom:12px}
.exp-body li{display:flex;gap:10px;color:var(--mut);font-size:13.5px;margin-bottom:8px}
.exp-body li i{color:var(--acc);margin-top:5px}

.contact-container{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.3fr);gap:24px}
.contact-info h3{font-size:22px;margin-bottom:10px}
.contact-info>p{color:var(--mut);font-size:14px;margin-bottom:26px}
.info-item{display:flex;align-items:center;gap:16px;margin-bottom:20px}
.info-item i{flex:none;width:46px;height:46px;border:1px solid var(--line);display:grid;place-items:center}
.info-item h4{font-size:13px;color:var(--mut);font-weight:500}
.info-item p{font-size:14px;word-break:break-word}
.contact-form{display:grid;gap:14px;align-content:start}
.input-box{display:grid;grid-template-columns:1fr 1fr;gap:14px}
.contact-form input,.contact-form textarea{width:100%;background:var(--bg);border:1px solid var(--line);color:var(--fg);padding:15px 16px;font:inherit;font-size:14px;outline:none;transition:border-color .25s}
.contact-form input:focus,.contact-form textarea:focus{border-color:var(--fg)}
.contact-form input::placeholder,.contact-form textarea::placeholder{color:var(--mut)}
.contact-form textarea{height:190px;resize:vertical}
.contact-form input[type=number]{appearance:textfield;-moz-appearance:textfield}
.contact-form input::-webkit-inner-spin-button{display:none}
.submit-btn{justify-self:start}

/* footer + floating buttons */
.footer{margin-top:90px;border-top:1px solid var(--line);background:var(--bg)}
.footer-container{display:grid;grid-template-columns:minmax(0,1.6fr) minmax(0,1fr);gap:40px;padding:60px var(--pad) 30px;max-width:1400px;margin:0 auto}
.footer-col h3{font-size:18px;margin-bottom:16px}.footer-col h3 span{color:var(--mut)}
.footer-col p{color:var(--mut);font-size:13px;max-width:48ch}
.footer-socials{display:flex;gap:12px;margin-top:20px}
.footer-socials a{width:42px;height:42px;border:1px solid var(--line);display:grid;place-items:center;transition:background .35s var(--ease),color .35s var(--ease)}
.footer-socials a:hover{background:var(--fg);color:var(--bg)}
.footer-col li{margin-bottom:10px;font-size:13px;color:var(--mut)}
.footer-col li a:hover{color:var(--fg)}.footer-col li i{margin-right:8px}
.footer-bottom{text-align:center;color:var(--mut);font-size:12px;padding:22px 20px 120px;border-top:1px solid var(--line)}
.back-to-top,.whatsapp-float{position:fixed;bottom:max(22px,env(safe-area-inset-bottom,0px));width:50px;height:50px;border:1px solid var(--line);background:var(--panel);display:grid;place-items:center;z-index:90;transition:opacity .4s var(--ease),transform .4s var(--ease),background .35s var(--ease),color .35s var(--ease)}
.back-to-top{left:20px;opacity:0;pointer-events:none;transform:translateY(10px)}
.back-to-top.active{opacity:1;pointer-events:auto;transform:none}
.whatsapp-float{right:20px;font-size:24px}
.back-to-top:hover,.whatsapp-float:hover{background:var(--fg);color:var(--bg)}

/* hanging ID card on an elastic lanyard (physics in script.js) */
.cardwrap{position:absolute;top:0;right:clamp(16px,7vw,140px);width:260px;height:100%;z-index:5;pointer-events:none}
.rig{position:absolute;left:50%;top:0;width:0;height:0;transform-origin:0 0}
.strap{position:absolute;transform-origin:50% calc(0px - var(--st));left:-27px;top:var(--st);width:54px;height:calc(var(--strap) - var(--st));background:repeating-linear-gradient(180deg,#1b1b1e 0 14px,#232327 14px 15px);border-left:1px solid #333;border-right:1px solid #333}
.hang{position:absolute;left:0;top:0;width:0;height:0}
.idcard{position:absolute;left:-130px;top:calc(var(--strap) + 52px);width:260px;height:380px;border-radius:16px;background:var(--card);color:var(--cardfg);box-shadow:0 30px 60px rgba(0,0,0,.5);overflow:hidden;touch-action:none;cursor:grab;user-select:none;-webkit-user-select:none;pointer-events:auto}
.idcard:active{cursor:grabbing}
.slot{margin:14px auto 0;width:84px;height:16px;border-radius:9px;background:#0a0a0a}
.ph{display:block;width:100%;height:236px;margin-top:6px;background:#f5f4ea;object-fit:cover;object-position:50% 14%;-webkit-user-drag:none}
.meta{padding:12px 18px}.meta b{display:block;font-size:19px;letter-spacing:.02em}.meta span{font-size:12px;color:#55555b}
.bar{height:22px;margin:8px 18px 0;background:repeating-linear-gradient(90deg,#111 0 2px,transparent 2px 5px,#111 5px 6px,transparent 6px 10px)}
.clip{position:absolute;left:-24px;top:calc(var(--strap) - 8px);width:48px;height:32px;border-radius:7px;background:linear-gradient(#9a9aa0,#505055)}
.ring{position:absolute;left:-14px;top:calc(var(--strap) + 16px);width:28px;height:42px;border:4px solid #b9b9bd;border-radius:50%}

/* projects: folder -> fanned cards -> detail popup */
.projects-data{display:none}
.folder-stage{position:relative;display:flex;justify-content:center;align-items:flex-end;padding-bottom:40px;transition:height 1s var(--ease)}
.folder-wrap{--fw:min(380px,78vw);--fh:calc(var(--fw)*.79);position:relative;width:var(--fw);height:var(--fh);flex:none}
.f-tab{position:absolute;top:-34px;left:44%;width:46%;height:50px;z-index:1;background:#4f7cdc;border-radius:20px 20px 0 0;display:grid;place-items:center;padding-bottom:4px;font-weight:800;font-size:18px;color:#e4ecff}
.f-back{position:absolute;inset:0;z-index:1;border-radius:22px;background:linear-gradient(#4f7cdc,#5a87ee);box-shadow:0 30px 60px rgba(0,0,0,.5)}
.papers{position:absolute;left:0;right:0;top:0;height:0;z-index:2}
.paper{position:absolute;left:50%;top:22px;width:44%;height:70%;border:4px solid #fff;border-radius:14px;background:#fff center top/cover no-repeat;box-shadow:0 8px 20px rgba(0,0,0,.3);transform:translate(calc(-50% + var(--px,0px)),0) rotate(var(--pr,0deg));transition:opacity .5s var(--ease),transform .9s var(--ease)}
.folder-wrap.open .paper{opacity:0;transform:translate(calc(-50% + var(--px,0px)),-40px) rotate(var(--pr,0deg))}
.hrow{position:absolute;z-index:2;left:50%;width:var(--rw,100%);margin-left:calc(var(--rw,100%) / -2);bottom:70%;height:var(--rowh,330px);overflow-x:auto;overflow-y:hidden;scrollbar-width:none;overscroll-behavior-x:contain;pointer-events:none;-webkit-mask-image:linear-gradient(90deg,transparent,#000 40px,#000 calc(100% - 40px),transparent);mask-image:linear-gradient(90deg,transparent,#000 40px,#000 calc(100% - 40px),transparent)}
.hrow::-webkit-scrollbar{display:none}
.folder-wrap.open .hrow{pointer-events:auto}
.hrow.dragging{cursor:grabbing;user-select:none;-webkit-user-select:none}
.hrow-in{display:flex;align-items:flex-end;justify-content:center;gap:18px;width:max-content;min-width:100%;height:100%;padding:44px 40px 98px}
.fcard{position:relative;flex:none;width:var(--cw,190px);height:var(--ch,240px);padding:0;border:5px solid #fff;border-radius:16px;overflow:hidden;background:#fff;cursor:pointer;box-shadow:0 12px 30px rgba(0,0,0,.4);opacity:0;pointer-events:none;transform:translateY(170px) scale(.88);will-change:transform,opacity;transition:transform .7s var(--ease-io) var(--d,0ms),opacity .45s ease var(--d,0ms),box-shadow .4s var(--ease)}
.folder-wrap.open .fcard{opacity:1;pointer-events:auto;transform:none;transition:transform 1s var(--ease) var(--d,0ms),opacity .6s ease var(--d,0ms),box-shadow .4s var(--ease)}
.folder-wrap.open .fcard:hover,.folder-wrap.open .fcard:focus-visible{transform:translateY(-14px) scale(1.04);transition-delay:0ms;box-shadow:0 22px 44px rgba(0,0,0,.55)}
.folder-wrap.settled .fcard{transition:transform .5s var(--ease),opacity .35s ease,box-shadow .4s var(--ease)}
.hnav{position:absolute;z-index:5;display:none;place-items:center;width:44px;height:44px;border:1px solid var(--line2);background:var(--panel);color:var(--fg);cursor:pointer;bottom:calc(70% + 76px + var(--ch,240px) / 2);transition:background .35s var(--ease),color .35s var(--ease),opacity .25s}
.hprev{left:calc(50% - var(--rw,100%) / 2 + 4px)}
.hnext{left:calc(50% + var(--rw,100%) / 2 - 48px)}
.folder-wrap.open.can-scroll .hnav{display:grid}
.hnav:hover:not(:disabled){background:var(--fg);color:var(--bg)}
.hnav:disabled{opacity:.25;cursor:default}
@media (max-width:760px){.hnav{display:none!important}}
.fcard img{width:100%;height:100%;object-fit:cover;object-position:top;display:block}
.fc-ov{position:absolute;left:0;right:0;bottom:0;padding:36px 12px 12px;text-align:left;color:#fff;background:linear-gradient(transparent,rgba(0,0,0,.9))}
.fc-ov b{display:block;font-size:14px;font-weight:800;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.fc-ov i{display:block;margin-top:2px;font-style:normal;font-size:10px;letter-spacing:.06em;text-transform:uppercase;color:var(--acc);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.f-front{position:absolute;left:0;right:0;bottom:0;top:30%;z-index:3;border-radius:22px;background:linear-gradient(160deg,#6f9cff,#5584ea 55%,#5a89ef);box-shadow:inset 0 1px 0 rgba(255,255,255,.4),0 -6px 24px rgba(0,0,0,.25);transform-origin:50% 100%;transition:transform 1s var(--ease)}
.folder-wrap:not(.open):hover .f-front{transform:translateY(-6px)}
.folder-wrap.open .f-front{transform:perspective(1200px) rotateX(-50deg)}
.f-toggle{position:absolute;z-index:4;left:0;right:0;bottom:0;top:-34px;border:0;background:none;border-radius:22px;cursor:pointer}
.folder-wrap.open .f-toggle{top:62%}

.pm[hidden]{display:none}
.pm{position:fixed;inset:0;z-index:1100;display:grid;place-items:center;padding:clamp(10px,3vw,40px)}
.pm-backdrop{position:absolute;inset:0;background:rgba(0,0,0,.74);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);opacity:0;transition:opacity .45s var(--ease)}
.pm.show .pm-backdrop{opacity:1}
.pm-panel{position:relative;width:min(1180px,100%);max-height:100%;display:flex;flex-direction:column;background:#000;border:1px solid #2a2a2e;border-radius:28px;overflow:hidden;opacity:0;transform:translateY(24px) scale(.97);will-change:transform,opacity;transition:opacity .45s var(--ease),transform .55s var(--ease)}
.pm.show .pm-panel{opacity:1;transform:none}
.pm-head{display:flex;align-items:center;gap:16px;padding:26px 30px;border-bottom:1px solid #1b1b1e}
.pm-dot{flex:none;width:14px;height:14px;border-radius:50%;background:#d6d6d6}
.pm-head h3{flex:1;font-size:clamp(18px,2.6vw,34px);line-height:1.2;font-weight:700;overflow-wrap:anywhere}
.pm-esc{border:1px solid #2a2a2e;border-radius:8px;padding:6px 12px;font:inherit;font-size:12px;color:var(--mut)}
.pm-x{width:52px;height:52px;border-radius:16px;border:1px solid #2a2a2e;background:#141416;color:var(--fg);font-size:20px;cursor:pointer}
.pm-body{flex:1;overflow:auto;padding:30px}
.pm-img{width:100%;aspect-ratio:16/9;object-fit:cover;object-position:top;border-radius:18px;background:#111;opacity:0;transition:opacity .7s var(--ease)}
.pm-img.loaded{opacity:1}
.pm-desc{margin:28px 0 34px;font-family:system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;font-size:clamp(15px,1.5vw,19px);line-height:1.7;color:#d6d6d6}
.pm-label{margin-bottom:16px;font-size:14px;font-weight:500;letter-spacing:.14em;text-transform:uppercase;color:var(--mut)}
.pm-chips{display:flex;flex-wrap:wrap;gap:12px;margin-bottom:34px}
.pm-chips span{background:#131316;border:1px solid #1f1f23;border-radius:12px;padding:12px 18px;font-size:14px;font-weight:700}
.pm-feat{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}
.pm-feat li{display:flex;gap:14px;background:#0b0b0c;border:1px solid #17171a;border-radius:12px;padding:20px 22px;font-size:15px}
.pm-feat li::before{content:"\2726"}
.pm-foot{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:16px;padding:22px 30px;border-top:1px solid #1b1b1e}
.pm-close{border:0;background:none;color:var(--mut);font:inherit;font-size:18px;cursor:pointer}
.pm-close:hover{color:var(--fg)}
.pm-actions{display:flex;flex-wrap:wrap;gap:14px}
.pm-btn{display:inline-flex;align-items:center;gap:12px;padding:16px 24px;border-radius:16px;background:#141416;border:1px solid #2a2a2e;font-size:15px;font-weight:700;transition:background .35s var(--ease),color .35s var(--ease)}
.pm-btn.primary{background:#2a2a2d;border-color:#4a4a50}
.pm-btn:hover{background:var(--fg);color:var(--bg)}
@media (max-width:760px){
.pm-head{padding:18px}.pm-esc{display:none}.pm-x{width:44px;height:44px}.pm-body{padding:18px}.pm-foot{padding:16px 18px}
.pm-feat{grid-template-columns:1fr}.pm-actions{width:100%}.pm-btn{flex:1 1 100%;justify-content:center}
}

@media (max-width:980px){
:root{--st:0px;--strap:130px}
.home{min-height:0;padding:50px var(--pad) 10px}
.cardwrap{position:relative;right:auto;top:auto;margin:10px auto 130px;height:540px}
.about-content,.contact-container,.footer-container{grid-template-columns:1fr}
.tagline{display:none}
}
@media (max-width:640px){
.dock{gap:4px;padding:9px;border-radius:22px}.dock a{width:36px;height:36px;border-radius:11px;font-size:15px}
.input-box{grid-template-columns:1fr}.btn-group{gap:14px}.btn{padding:15px 18px}
.back-to-top,.whatsapp-float{bottom:86px}.projects-container{grid-template-columns:1fr}
}
/* smoothness: staggered hero entrance, dock entrance, animated nav dot */
.home-content.reveal{opacity:1;transform:none}
.home-content.reveal>*{opacity:0;transform:translateY(28px);transition:opacity 1s var(--ease),transform 1s var(--ease);transition-delay:calc(var(--i,0) * 110ms)}
.home-content.reveal.active>*{opacity:1;transform:none}
.home-content>:nth-child(1){--i:1}.home-content>:nth-child(2){--i:2}.home-content>:nth-child(3){--i:3}.home-content>:nth-child(4){--i:4}.home-content>:nth-child(5){--i:5}.home-content>:nth-child(6){--i:6}
html.js .dock{opacity:0;translate:0 70px;transition:opacity .9s var(--ease) .3s,translate .9s var(--ease) .3s}
html.js body.ready .dock{opacity:1;translate:0 0}
.dock a::after{content:"";position:absolute;bottom:-10px;width:6px;height:6px;border-radius:50%;background:var(--acc);transform:scale(0);transition:transform .4s var(--ease)}
.dock a.active::after{transform:scale(1)}
.rig,.strap,.hang{will-change:transform}
/* certificates: auto-sliding stacked cards */
.certs-data{display:none}
.cstage{display:flex;flex-direction:column;align-items:center}
.cstack{position:relative;width:min(100%,980px);margin:0 auto}
.ccard{--tx:0%;--ty:0%;--s:1;--o:1;--dim:0;position:absolute;left:4%;top:0;display:block;width:min(80%,720px);aspect-ratio:1.42;border-radius:28px;overflow:hidden;border:2px solid rgba(255,255,255,.55);background:#f3f3f6;box-shadow:0 30px 60px rgba(0,0,0,.5);color:#fff;cursor:pointer;opacity:var(--o);z-index:var(--z,0);transform:translate(var(--tx),var(--ty)) scale(var(--s));will-change:transform,opacity;transition:transform .95s var(--ease),opacity .95s var(--ease),translate .4s var(--ease)}
.ccard::after{content:"";position:absolute;inset:0;background:#000;opacity:var(--dim);transition:opacity .95s var(--ease);pointer-events:none}
.ccard[data-s="0"]{--tx:24%;--ty:12%;--s:1;--o:1;--dim:0;--z:30}
.ccard[data-s="0"]:hover{translate:0 -8px}
.ccard[data-s="1"]{--tx:12%;--ty:6%;--s:.95;--o:.92;--dim:.45;--z:20}
.ccard[data-s="2"]{--tx:0%;--ty:0%;--s:.9;--o:.65;--dim:.65;--z:10}
.ccard[data-s="h"]{--tx:-4%;--ty:-5%;--s:.86;--o:0;--dim:.8;--z:0;pointer-events:none}
.ccard img{width:100%;height:100%;object-fit:contain;display:block;-webkit-user-drag:none}
.cinfo{position:absolute;left:0;right:0;bottom:0;z-index:1;padding:70px 28px 24px;background:linear-gradient(transparent,rgba(0,0,0,.82))}
.cinfo b{display:block;font-size:clamp(15px,2.2vw,28px);font-weight:800;line-height:1.2}
.cinfo span{display:flex;align-items:center;gap:10px;margin-top:8px;font-size:clamp(11px,1.3vw,16px);color:rgba(255,255,255,.78)}
.cdots{display:flex;gap:4px;margin-top:34px}
.cdots button{padding:8px 3px;border:0;background:none;cursor:pointer}
.cdots .pip{position:relative;display:block;width:10px;height:10px;border-radius:99px;border:1px solid var(--line2);overflow:hidden;transition:width .5s var(--ease),border-color .3s}
.cdots .on .pip{width:44px;border-color:var(--fg)}
.cdots .f{position:absolute;inset:0;background:var(--fg);transform:scaleX(0);transform-origin:left}
.cdots .on .f{animation:cfill 3s linear forwards}
.cstage.paused .cdots .on .f{animation-play-state:paused}
@keyframes cfill{to{transform:scaleX(1)}}
@media (max-width:640px){
.ccard{width:78%;border-radius:20px}
.ccard[data-s="0"]{--tx:22%}.ccard[data-s="1"]{--tx:11%}
.cinfo{padding:46px 16px 14px}
}
@media (max-width:900px){
.core-row{grid-template-columns:repeat(3,1fr)}
.timeline::before{left:15px}
.timeline-item{display:block;padding-left:44px;margin-bottom:34px}
.timeline-dot{left:15px;top:34px}
.timeline-content{width:100%;padding:24px 22px}
.timeline-year{position:static;transform:none;order:-1;align-self:flex-start;margin:0 0 14px;padding:9px 18px;font-size:14px}
.timeline-item:nth-child(even) .timeline-year{right:auto}
.timeline-item.reveal:nth-child(odd),.timeline-item.reveal:nth-child(even){transform:translateY(32px)}
}
@media (max-width:760px){
.core-tile{height:96px;font-size:44px}
.sk-tab{padding:13px 20px;font-size:15px}
.skill-box{min-height:190px}
}
@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important}.reveal{opacity:1;transform:none}html{scroll-behavior:auto}}
