// LUMEN DADOS - JavaScript
// Partes: 1. Acessibilidade  2. Menu  3. Abas  4. Pesquisa  5. Carrossel  6. Formulários
//         7. Senhas (mostrar e conferir)  8. Dashboard de vendas  7. Dashboard


// 1. ACESSIBILIDADE: tema e tamanho da fonte
var html = document.documentElement;
var tamanho = 1;

function trocarTema(botao) {
  var escuro = html.dataset.tema === 'escuro';
  html.dataset.tema = escuro ? 'claro' : 'escuro';
  botao.textContent = escuro ? 'Modo escuro' : 'Modo claro';
}

function mudarFonte(valor) {
  tamanho = Math.min(1.5, Math.max(0.875, tamanho + valor));
  html.style.setProperty('--fonte', tamanho);
}

var botaoTema = document.getElementById('botao-tema');
if (botaoTema) {
  botaoTema.onclick = function () { trocarTema(botaoTema); };
  document.getElementById('fonte-maior').onclick = function () { mudarFonte(0.125); };
  document.getElementById('fonte-menor').onclick = function () { mudarFonte(-0.125); };
}


// 2. MENU (celular)
var botaoMenu = document.getElementById('botao-menu');
if (botaoMenu) {
  botaoMenu.onclick = function () {
    var aberto = document.getElementById('menu').classList.toggle('aberto');
    botaoMenu.setAttribute('aria-expanded', aberto);
  };
}


// 3. ABAS 
var botoesAba = document.querySelectorAll('.abas button');

botoesAba.forEach(function (botao) {
  botao.onclick = function () {
    // desativa todas as abas e painéis
    botoesAba.forEach(function (b) { b.classList.remove('ativo'); b.setAttribute('aria-selected', 'false'); });
    document.querySelectorAll('.painel').forEach(function (p) { p.classList.remove('ativo'); });
    // ativa a aba clicada e o painel dela
    botao.classList.add('ativo');
    botao.setAttribute('aria-selected', 'true');
    document.getElementById(botao.dataset.painel).classList.add('ativo');
    if (campoBusca) pesquisar();   // só existe na página principal
  };
});


// 4. PESQUISA 
var campoBusca = document.getElementById('busca');

function pesquisar() {
  var texto = campoBusca.value.toLowerCase();
  var itens = document.querySelectorAll('.painel.ativo .item');
  var encontrados = 0;

  itens.forEach(function (item) {
    var combina = item.textContent.toLowerCase().includes(texto);
    item.hidden = !combina;
    if (combina) encontrados++;
  });

  document.getElementById('resultado').textContent = encontrados + ' resultado(s) nesta aba';
}

if (campoBusca) {
  campoBusca.oninput = pesquisar;
  pesquisar();
}


// 5. CARROSSEL 
var slides = document.querySelectorAll('.slide');
var atual = 0;

function mostrarSlide(numero) {
  slides[atual].classList.remove('ativo');
  atual = (numero + slides.length) % slides.length;   // volta ao início/fim
  slides[atual].classList.add('ativo');
}

if (slides.length > 0) {
  document.querySelector('.anterior').onclick = function () { mostrarSlide(atual - 1); };
  document.querySelector('.proximo').onclick  = function () { mostrarSlide(atual + 1); };
}


// 6. FORMULÁRIOS (contato e login)
document.querySelectorAll('form').forEach(function (form) {
  form.onsubmit = function (evento) {
    evento.preventDefault();
    form.classList.add('validado');
    var aviso = form.querySelector('.aviso');

    if (form.checkValidity()) {
      aviso.className = 'aviso ok';
      aviso.textContent = form.dataset.sucesso;
      form.reset();
      form.classList.remove('validado');
    } else {
      aviso.className = 'aviso erro-geral';
      aviso.textContent = 'Preencha os campos destacados.';
    }
  };
});



//  8. DASHBOARD DE VENDAS (dados fictícios) 
// Na vida real, esses números viriam da planilha já tratada.
var nomesMeses = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'];
var vendas = [62, 48, 58, 66, 79, 71, 55, 63, 68, 74, 96, 118];   // R$ mil
var campanhas = ['Liquidação de verão', 'Volta às aulas', 'Semana do Consumidor', 'Especial de outono', 'Mês das Mães', 'Festa junina',
                 'Liquidação de inverno', 'Mês dos Pais', 'Semana do Cliente', 'Mês das Crianças', 'Black Friday', 'Natal'];

function mil(valor) {
  return 'R$ ' + valor.toLocaleString('pt-BR', { maximumFractionDigits: 1 }) + ' mil';
}

if (document.getElementById('grafico')) {
  // 1. Cálculos
  var total = vendas.reduce(function (soma, v) { return soma + v; }, 0);
  var media = total / vendas.length;
  var maiorValor = Math.max.apply(null, vendas);
  var menorValor = Math.min.apply(null, vendas);
  var iMaior = vendas.indexOf(maiorValor);
  var iMenor = vendas.indexOf(menorValor);

  // 2. Indicadores (os quatro quadros do topo)
  document.getElementById('kpi-total').textContent = mil(total);
  document.getElementById('kpi-media').textContent = mil(media);
  document.getElementById('kpi-melhor-nome').textContent = 'Melhor mês: ' + nomesMeses[iMaior];
  document.getElementById('kpi-melhor').textContent = mil(maiorValor);
  document.getElementById('kpi-pior-nome').textContent = 'Menor mês: ' + nomesMeses[iMenor];
  document.getElementById('kpi-pior').textContent = mil(menorValor);

  // 3. Gráfico de barras: uma coluna por mês
  var grafico = document.getElementById('grafico');
  var eixo = document.getElementById('eixo');
  var tabela = document.querySelector('#tabela tbody');

  vendas.forEach(function (valor, i) {
    var coluna = document.createElement('div');
    coluna.className = 'coluna' + (i === iMenor ? ' menor' : '') + (i === iMaior ? ' maior' : '');
    coluna.title = nomesMeses[i] + ': ' + mil(valor);
    coluna.innerHTML = '<span class="valor">' + valor + '</span><div class="barra" style="height:' + (valor / maiorValor * 85) + '%"></div>';
    grafico.appendChild(coluna);

    eixo.innerHTML += '<span data-curto="' + nomesMeses[i][0] + '">' + nomesMeses[i].slice(0, 3) + '</span>';
    tabela.innerHTML += '<tr><td>' + nomesMeses[i] + '</td><td>' + valor + '</td></tr>';
  });

  grafico.setAttribute('aria-label', 'Gráfico de barras das vendas por mês, em milhares de reais. O menor mês é ' +
    nomesMeses[iMenor] + ', com ' + mil(menorValor) + ', e o maior é ' + nomesMeses[iMaior] + ', com ' + mil(maiorValor) + '.');

  // 4. Sugestão de promoção para o mês mais fraco
  var abaixo = Math.round((media - menorValor) / media * 100);
  var ganho = media - menorValor;
  var ganhoPct = Math.round(ganho / menorValor * 100);

  document.getElementById('promocao').innerHTML =
    '<h4>Promoção sugerida para ' + nomesMeses[iMenor] + '</h4>' +
    '<p>' + nomesMeses[iMenor] + ' foi o mês mais fraco: vendeu ' + abaixo + '% abaixo da média mensal.</p>' +
    '<p><strong>Campanha "' + campanhas[iMenor] + '":</strong> 15% de desconto nos 10 produtos mais vendidos, ' +
    'frete grátis acima de R$ 150 e divulgação por e-mail e redes sociais 10 dias antes.</p>' +
    '<p><strong>Meta:</strong> levar ' + nomesMeses[iMenor] + ' até a média do ano (' + mil(media) + ') ' +
    'adicionaria ' + mil(ganho) + ' (+' + ganhoPct + '%) e o total do ano iria para ' + mil(total + ganho) + '.</p>';
}
