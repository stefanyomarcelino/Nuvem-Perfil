
document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("formLogin");
    const mensagem = document.getElementById("mensagem");

    form.addEventListener("submit", function (event) {
        event.preventDefault();

        const usuario = document.getElementById("usuario").value;
        const senha = document.getElementById("senha").value;

        const usuarioCorreto = "stefany";
        const senhaCorreta = "123456";

        if (usuario === usuarioCorreto && senha === senhaCorreta) {
            mensagem.innerHTML = `<p class="sucesso">Login realizado com sucesso!</p>`;
        } else {
            mensagem.innerHTML = `<p class="erro">Usuário ou senha incorretos.</p>`;
        }
    });

    form.addEventListener("reset", function () {
        mensagem.innerHTML = ``;
    });
});

