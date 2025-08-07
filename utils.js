const isuserValid = (n)=>{
    let pattern = /^[a-zA-Z][a-zA-Z0-9_]{2,15}$/;
return pattern.test(n)
}
const isageValid = (n)=>{
    let pattern = /^(1[89]|2[0-9]|3[0-9]|40)$/;

return pattern.test(n)
}
const isphoneValid = (n)=>{
    let pattern =/^01[0125][0-9]{8}$/;


return pattern.test(n)
}
