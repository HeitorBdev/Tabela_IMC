function calcularICM() {
  const peso = parseFloat(document.getElementById("peso").value);
  const altura = parseFloat(document.getElementById("altura").value);

  if (isNaN(peso) || isNaN(altura) || altura <= 0) {
    alert("Por favor, insira valores válidos para peso e altura.");
    return;
  }

  const imc = peso / (altura * altura);
  let categoria = "";
  let comentario = "";
  let coresDegrade = [];
  let imagem = "";

  if (imc <= 18.5) {
    categoria = "Abaixo do Normal";
    comentario = `
      ⚠️ Seu IMC está abaixo do recomendado para sua altura.<br>
      💛 Que tal buscar formas saudáveis de nutrir seu organismo?<br><br>
      👉 <a href="https://www.tuasaude.com/dieta-para-engordar/" target="_blank">Ver dicas para ganhar peso com saúde</a><br>
      🩺 <a href="https://www.cff.org.br/pagina/cadastro-de-profissionais/408" target="_blank">Falar com um profissional (CFF)</a>
    `;
    coresDegrade = ['#0077b6', '#0096c7'];
    imagem = "magro.png";
  } else if (imc < 24.9) {
    categoria = "Normal";
    comentario = `
      ✅ Seu IMC está dentro da faixa considerada saudável pela OMS.<br>
      🌿 Continue mantendo bons hábitos e cuide bem do corpo e da mente!<br><br>
      👉 <a href="https://viverbem.unimed.coop.br/saude-em-pauta/cuidados-especificos/10-passos-para-uma-vida-mais-saudavel/" target="_blank">Ver dicas para manter o bem-estar</a>
    `;
    coresDegrade = ['#0077b6', '#0096c7', '#43aa8b', '#90be6d'];
    imagem = "normal.png";
  } else if (imc < 29.9) {
    categoria = "Sobrepeso";
    comentario = `
      ⚠️ Seu IMC indica um leve sobrepeso.<br>
      ✨ Pequenas mudanças podem gerar grandes resultados!<br><br>
      👉 <a href="https://www.paho.org/pt/topicos/alimentacao-saudavel" target="_blank">Dicas da OPAS para melhorar seus hábitos</a><br>
      🤝 <a href="https://www.crn3.org.br/encontre-nutricionista/" target="_blank">Encontre um nutricionista (CRN-3)</a>
    `;
    coresDegrade = ['#0077b6', '#0096c7', '#43aa8b', '#90be6d','#f9c74f'];
    imagem = "sobrepeso.png";
  } else if (imc < 34.9) {
    categoria = "Obesidade Grau I";
    comentario = `
      ⚠️ Seu IMC está na faixa de obesidade grau I.<br>
      💙 Que tal dar um primeiro passo com acompanhamento adequado?<br><br>
      👉 <a href="https://www.saude.rj.gov.br/obesidade" target="_blank">Ver orientações da Saúde-RJ</a><br>
      👩‍⚕️ <a href="http://buscasaude.prefeitura.sp.gov.br/" target="_blank">Agendar avaliação na sua cidade</a>
    `;
    coresDegrade = ['#0077b6', '#0096c7', '#43aa8b', '#90be6d','#f9c74f', '#f3722c', '#f94144'];
    imagem = "obesidade1.png";
  } else if (imc < 39.9) {
    categoria = "Obesidade Grau II";
    comentario = `
      ⚠️ IMC elevado exige atenção redobrada, mas com apoio tudo é possível.<br>
      🌟 Comece com passos pequenos e consistentes.<br><br>
      👉 <a href="https://aps.saude.gov.br/ape/prevencao-e-promocao/auto-cuidado" target="_blank">Plano de autocuidado (Ministério da Saúde)</a><br>
      🩺 <a href="https://www.fnn.org.br/" target="_blank">Federação Nacional dos Nutricionistas</a>
    `;
    coresDegrade = ['#0077b6', '#0096c7', '#43aa8b', '#90be6d','#f9c74f', '#f3722c', '#f94144', '#ef476f', '#d62828'];
    imagem = "obesidade2.png";
  } else {
    categoria = "Obesidade Grau III";
    comentario = `
      ⚠️ Seu IMC está elevado e requer acompanhamento especializado.<br>
      💚 Cuide-se com gentileza — toda jornada começa com o primeiro passo.<br><br>
      👉 <a href="https://abeso.org.br/" target="_blank">Associação Brasileira para o Estudo da Obesidade</a><br>
      🤝 <a href="https://www.cremesp.org.br/?siteAcao=PesquisaMedico" target="_blank">Buscar médicos no CRM</a>
    `;
    coresDegrade = ['#0077b6', '#0096c7', '#43aa8b', '#90be6d','#f9c74f', '#f3722c', '#f94144', '#ef476f', '#d62828', '#6a040f', '#9d0208'];
    imagem = "obesidade3.png";
  }

  // Resultado numérico
  document.getElementById("IMC").textContent = "Seu IMC é: " + imc.toFixed(2);

  // Resultado descritivo
  const resultadoDiv = document.getElementById("resultadoVisual");
  resultadoDiv.innerHTML = `
    <p class="categoria">${categoria}</p>
    <p class="comentario">${comentario}</p>
  `;
  resultadoDiv.style.backgroundColor = coresDegrade[coresDegrade.length - 1];
  resultadoDiv.style.color = "white";

  // Barra de progresso com degradê
  const barra = document.getElementById("barraProgresso");
  const largura = Math.min(Math.max(imc, 10), 50) * 2 + "%";
  barra.style.width = largura;
  barra.style.height = "100%";
  barra.style.borderRadius = "10px";
  barra.style.background = `linear-gradient(to right, ${coresDegrade.join(', ')})`;
  barra.style.transition = "width 0.5s ease, background 0.5s ease";

  // Avatar
  const avatar = document.getElementById("avatar");
  avatar.src = imagem;
  avatar.style.display = "block";
}

function reiniciar() {
  document.getElementById("peso").value = "";
  document.getElementById("altura").value = "";
  document.getElementById("IMC").textContent = "";
  document.getElementById("resultadoVisual").innerHTML = "";
  document.getElementById("barraProgresso").style.width = "0";
  document.getElementById("avatar").style.display = "none";
  document.getElementById("peso").focus();
}

function compartilharResultado() {
  const imc = document.getElementById("IMC").textContent;
  const resultado = document.getElementById("resultadoVisual").innerText;
  const texto = `${imc}\n${resultado}`;

  navigator.clipboard.writeText(texto).then(() => {
    alert("Resultado copiado para a área de transferência!");
  }).catch(err => {
    alert("Erro ao copiar: " + err);
  });
}