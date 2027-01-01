// utilizando uma API publica chamada JSONPlaceholder;

// primeiros contatos com fetch;

// fetch retorna sempre uma promise;

const resposta = fetch('https://jsonplaceholder.typicode.com/users')
  .then((res) => {
    return res.json();
  })
  .then((res) => {
    // console.log(res);
  });

// console.log(resposta);

// funçao buscar usuario;

const buscarUsuario = async (name) => {
  const res = await fetch('https://jsonplaceholder.typicode.com/users/999');

  // informaçoes http;

  // headers: informaçoes extras sobre a resposta

  console.log(res.headers);

  if (!res.ok) {
    throw new Error(`HTTP: ${res.statusText}, ${res.status}`);
  }

  const users = await res.json().then((users) => {
    let user = users.find((u) => u.name === name);

    if (user) {
      return user;
    } else {
      throw new Error('Usuario não encontrado');
    }
  });
  return users;
};

const executar = async () => {
  try {
    const user = await buscarUsuario('Leanne Graham');

    console.log(user);
  } catch (error) {
    console.log(`Erro encontrado: ${error.message}`);
  }
};

executar();



// difereça erro http e erros de conexao;

// erros http: pagina nao encontrada, usuario nao autenticado, erro interno do servidor;

// erros de conexao: servidor sem conexao com internet, problemas de rede, falaha ao estabelecer a conexao;
