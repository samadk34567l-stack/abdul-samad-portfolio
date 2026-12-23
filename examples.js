const get = id => document.getElementById(id)
const panel = document.querySelector('.example')
const initial = panel.innerHTML
const rs = value => 'Rs ' + value.toLocaleString('en-US')
function setup(){
  panel.hidden=false
  get('reset').onclick=()=>{panel.innerHTML=initial; setup();get('reset').focus()}
  const out=get('result')
  if(get('bid')){
    let price=24500
    get('bid').onclick=()=>{
      price+=500
      get('price').textContent=rs(price)
      out.textContent='Second buyer sees '+rs(price)
    }
  }else if(get('scan')){
    get('scan').onclick=()=>{
      out.innerHTML='<strong>Motor 042 · In service</strong>Last service · 12 Nov 2026<br>Bearing replaced<br>Next inspection · 12 Feb 2027'
      get('scan').disabled=true
      get('scan').textContent='Record found ✓'
    }
  }else{
    let qty=1,size='M'
    const buttons=panel.querySelectorAll('[aria-pressed]')
    function update(){
      get('minus').disabled=qty===1
      get('qty').textContent=qty
      out.textContent=qty+' × '+size+' · '+rs(2500*qty)
      buttons.forEach(b=>b.setAttribute('aria-pressed',b.textContent===size))
    }
    buttons.forEach(b=>b.onclick=()=>{size=b.textContent;update()})
    get('minus').onclick=()=>{qty=Math.max(1,qty-1);update()}
    get('plus').onclick=()=>{qty++;update()}
  }
}
setup()
