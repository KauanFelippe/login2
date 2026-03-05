function validar() {
   let nome = document.getElementById("nome").value;
   let senha = document.getElementById("senha").value;

    if (nome == "admin" && senha == "1234") {
        window.location.href = "https://www.fandom.com/";
        return false;
    }
    else {
        alert("Usuario ou senha incorretos!");
        return false;
    }
}