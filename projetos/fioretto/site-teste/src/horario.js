// Diz se uma loja está aberta agora, pelo horário de Brasília.
// "horas" vem do site antigo: [{ d: [dias, 0 = domingo], o: "12:00", c: "22:00" }]

const DIAS = ["domingo", "segunda", "terça", "quarta", "quinta", "sexta", "sábado"];

// Dia da semana e minuto do dia agora, em São Paulo (vale para ES e RJ)
export function agora() {
  const partes = new Intl.DateTimeFormat("en-US", { timeZone: "America/Sao_Paulo", weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(new Date());
  const v = Object.fromEntries(partes.map((p) => [p.type, p.value]));
  return { dia: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(v.weekday), minuto: Number(v.hour) * 60 + Number(v.minute) };
}

const min = (h) => { const [a, b] = h.split(":").map(Number); return a * 60 + b; };
// "às 22h" ou "à meia-noite"
const as = (m) => (m % 1440 === 0 ? "à meia-noite" : `às ${hora(m)}`);
const hora = (m) => { m %= 1440; const h = Math.floor(m / 60), r = m % 60; return h === 0 && r === 0 ? "meia-noite" : `${h}h${r ? String(r).padStart(2, "0") : ""}`; };

// Devolve { aberta: true/false/null, texto }. null = a loja não informou horário no site.
export function estadoDaLoja(horas, { dia, minuto } = agora()) {
  if (!horas || !horas.length) return { aberta: null, texto: "Horário: consulte a loja" };
  for (const h of horas) {
    const o = min(h.o), c = min(h.c);
    // aberta hoje
    if (h.d.includes(dia) && minuto >= o && minuto < c) return { aberta: true, texto: `Aberta agora · fecha ${as(c)}` };
    // aberta desde ontem, passando da meia-noite
    if (c > 1440 && h.d.includes((dia + 6) % 7) && minuto < c - 1440) return { aberta: true, texto: `Aberta agora · fecha ${as(c)}` };
  }
  // próxima abertura nos próximos 7 dias
  for (let soma = 0; soma < 8; soma++) {
    const d = (dia + soma) % 7;
    const hoje = horas.filter((h) => h.d.includes(d)).map((h) => min(h.o)).filter((o) => soma > 0 || o > minuto).sort((a, b) => a - b);
    if (hoje.length) return { aberta: false, texto: `Fechada · abre ${soma === 0 ? "hoje" : soma === 1 ? "amanhã" : DIAS[d]} ${as(hoje[0])}` };
  }
  return { aberta: false, texto: "Fechada" };
}

// Distância em km entre dois pontos [lat, lon]
export function distanciaKm([a, b], [c, d]) {
  const r = Math.PI / 180, x = Math.sin(((c - a) * r) / 2) ** 2 + Math.cos(a * r) * Math.cos(c * r) * Math.sin(((d - b) * r) / 2) ** 2;
  return 6371 * 2 * Math.asin(Math.sqrt(x));
}

// Pede a localização ao navegador (nada sai do aparelho)
export function minhaPosicao() {
  return new Promise((ok, falha) => {
    if (!navigator.geolocation) return falha(new Error("sem-gps"));
    navigator.geolocation.getCurrentPosition((p) => ok([p.coords.latitude, p.coords.longitude]), falha, { timeout: 10000, maximumAge: 600000 });
  });
}
