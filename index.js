//template_bejvr5j
//service_fgfg2i1
//user.tXyCG7kHP983eVPCJ

function contact(event){
    event.preventDefault();
//emailjs
//.sendForm(
    //'service_fgfg2i1',
 //'template_bejvr5j',
 //event.target,
 //'user_tXyCG7kHP983eVPCJ'
//)//.then (() => {
    //console.log('this worked1')
//})
const loading = document.querySelector('.modal__overlay--loading');
const success = document.querySelector('.modal__overlay--success');
loading.classlist += " modal__overlay--visible"
setTimeout(() => {
    loading.classlist.remove("modal__overlay--visible");
    console.log('it worked1')
}, 1000);

}