window.addEventListener('load', function () {
    let usernameTxt = document.querySelector('#usernameTxt');
    let userAge = document.querySelector('#userAge');
    let usergender = document.querySelector('input[name="gender"]');
    let userPhone = document.querySelector('#userPhone');
    let userColor = document.querySelector('#userColor');
    let usernameError = document.querySelector('.usernameError');
    let userAgeError = document.querySelector('.userAgeError');
    let userPhoneError = document.querySelector('.userPhoneError');
    let genderError = document.querySelector('.genderError');
    usernameTxt.addEventListener('blur', function () {
        if (!isuserValid(this.value)) {
            usernameError.style.display = "block";
            usernameTxt.style.border = "2px solid red"
            usernameTxt.focus()

        } else {
            usernameError.style.display = "none";
            usernameTxt.style.border = "2px solid green"
        }
        userAge.addEventListener('blur', function () {
            if (!isageValid(this.value)) {
                userAgeError.style.display = "block";
                userAge.style.border = "2px solid red"
                userAge.focus()

            } else {
                userAgeError.style.display = "none";
                userAge.style.border = "2px solid green"
            }
        })

    })
    userPhone.addEventListener('blur', function () {
        if (!isphoneValid(this.value)) {
            userPhoneError.style.display = "block";
            userPhone.style.border = "2px solid red"
            userPhone.focus()

        } else {
            userPhoneError.style.display = "none";
            userPhone.style.border = "2px solid green"
        }
    })

    const isgendervalid = () => {
        return document.querySelector('input[name="gender"]:checked') !== null;
    }


    this.document.forms[0].addEventListener('submit', function (e) {
        if (!(isuserValid(usernameTxt.value) && isageValid(userAge.value) && isphoneValid(userPhone.value) && isgendervalid())) {
            e.preventDefault()
            if (!isuserValid(usernameTxt.value)) {
                usernameError.style.display = "block";
                usernameTxt.style.border = "2px solid red"
                usernameTxt.focus()

            } else {
                usernameError.style.display = "none";
                usernameTxt.style.border = "2px solid green"
            }
            if (!isageValid(userAge.value)) {
                userAgeError.style.display = "block";
                userAge.style.border = "2px solid red"
                userAge.focus()

            } else {
                userAgeError.style.display = "none";
                userAge.style.border = "2px solid green"
            }
            if (!isphoneValid(userPhone.value)) {
                userPhoneError.style.display = "block";
                userPhone.style.border = "2px solid red"
                userPhone.focus()

            } else {
                userPhoneError.style.display = "none";
                userPhone.style.border = "2px solid green"

            }
            if (!isgendervalid()) {
                genderError.style.display = "block";
            } else {
                genderError.style.display = "none";
            }
           

            

            
           


        }else{
            
        }




    })//end of submit   
    this.document.forms[0].addEventListener('reset', function (e) {
        if (!confirm("Are you sure you want to reset the form?")) {
            e.preventDefault();
            return;
        }
        usernameTxt.value = "";
        userAge.value = "";
        userPhone.value = "";
        userColor.value = "";
        usergender.checked = false;
        usernameError.style.display = "none";
        userAgeError.style.display = "none";
        userPhoneError.style.display = "none";
        genderError.style.display = "none";
    })//end of reset
})//end of load
