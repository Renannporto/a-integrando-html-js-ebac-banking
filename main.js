const form = document.getElementById("form-deposito");
const nomeBeneficiario = document.getElementById("nome-beneficiario");
let formEvalido = false; //criamos uma variavel dizendo se o formulario é valido ou nao 

function validaNome(nomeCompleto){
    const nomeComoArray = nomeCompleto.split(" ");
    return nomeComoArray.length >= 2;
} 
    //Essa função é para validar o nome compelto no formulario.
    //O .split(" ") é para separar o nome do sobrenome.
    //O .length >= 2 esta dizendo que só aceitara com 2 ou mais nome. 

form.addEventListener("submit", function(e){ 
    
    e.preventDefault();

    
    const numeroContaBeneficiario = document.getElementById("numero-conta");
    const valorDeposito = document.getElementById("valor-deposito");
    const mensagemSucesso = `Montante de: <b>${valorDeposito.value}</b> depositado para o cliente: <b>${nomeBeneficiario.value}</b> - conta: <b>${numeroContaBeneficiario.value}</b>`;
    
    formEvalido = validaNome(nomeBeneficiario.value)
    if (formEvalido){  //if: cria um popup informando o usuario, se nao for valido.
        const containerMensagemSucesso = document.querySelector(".success-message");
        containerMensagemSucesso.innerHTML = mensagemSucesso;
        containerMensagemSucesso.style.display = "block";

        nomeBeneficiario.value = " "; // isso foi criado para assim que o usuario termina de preencher o formulario, ele volta a ficar em branco. 
        numeroContaBeneficiario.value = " ";
        valorDeposito.value = " ";

    } else{
        nomeBeneficiario.style.border = "1px solid red"; // faz com que a borda do erro fique em vermelho
        document.querySelector(".error").style.display = "block";
        //alert("tudo certo"); // alerta de que esta tudo certo.
    }
})
    //addEventlistenner é usado para ouvir a ação quando o nosso submit for disparado.
    //function é pra abrir essa função.
    //Para remover o reloded do formulario adcionamos um parametro na function. Paramentro é o Evento. adicionamos a letra (E) no function.
    
    //Evento é o nome dado a uma ação de determinado elemento. Por exemplo: 
    //1) Click: ao clicar em um botão; 
    //2) Submit: ao enviar um formulário; 
    //3) Change: ao mudar o conteúdo de um input. 
    //Para adicionar um evento a um elemento, usamos a função addEventListener, que irá observar o evento e quando ele for disparado executará nosso código. 
    //document.querySelector(‘form’).addEventListener(function() { alert(“O formulário foi enviado”); });



    nomeBeneficiario.addEventListener("change", function(e){
        console.log(e.target.valeu);
        formEvalido = validaNome(e.target.value);

    if (!formEvalido){ //if: cria um popup informando o usuario, se nao for valido.
        nomeBeneficiario.classList.add("error");
        //nomeBeneficiario.style.border = "1px solid red"; // faz com que a borda do erro fique em vermelho
        document.querySelector(".error").style.display = "block";
        //alert("tudo certo"); // alerta de que esta tudo certo.
    } else{
        nomeBeneficiario.classList.remove("error"); // faz com que a borda do erro fique em vermelho
        document.querySelector(".error").style.display = "none";
    }
})