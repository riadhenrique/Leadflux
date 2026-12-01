// LeadFlux - interatividade (Vanilla JS)
const WHATS = '5551999999999'; // troque pelo número real (DDI+DDD+número)

// RF01: menu hambúrguer acessível
const btnMenu = document.getElementById('menu-btn');
const menu = document.getElementById('menu');
btnMenu.addEventListener('click', () => {
  const aberto = menu.classList.toggle('aberto');
  btnMenu.setAttribute('aria-expanded', aberto);
});
menu.addEventListener('click', e => {
  if (e.target.tagName === 'A') { menu.classList.remove('aberto'); btnMenu.setAttribute('aria-expanded', 'false'); }
});

const form = document.getElementById('form-orcamento');
const campos = {
  nome: document.getElementById('nome'),
  email: document.getElementById('email'),
  telefone: document.getElementById('telefone')
};

// RNF06: sanitização básica contra XSS
const limpar = txt => txt.replace(/[<>"'`]/g, '').trim();

// RF08: máscara de telefone (11) 91234-5678
campos.telefone.addEventListener('input', e => {
  let v = e.target.value.replace(/\D/g, '').slice(0, 11);
  if (v.length > 6) v = `(${v.slice(0,2)}) ${v.slice(2, v.length > 10 ? 7 : 6)}-${v.slice(v.length > 10 ? 7 : 6)}`;
  else if (v.length > 2) v = `(${v.slice(0,2)}) ${v.slice(2)}`;
  else if (v.length) v = `(${v}`;
  e.target.value = v;
});

function validar(campo) {
  const valor = limpar(campo.value);
  let msg = '';
  if (!valor) msg = 'Preencha este campo.';
  else if (campo === campos.nome && valor.length < 3) msg = 'Digite seu nome completo.';
  else if (campo === campos.email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(valor)) msg = 'Digite um e-mail válido, como nome@email.com.';
  else if (campo === campos.telefone && campo.value.replace(/\D/g, '').length < 10) msg = 'Digite o telefone com DDD.';
  document.getElementById('erro-' + campo.id).textContent = msg;
  campo.setAttribute('aria-invalid', msg ? 'true' : 'false');
  return !msg;
}

// Validação em tempo real
Object.values(campos).forEach(c => c.addEventListener('blur', () => validar(c)));

// RF07/RF09: envio com feedback
form.addEventListener('submit', e => {
  e.preventDefault();
  const resultados = Object.values(campos).map(validar);
  if (resultados.includes(false)) {
    Object.values(campos).find(c => c.getAttribute('aria-invalid') === 'true').focus();
    return;
  }
  const ok = document.getElementById('sucesso');
  ok.textContent = `Obrigado, ${limpar(campos.nome.value).split(' ')[0]}! Recebemos seu pedido e entraremos em contato em breve.`;
  ok.hidden = false;
  form.reset();
  ok.focus();
});

// RF05: botões de plano preenchem o formulário
document.querySelectorAll('[data-plano]').forEach(b => b.addEventListener('click', () => {
  document.getElementById('pacote').value = b.dataset.plano;
  document.getElementById('contato').scrollIntoView();
  document.getElementById('nome').focus({ preventScroll: true });
}));

// RF09: atalho WhatsApp
document.querySelectorAll('.js-zap').forEach(a => {
  a.href = `https://wa.me/${WHATS}?text=${encodeURIComponent('Olá! Quero um orçamento de landing page.')}`;
});
document.getElementById('ano').textContent = new Date().getFullYear();
