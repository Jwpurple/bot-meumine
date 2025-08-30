const mineflayer = require('mineflayer');
const Vec3 = require('vec3');
const express = require('express');

const app = express();
const PORT = process.env.PORT || 3000;

// Pequeno web server para UptimeRobot
app.get('/', (req, res) => res.send('Bot online!'));
app.listen(PORT, () => console.log(`Web server rodando na porta ${PORT}`));

// Função para criar o bot
function criarBot() {
  const bot = mineflayer.createBot({
    host: 'Gabriel252525-b-YMf1.aternos.me', // sem espaço no começo
    port: 25541,
    username: 'carlinhosmaia2',
    version: '1.20.2' // versão compatível
  });

  bot.on('login', () => {
    console.log('Bot conectado!');
    andarAleatorio(bot);
  });

  bot.on('error', err => console.log('Erro do bot:', err));

  bot.on('end', () => {
    console.log('Bot desconectado, tentando reconectar em 10s...');
    setTimeout(criarBot, 10000);
  });
}

// Função para andar aleatoriamente
function andarAleatorio(bot) {
  if (!bot.entity) return;

  const dx = Math.floor(Math.random() * 5 - 2);
  const dz = Math.floor(Math.random() * 5 - 2);
  const destino = bot.entity.position.offset(dx, 0, dz);


  setTimeout(() => andarAleatorio(bot), Math.random() * 5000 + 5000);
}

// Inicializa o bot
criarBot();
