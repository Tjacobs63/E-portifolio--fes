//template_bejvr5j
//service_fgfg2i1
//user.tXyCG7kHP983eVPCJ

function contact(event){
    event.preventDefault();
    const loading = document.querySelector('.modal__overlay--loading');
const success = document.querySelector('.modal__overlay--success');
loading.classList += " modal__overlay--visible";
emailjs
.sendForm(
    'service_fgfg2i1',
 'template_bejvr5j',
 event.target,
 'user_tXyCG7kHP983eVPCJ'

).then (() => {
    
    loading.classList.remove(".modal__overlay--visible");
    success.classList += " modal__overlay--visible";
   
}).catch(() => {
loading.classList.remove("modal__overlay--visible");
alert(
    "The email service is temporarily unavailable. Please contact me directly at tammyjacobs63@gmail.com"
);
})


setTimeout(() => {
    
}, 1000);

}