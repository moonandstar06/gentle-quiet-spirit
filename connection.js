window.dgroupEndpoint='https://script.google.com/macros/s/AKfycbzK7U4v7jRjrHCDKuLTCcCuL8jZS_f2P2tG0_bc9eXiUjP5eBgnu2A3_jBKxkqFz0sB7g/exec'
document.addEventListener('DOMContentLoaded',async()=>{
 const panel=document.getElementById('main'),status=document.getElementById('notice')
 panel.hidden=true
 status.textContent='Checking connection…'
 try{
 const r=await fetch(window.dgroupEndpoint,{method:'POST',credentials:'omit',body:JSON.stringify({op:'read',token:'0'.repeat(72)})})
 const data=await r.json()
 if(Object.keys(data).length!==1||data.error!=='Session expired. Please sign in again.')throw Error()
 status.textContent='Members only · 2027'
 panel.hidden=false
 }catch{
 status.textContent='Could not verify the connection. Please reload to try again.'
 }
})
