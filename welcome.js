let link = window.location
    const getfromlink = new URLSearchParams(link.search);
    const name = getfromlink.get('usernameTxt');
    const color = getfromlink.get('userColor');
    const gender = getfromlink.get('gender');
    const phone = getfromlink.get('userPhone');

    const welcomeMessage = document.querySelector('.welcomeMessage');
    const genderImage = document.querySelector('.gender-image');

    welcomeMessage.textContent = `Welcome ${name} Your Phone is ${phone} Your Color is ${color}`;
    welcomeMessage.style.color = color;


    if (gender == 'male') {
        genderImage.src = './assets/man.PNG';
    } else {
        genderImage.src = './assets/girl.PNG';
    }
    
