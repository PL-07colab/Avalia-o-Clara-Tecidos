// Seleciona todas as estrelas
const campoSugestao = document.getElementById('sugestao');
const estrelas = document.querySelectorAll('#area-estrelas .estrela');
const btnEnviar = document.getElementById('btn-enviar');
const textarea = document.getElementById('comentario');

let avaliacaoSelecionada = 0;

// Adiciona evento de clique para cada estrela
estrelas.forEach((estrela, index) => {
    estrela.addEventListener('click', () => {
        
        // O valor é baseado no atributo data-value (5 a 1)
        avaliacaoSelecionada = estrela.getAttribute('data-value');
        
        // Reinicia todas as estrelas para o estado vazio
        estrelas.forEach(e => {
            e.classList.remove('ativa');
            e.classList.remove('fas'); // FontAwesome Solid
            e.classList.add('far');   // FontAwesome Regular
        });

        // Pinta a estrela clicada e TODAS as estrelas à DIREITA dela
        // (devido ao flex-direction: row-reverse no CSS, a lógica de index é invertida)
        for (let i = index; i < estrelas.length; i++) {
            estrelas[i].classList.add('ativa');
            estrelas[i].classList.remove('far');
            estrelas[i].classList.add('fas');
        }

        // Pequena animação de "pulse" na estrela clicada
        estrela.style.transform = 'scale(1.3)';
        setTimeout(() => {
            estrela.style.transform = 'scale(1)';
        }, 200);

        console.log(`Avaliação selecionada: ${avaliacaoSelecionada} estrelas.`);
    });
});

// Lógica simples do botão enviar
btnEnviar.addEventListener('click', () => {
    if (avaliacaoSelecionada === 0) {
        alert('Por favor, selecione uma nota de 1 a 5 estrelas.');
        return;
    }

    const comentario = textarea.value;
    const sugestao = campoSugestao.value;

    // Animação de envio no botão
    btnEnviar.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Enviando...';
    btnEnviar.style.opacity = '0.7';
    btnEnviar.disabled = true;

    setTimeout(() => {
        console.log("Feedback recebido:", {
            estrelas: avaliacaoSelecionada,
            comentario: comentario,
            sugestao: sugestao
        });

        alert(`Sua voz é muito importante para nós. Gratidão por compartilhar sua experiência e nos ajudar a evoluir!.`);
        
        // Limpa os campos
        document.getElementById('comentario').value = '';
        campoSugestao.value = '';
        // ... (resto do código de reset)
    }, 1500);
});