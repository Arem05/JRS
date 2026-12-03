function checkName() {
    const input = document.getElementById('nameInput').value.trim();
    const errorMsg = document.getElementById('errorMsg');
    
    if (input === 'Avhie' || input === 'avhie') {
        document.getElementById('inputScreen').classList.remove('active');
        document.getElementById('inputScreen').style.display = 'none';
        document.getElementById('messageScreen1').style.display = 'block';
        document.getElementById('messageScreen1').classList.add('active');
        
        // Type first message — yung gusto mong text
        const messageEl = document.getElementById('messageText1');
        const fullMessage = "Hi! Miss kana ng genggeng na ito HHAAAAAAHAH EME";
        let charIndex = 0;
        
        function typeWriter1() {
            if (charIndex < fullMessage.length) {
                messageEl.textContent += fullMessage.charAt(charIndex);
                charIndex++;
                setTimeout(typeWriter1, 80);
            } else {
                messageEl.classList.add('show');
                document.getElementById('nextBtn1').style.opacity = '0';
                document.getElementById('nextBtn1').style.transition = 'opacity 0.8s ease';
                setTimeout(() => {
                    document.getElementById('nextBtn1').style.opacity = '1';
                }, 500);
            }
        }
        
        setTimeout(typeWriter1, 800);
        errorMsg.style.display = 'none';
    } else {
        errorMsg.style.display = 'block';
    }
}

function showScreen2() {
    document.getElementById('messageScreen1').classList.remove('active');
    document.getElementById('messageScreen1').style.display = 'none';
    document.getElementById('messageScreen2').style.display = 'block';
    document.getElementById('messageScreen2').classList.add('active');
    
    const messageEl = document.getElementById('messageText2');
    const fullMessage = "Kaya mo yan, be. ikaw pa, eh anak ka ng mama mo 💪🤍";
    let charIndex = 0;
    
    function typeWriter2() {
        if (charIndex < fullMessage.length) {
            messageEl.textContent += fullMessage.charAt(charIndex);
            charIndex++;
            setTimeout(typeWriter2, 80);
        } else {
            messageEl.classList.add('show');
        }
    }
    
    setTimeout(typeWriter2, 600);
}
