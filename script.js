$(document).ready(function(){

    // =====================
    // DATOS INICIALES
    // =====================

    let saldo = parseInt(localStorage.getItem("saldo")) || 1000000;

    localStorage.setItem("saldo", saldo);

    let movimientos =
        JSON.parse(localStorage.getItem("movimientos")) || [];

    $("#saldo").text(
        "Saldo: $" + saldo.toLocaleString()
    );

    // =====================
    // LOGIN
    // =====================

    $("#loginForm").submit(function(e){

        e.preventDefault();

        let email = $("#email").val();
        let password = $("#password").val();

        if(email === "maria" && password === "1234"){

            window.location.href = "menu.html";

        }else{

            alert("Usuario o contraseña incorrectos");

        }

    });

    // =====================
    // MENU
    // =====================

    $("#btnDeposito").click(function(){

        window.location.href = "deposit.html";

    });

    $("#btnEnviar").click(function(){

        window.location.href = "sendmoney.html";

    });

    $("#btnMovimientos").click(function(){

        window.location.href = "transactions.html";

    });

    // =====================
    // DEPOSITO
    // =====================

    $("#formDeposito").submit(function(e){

        e.preventDefault();

        let monto = parseInt($("#monto").val());

        if(isNaN(monto) || monto <= 0){

            alert("Ingrese un monto válido");
            return;

        }

        saldo += monto;

        localStorage.setItem("saldo", saldo);

        movimientos.push({

            tipo: "deposito",
            texto: "Depósito +$" + monto

        });

        localStorage.setItem(
            "movimientos",
            JSON.stringify(movimientos)
        );

        alert("Depósito realizado correctamente");

        window.location.href = "menu.html";

    });

    // =====================
    // AGREGAR CONTACTOS
    // =====================

    $("#btnAddContact").click(function(){

        $("#formContact").toggle();

    });

    $("#saveContact").click(function(){

        let nombre = $("#newName").val();
        let alias = $("#newAlias").val();

        if(nombre === "" || alias === ""){

            alert("Complete todos los campos");
            return;

        }

        $("#contactList").append(
            "<li class='list-group-item'>" +
            nombre +
            " - " +
            alias +
            "</li>"
        );

        $("#newName").val("");
        $("#newAlias").val("");

    });

    // =====================
    // ENVIAR DINERO
    // =====================

    $("#enviarBtn").click(function(){

        let nombre = $("#nombre").val();
        let monto = parseInt($("#monto").val());

        if(nombre === "" || isNaN(monto) || monto <= 0){

            alert("Ingrese datos válidos");
            return;

        }

        let saldoActual =
            parseInt(localStorage.getItem("saldo"));

        if(monto > saldoActual){

            alert("Saldo insuficiente");
            return;

        }

        saldoActual -= monto;

        localStorage.setItem(
            "saldo",
            saldoActual
        );

        movimientos.push({

            tipo: "transferencia",

            texto:
                "Transferencia a " +
                nombre +
                " -$" +
                monto

        });

        localStorage.setItem(
            "movimientos",
            JSON.stringify(movimientos)
        );

        alert(
            "Transferencia realizada a " +
            nombre
        );

        window.location.href = "menu.html";

    });

    // =====================
    // MOSTRAR MOVIMIENTOS
    // =====================

    function mostrar(filtro){

        let transacciones =
            JSON.parse(
                localStorage.getItem("movimientos")
            ) || [];

        $("#movimientos").html("");

        let lista = transacciones;

        if(filtro !== "todos"){

            lista = transacciones.filter(
                t => t.tipo === filtro
            );

        }

        lista.forEach(function(t){

            if(t && t.texto){

                $("#movimientos").append(
                    "<li class='list-group-item'>" +
                    t.texto +
                    "</li>"
                );

            }

        });

    }

    mostrar("todos");

    $("#filter").change(function(){

        mostrar($(this).val());

    });
// =====================
// CERRAR SESIÓN
// =====================

$("#logoutBtn").click(function(){

    window.location.href = "index.html";

});
});