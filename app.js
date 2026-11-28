const byId = (id) => document.getElementById(id);
const amount = byId('amount'), slider = byId('slider');
const fmt = v => '$' + Number(v).toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});
function recalc(v){
 const n=Math.max(10,Number(v)||10), reward=n*.008*250;
 amount.value=n; slider.value=Math.min(10000,n);
 byId('rewards').textContent=fmt(reward); byId('principal').textContent=fmt(n);
 byId('reward').textContent=fmt(reward); byId('sum').textContent=fmt(n+reward);
 byId('base').textContent=fmt(n); byId('dev').textContent=fmt(n*.04);
 byId('l1').textContent=fmt(n*.05); byId('l2').textContent=fmt(n*.03);
 byId('l3').textContent=fmt(n*.02); byId('l4').textContent=fmt(n*.01); byId('l5').textContent=fmt(n*.01);
}
amount.addEventListener('input',()=>recalc(amount.value));
slider.addEventListener('input',()=>recalc(slider.value)); recalc(100);
async function connect(){
 const msg=byId('msg');
 if(!window.ethereum){msg.textContent="Wallet provider not found. Open this hosted page inside a wallet browser (e.g. MetaMask).";return;}
 try{
  const accts=await window.ethereum.request({method:'eth_requestAccounts'});
  const chain=await window.ethereum.request({method:'eth_chainId'});
  const a=accts[0]; byId('wallet').textContent=a.slice(0,6)+'…'+a.slice(-4);
  msg.textContent='Connected public address: '+a+' | '+(chain==='0x61'?'BSC Testnet selected.':'Wrong network: switch to BSC Testnet (chain ID 97).');
 }catch(e){msg.textContent=e?.message||'Wallet connection cancelled.'}
}
byId('connect').addEventListener('click',connect);
