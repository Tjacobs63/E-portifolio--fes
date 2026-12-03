//service_fgfg2i1
//template_berjv5j
//25hgoM8S1bEcu9j90 public key


function contact(event) {
    event.preventDefault();
    const loading = document.querySelector('.modal__overlay--loading');
const success = document.querySelector('.modal__overlay--success');
loading.classList += " modal__overlay--visible";

emailjs
.sendForm(
    `service_fgfg2i1`,
 `template_berjv5j`,
 event.target,
 `25hgoM8S1bEcu9j90`

).then (() => {
    loading.classList.remove("modal__overlay--visible");
    success.classList += " modal__overlay--visible";
   
}).catch((error) => {
  console.error(error);

loading.classList.remove("modal__overlay--visible");

alert(
    "The email service is temporarily unavailable. Please contact me directly at tammyjacobs63@gmail.com"
);
})

}
let isModalOpen = false;
function toggleModal(){
  
    if(isModalOpen){
        isModalOpen = false;
        return document.body.classList.remove("modal--open");
         }
    isModalOpen = true;
        document.body.classList += " modal--open";
    
}