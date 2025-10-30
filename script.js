function navegar(telaId) {
    document.querySelectorAll('.tela').forEach(tela => tela.classList.remove('ativa'));
    document.getElementById(telaId).classList.add('ativa');
  
    if (telaId === "painel") atualizarPainel();
  }
  
  function fazerLogin(event) {
    event.preventDefault();
    const usuario = document.getElementById("usuario").value;
    const senha = document.getElementById("senha").value;
  
    if (usuario === "admin" && senha === "1234") {
      localStorage.setItem("usuarioLogado", usuario);
      document.getElementById("mensagem-login").textContent = "Login realizado com sucesso!";
    } else {
      document.getElementById("mensagem-login").textContent = "Usuário ou senha incorretos.";
    }
  }
  
  function atualizarPainel() {
    const usuario = localStorage.getItem("usuarioLogado");
    document.getElementById("usuario-logado").textContent = usuario || "Nenhum";
  }
  
  function sair() {
    localStorage.removeItem("usuarioLogado");
    document.getElementById("usuario-logado").textContent = "Nenhum";
    navegar("login");
  }
  
  function enviarMensagem(event) {
    event.preventDefault();
    document.getElementById("mensagem-contato").textContent =
      "Mensagem enviada! Entraremos em contato em breve.";
  }
  
  function finalizarLocacao() {
    document.getElementById("mensagem-carrinho").textContent = "Locação finalizada com sucesso!";
  }
  