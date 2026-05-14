// Seleciona todos os botões do menu
const menuButtons = document.querySelectorAll('button');

menuButtons.forEach(button => {
    // Efeito sonoro fictício ao passar o mouse
    button.addEventListener('mouseenter', () => {
        console.log("Hover no botão: " + button.innerText);
    });

    // Ação ao clicar
    button.addEventListener('click', () => {
        const action = button.innerText.toLowerCase();
        
        // Simulação de transição de tela
        document.body.style.opacity = '0.5';
        
        setTimeout(() => {
            alert("Ação selecionada: " + action);
            document.body.style.opacity = '1';
        }, 300);
    });
});
