const modal=document.getElementById('orderModal');
function openOrder(){modal.classList.add('show');document.body.style.overflow='hidden';setTimeout(()=>document.getElementById('customer').focus(),80)}
function closeOrder(){modal.classList.remove('show');document.body.style.overflow=''}
function backdropClose(e){if(e.target===modal)closeOrder()}
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeOrder()});
document.getElementById('year').textContent=new Date().getFullYear();
document.getElementById('orderForm').addEventListener('submit',async e=>{
 e.preventDefault();
 const f=new FormData(e.currentTarget);
 const message=[
  'HOUSE OF HIMANI — ORDER ENQUIRY',
  'Product: Handmade Crochet Dress for Laddu Gopal',
  'Name: '+f.get('customer'),
  'Laddu Gopal size: '+f.get('size'),
  'Colour preference: '+(f.get('colour')||'Not specified'),
  'Measurements / message: '+(f.get('notes')||'None'),
  '',
  'Please confirm price, availability and delivery details.'
 ].join('\\n');
 const status=document.getElementById('status');
 try{
   await navigator.clipboard.writeText(message);
   status.textContent='Enquiry copied! Now paste it into your message to House of Himani. No order has been placed yet.';
 }catch(err){
   status.textContent='Your enquiry is ready. Select and copy the details below, then send them to House of Himani.';
   const pre=document.createElement('textarea');pre.value=message;pre.readOnly=true;pre.style.cssText='width:100%;height:130px;margin-top:10px;padding:10px;border-radius:10px;border:1px solid #d8b6c8;background:#fff';status.appendChild(pre);pre.select();
 }
 status.style.display='block';
});
