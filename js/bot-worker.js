importScripts('bot-engine.js');onmessage=function(e){postMessage({m:think(e.data.P,e.data.elo,e.data.lim,e.data.sty),id:e.data.id})}
