$(document).ready(function() {
    
    // 1. Efeito na Navbar ao rolar (Scroll)
    $(window).scroll(function() {
        if ($(this).scrollTop() > 50) {
            $('.navbar').addClass('scrolled');
        } else {
            $('.navbar').removeClass('scrolled');
        }
    });

    // 2. Rolagem Suave (Smooth Scroll) para links âncora
    $("a.nav-link, .scroll-smooth").on('click', function(event) {
        if (this.hash !== "") {
            event.preventDefault();
            var hash = this.hash;

            $('html, body').animate({
                scrollTop: $(hash).offset().top - 70 // -70 compensa a navbar fixa
            }, 800, function(){
                // Opcional: Adicionar hash na URL
                // window.location.hash = hash;
            });
            
            // Fecha o menu mobile se estiver aberto
            $('.navbar-collapse').collapse('hide');
        }
    });

    // 3. Interatividade com Cards (jQuery slideToggle)
    $(".toggle-details").click(function() {
        // Encontra a div .house-details dentro do mesmo card
        var details = $(this).siblings(".house-details");
        
        // Efeito de deslizar
        details.slideToggle("slow");

        // Alterna o texto do botão
        if ($(this).text() === "Ver Detalhes") {
            $(this).text("Ocultar");
        } else {
            $(this).text("Ver Detalhes");
        }
    });

    // 4. Validação de Formulário com jQuery
    $("#wizardForm").submit(function(event) {
        event.preventDefault(); // Impede envio padrão
        
        var nome = $("#nome").val();
        var email = $("#email").val();
        var casa = $("#casa").val();
        var mensagem = $("#mensagem").val();
        var isValid = true;

        // Validação simples
        if (nome === "" || email === "" || casa === "" || mensagem === "") {
            isValid = false;
        }

        if (!isValid) {
            $("#formSuccess").hide();
            $("#formAlert").fadeIn(); // Efeito jQuery
        } else {
            $("#formAlert").hide();
            // Simula envio
            var btn = $(this).find("button[type=submit]");
            var originalText = btn.html();
            
            btn.html('<i class="fa-solid fa-spinner fa-spin"></i> Enviando...');
            btn.prop('disabled', true);

            setTimeout(function() {
                $("#formSuccess").fadeIn();
                $("#wizardForm")[0].reset(); // Limpa form
                btn.html(originalText);
                btn.prop('disabled', false);
            }, 1500);
        }
    });

    // Efeito extra: FadeIn suave do Hero Title ao carregar
    $(".hero-content h1").hide().fadeIn(2000);
});