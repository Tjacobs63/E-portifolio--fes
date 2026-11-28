//template_berjv5j
//service_fgfg2i1
//user.tXyCG7kHP983eVPCJ

function contact(event){
    event.preventDefault();
  emailjs
  .sendForm(
    'service_fgfg2i1',
    'template_berjv5j',
    event.target,
    'user_tXyCG7kHP983eVPC'
  )
  .then(() => {
    console.log('this worked1')
  })
}