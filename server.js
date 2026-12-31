const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const path = require('path');
const app = express();
const server = http.createServer(app);
const io = new Server(server);
app.use(express.static(path.join(__dirname, 'public')));
app.get('/healthz', (_req, res) => res.status(200).send('ok'));
const lobbies = new Map();
function code() { return Math.random().toString(36).slice(2, 7).toUpperCase(); }
io.on('connection', socket => {
  socket.on('createLobby', ({name}, done) => {
    const id = code(); lobbies.set(id, { host: socket.id, players: new Map() });
    socket.join(id); socket.data.lobby = id;
    lobbies.get(id).players.set(socket.id, {id:socket.id,name:name||'Spieler',x:0,z:0,age:0});
    done?.({ok:true,code:id}); io.to(id).emit('players', [...lobbies.get(id).players.values()]);
  });
  socket.on('joinLobby', ({code:id,name}, done) => {
    const lobby = lobbies.get(String(id||'').toUpperCase());
    if (!lobby) return done?.({ok:false,error:'Lobby nicht gefunden.'});
    socket.join(String(id).toUpperCase()); socket.data.lobby = String(id).toUpperCase();
    lobby.players.set(socket.id,{id:socket.id,name:name||'Spieler',x:0,z:0,age:0});
    done?.({ok:true,code:String(id).toUpperCase()}); io.to(socket.data.lobby).emit('players',[...lobby.players.values()]);
  });
  socket.on('state', state => {
    const id=socket.data.lobby, lobby=lobbies.get(id); if(!lobby||!lobby.players.has(socket.id)) return;
    const p=lobby.players.get(socket.id); p.x=Number(state.x)||0; p.z=Number(state.z)||0; p.age=Number(state.age)||0;
    socket.to(id).emit('playerMoved',{id:socket.id,...p});
  });
  socket.on('disconnect',()=>{
    const id=socket.data.lobby, lobby=lobbies.get(id); if(!lobby) return;
    lobby.players.delete(socket.id); if(!lobby.players.size) lobbies.delete(id); else io.to(id).emit('players',[...lobby.players.values()]);
  });
});
const port=process.env.PORT||3000;
server.listen(port, '0.0.0.0', () => console.log(`LIFE CITY läuft auf Port ${port}`));
