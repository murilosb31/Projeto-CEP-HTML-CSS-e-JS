async function usarAPI() {
      let cep = document.getElementById("cep").value;
      let elementoRetorno = document.getElementById("saida");

    const url = `https://viacep.com.br/ws/${cep}/json/`;

    try {
        const resposta = await fetch(url);
        const dados = await resposta.json();
        console.log(dados);

        if (dados.erro) {
            elementoRetorno.textContent = "deu ruim aqui";
            return;
        }
 //elementoRetorno.textContent = JSON.stringify(dados); esse codigo faz aparecer como se fosse uma string com todos os valores do objeto
elementoRetorno.innerHTML = `
      <p>CEP: ${dados.cep}</p>
      <p>Logradouro: ${dados.logradouro}</p>
      <p>Bairro: ${dados.bairro}</p>
      <p>Cidade: ${dados.localidade}</p>
      <p>UF: ${dados.uf}</p> `;


  } catch (e) {
    elementoRetorno.textContent = "Erro ao buscar CEP!";
  }
    }
