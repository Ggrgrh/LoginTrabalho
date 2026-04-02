const cadastroForm = document.getElementById("cadastroForm")

if(cadastroForm){
    cadastroForm.addEventListener("submit", async (e) => {
        e.preventDefault()

        const nome = document.getElementById("nome").value.trim()
        const email = document.getElementById("email").value.trim()
        const senha = document.getElementById("senha").value.trim()

        if(!nome || !email || !senha){
            alert("Preencha todos os campos")
            return
        }

        const res = await fetch("http://localhost:3000/cadastro", {
            method: "POST",
            headers: {"Content-Type":"application/json"},
            body: JSON.stringify({ nome, email, senha })
        })

        const dados = await res.json()

        alert(dados.msg)

        if(dados.sucesso){
            window.location.href = "home.html"
        }
    })
}


// LOGIN
const loginForm = document.getElementById("loginForm")

if(loginForm){
    loginForm.addEventListener("submit", async (e) => {
        e.preventDefault()

       const email = document.getElementById("loginEmail").value.trim()
const senha = document.getElementById("loginSenha").value.trim()

        if(!email || !senha){
            alert("Preencha todos os campos")
            return
        }

        const res = await fetch("http://localhost:3000/login", {
            method: "POST",
            headers: {"Content-Type":"application/json"},
            body: JSON.stringify({ email, senha })
        })

        const dados = await res.json()

        if(dados.sucesso){
            alert("Login realizado com sucesso!")
            window.location.href = "home.html"
        } else {
            alert(dados.msg)
        }
    })
}

