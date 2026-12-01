/*
Descricao: Use a documentação do HTML, CSS e Javascript na w3schools para:
Criar uma tela de login contendo entrada de usuário como email, senha com campos ocultos, link para cadastro (não precisa ir para página alguma), link para resgate de senha (não precisa de página), validação de formulário com javascript.
nome_arquivo: script.js
nome_exercicio: Aula 13 - Elementos Avançados de Formulário
nome_aluno: Lucas Samoel Bento de Farias
email_aluno: lucas.farias5@aluno.cps.sp.gov.br
turma: WEBI-ISW028-A
*/
const formLogin = document.getElementById("formLogin");

if (formLogin) {

    formLogin.addEventListener("submit", function(event) {

        event.preventDefault();

        const email = document.getElementById("email").value;
        const senha = document.getElementById("senha").value;
        const mensagem = document.getElementById("mensagemLogin");

        if (email === "" || senha === "") {

            mensagem.textContent = "Preencha todos os campos.";
            mensagem.style.color = "red";

        } else if (senha.length < 6) {

            mensagem.textContent = "A senha deve ter pelo menos 6 caracteres.";
            mensagem.style.color = "red";

        } else {

            mensagem.textContent = "Login realizado com sucesso!";
            mensagem.style.color = "green";

            setTimeout(function() {
                window.location.href = "perfil.html";
            }, 1000);

        }

    });

}



const formPerfil = document.getElementById("formPerfil");

if (formPerfil) {

    formPerfil.addEventListener("submit", function(event) {

        event.preventDefault();

        const interesses = document.querySelectorAll(
            'input[name="interesses"]:checked'
        );

        const periodo = document.querySelector(
            'input[name="periodo"]:checked'
        );

        const mensagem = document.getElementById("mensagemPerfil");

        if (!periodo) {

            mensagem.textContent = "Selecione um período de trabalho.";
            mensagem.style.color = "red";

        } else if (interesses.length === 0) {

            mensagem.textContent = "Selecione pelo menos uma área de interesse.";
            mensagem.style.color = "red";

        } else {

            mensagem.textContent = "Cadastro realizado com sucesso!";
            mensagem.style.color = "green";

            formPerfil.reset();

        }

    });

}
