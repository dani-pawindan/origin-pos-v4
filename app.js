const seed=[
{id:1,name:"Air Mineral 600 ml",barcode:"8999999000011",cost:2500,price:4000,stock:24,category:"Minuman",emoji:"💧"},
{id:2,name:"Mi Instan Goreng",barcode:"8999999000012",cost:2800,price:3500,stock:40,category:"Makanan",emoji:"🍜"},
{id:3,name:"Biskuit",barcode:"8999999000013",cost:4500,price:6000,stock:18,category:"Snack",emoji:"🍪"},
{id:4,name:"Kopi Sachet",barcode:"8999999000014",cost:1200,price:2000,stock:50,category:"Minuman",emoji:"☕"},
{id:5,name:"Gula 1 kg",barcode:"8999999000015",cost:14500,price:17000,stock:10,category:"Sembako",emoji:"🧂"},
{id:6,name:"Sabun Mandi",barcode:"8999999000016",cost:3500,price:5000,stock:15,category:"Rumah Tangga",emoji:"🧼"},
{id:7,name:"Telur (butir)",barcode:"8999999000017",cost:1800,price:2300,stock:60,category:"Sembako",emoji:"🥚"},
{id:8,name:"Minyak Goreng 1 L",barcode:"8999999000018",cost:15500,price:18000,stock:12,category:"Sembako",emoji:"🛢️"}
];
const load=(k,d)=>{try{return JSON.parse(localStorage.getItem("originretail_"+k))??d}catch{return d}};
let products=load("products",seed),transactions=load("transactions",[]),stockLogs=load("stocklogs",[]),store=load("store",{name:"ORIGIN POS",address:"",phone:"",footer:"Terima kasih sudah berbelanja"}),cart={},editId=null,stream=null;
// Normalize older/missing store settings without overwriting saved values.
store={name:store.name||"ORIGIN POS",address:store.address||"",phone:store.phone||"",footer:store.footer||"Terima kasih sudah berbelanja"};
const $=id=>document.getElementById(id), money=n=>"Rp"+Math.round(n).toLocaleString("id-ID");
function save(){localStorage.setItem("originretail_products",JSON.stringify(products));localStorage.setItem("originretail_transactions",JSON.stringify(transactions));localStorage.setItem("originretail_stocklogs",JSON.stringify(stockLogs));localStorage.setItem("originretail_store",JSON.stringify(store));}
$("today").textContent=new Date().toLocaleDateString("id-ID",{weekday:"long",day:"numeric",month:"long"});
function toast(s){let t=$("toast");t.textContent=s;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2200)}
function showPage(p){document.querySelectorAll(".page").forEach(x=>x.hidden=true);$("page-"+p).hidden=false;document.querySelectorAll(".nav").forEach(x=>x.classList.toggle("active",x.dataset.page===p));if(p==="barang")renderInventory();if(p==="stok")renderStock();if(p==="laporan")renderReports();if(p==="pengaturan")loadStoreForm();}
document.querySelectorAll(".nav").forEach(b=>b.onclick=()=>showPage(b.dataset.page));
function renderProducts(){let q=$("productSearch").value.toLowerCase();let list=products.filter(p=>p.name.toLowerCase().includes(q)||p.barcode.includes(q));$("productCount").textContent=list.length+" barang";$("productGrid").innerHTML=list.map(p=>`<article class="product" data-product="${p.id}"><span class="emoji">${p.emoji||"📦"}</span><b>${esc(p.name)}</b><small>${esc(p.barcode)} · Stok ${p.stock}</small><div class="pfoot"><strong>${money(p.price)}</strong><em>Tambah +</em></div></article>`).join("")||'<p class="muted">Barang tidak ditemukan.</p>';}
function esc(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function addProduct(id){let p=products.find(x=>x.id===id);if(!p)return;if(p.stock<=0){toast("Stok barang habis.");return}let c=cart[id]?.qty||0;if(c>=p.stock){toast("Jumlah melebihi stok tersedia.");return}cart[id]={p,qty:c+1};renderCart();}
$("productGrid").onclick=e=>{let el=e.target.closest("[data-product]");if(el)addProduct(Number(el.dataset.product));};
$("productSearch").oninput=renderProducts;
function renderCart(){let items=Object.values(cart);$("cart").className=items.length?"cart":"cart empty";$("cart").innerHTML=items.length?items.map(x=>`<div class="cartline"><div><b>${esc(x.p.name)}</b><small>${money(x.p.price)} × ${x.qty}</small></div><div class="qty"><button data-dec="${x.p.id}">−</button><b>${x.qty}</b><button data-inc="${x.p.id}">+</button></div></div>`).join(""):"Belum ada barang dipilih.";let sum=items.reduce((a,x)=>a+x.p.price*x.qty,0);$("cartTotal").textContent=money(sum);$("payBtn").disabled=!items.length;}
$("cart").onclick=e=>{let id=e.target.dataset.inc||e.target.dataset.dec;if(!id)return;let n=Number(id);if(e.target.dataset.inc){if(cart[n].qty>=cart[n].p.stock){toast("Stok tidak mencukupi.");return}cart[n].qty++}else{cart[n].qty--;if(cart[n].qty<=0)delete cart[n]}renderCart();};
$("clearCart").onclick=()=>{cart={};renderCart()};
function lookup(code){let p=products.find(x=>x.barcode===String(code).trim());if(p){addProduct(p.id);$("barcodeInput").value="";$("barcodeInput").focus()}else toast("Barcode belum terdaftar. Tambahkan barang dahulu.");}
$("addBarcode").onclick=()=>lookup($("barcodeInput").value);
$("barcodeInput").addEventListener("keydown",e=>{if(e.key==="Enter"){e.preventDefault();lookup(e.target.value)}});
$("payBtn").onclick=()=>{$("payTotal").textContent=money(Object.values(cart).reduce((a,x)=>a+x.p.price*x.qty,0));$("cash").value="";$("change").textContent=money(0);$("paymentDialog").showModal();};
$("cash").oninput=()=>{let total=Object.values(cart).reduce((a,x)=>a+x.p.price*x.qty,0);$("change").textContent=money(Math.max(0,Number($("cash").value||0)-total));};
$("confirmPay").onclick=e=>{e.preventDefault();let items=Object.values(cart),total=items.reduce((a,x)=>a+x.p.price*x.qty,0),method=$("payMethod").value,cash=Number($("cash").value||0);if(method==="Tunai"&&cash<total){toast("Uang diterima belum cukup.");return}for(let x of items){let p=products.find(p=>p.id===x.p.id);if(!p||p.stock<x.qty){toast("Stok berubah. Periksa kembali keranjang.");return}}let tx={id:"OR-"+Date.now(),date:new Date().toISOString(),items:items.map(x=>({id:x.p.id,name:x.p.name,qty:x.qty,price:x.p.price,cost:x.p.cost})),total,method,cash,change:Math.max(0,cash-total)};tx.items.forEach(x=>{products.find(p=>p.id===x.id).stock-=x.qty});transactions.unshift(tx);save();cart={};renderCart();renderProducts();$("paymentDialog").close();showReceipt(tx);toast("Transaksi tersimpan di perangkat.");};
let activeReceipt=null;
function receiptHTML(tx){return `<div class="ticket"><header><h2>${esc(store.name||"ORIGIN POS")}</h2>${store.address?`<div>${esc(store.address).replace(/\n/g,"<br>")}</div>`:""}${store.phone?`<div>HP/WA: ${esc(store.phone)}</div>`:""}<strong>STRUK PENJUALAN</strong><div>${new Date(tx.date).toLocaleString("id-ID")}</div><div>${esc(tx.id)}</div></header><hr>${tx.items.map(x=>`<section class="ticket-item"><div>${esc(x.name)}</div><div class="ticket-line"><span>${x.qty} × ${money(x.price)}</span><b>${money(x.qty*x.price)}</b></div></section>`).join("")}<hr><div class="ticket-total"><b>Total</b><b>${money(tx.total)}</b></div><p>${esc(tx.method)}</p>${tx.method==="Tunai"?`<p>Bayar: ${money(tx.cash)}<br>Kembali: ${money(tx.change)}</p>`:""}<footer>${esc(store.footer||"Terima kasih sudah berbelanja")}</footer></div>`;}
function showReceipt(tx){activeReceipt=tx;$("receipt").innerHTML=receiptHTML(tx);$("receiptDialog").showModal();}
function readStoreForm(){return {name:$("storeName").value.trim()||"ORIGIN POS",address:$("storeAddress").value.trim(),phone:$("storePhone").value.trim(),footer:$("storeFooter").value.trim()||"Terima kasih sudah berbelanja"};}
function loadStoreForm(){ $("storeName").value=store.name||"";$("storeAddress").value=store.address||"";$("storePhone").value=store.phone||"";$("storeFooter").value=store.footer||""; 
                          
function printerTextBytes(text) {
  // Printer thermal standar tidak mendukung semua karakter Unicode.
  const normalized = String(text)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^\x20-\x7E\n]/g, "?");

  return Array.from(new TextEncoder().encode(normalized));
}

function printerBase64(bytes) {
  let binary = "";
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

function buildPrinterData(tx) {
  const bytes = [];
  const add = (...values) => bytes.push(...values);
  const text = value => bytes.push(...printerTextBytes(value));

  add(0x1B, 0x40); // Initialize
  add(0x1B, 0x61, 0x01); // Center
  add(0x1B, 0x45, 0x01);
  text(store.name + "\n");
  add(0x1B, 0x45, 0x00);

  if (store.address) text(store.address + "\n");
  if (store.phone) text("HP/WA: " + store.phone + "\n");

  text("STRUK PENJUALAN\n");
  text(new Date(tx.date).toLocaleString("id-ID") + "\n");
  text(tx.id + "\n");

  add(0x1B, 0x61, 0x00);
  text("--------------------------------\n");

  tx.items.forEach(item => {
    text(item.name + "\n");
    text(item.qty + " x " + money(item.price) + "\n");
    text(money(item.qty * item.price) + "\n");
  });

  text("--------------------------------\n");
  add(0x1B, 0x45, 0x01);
  text("TOTAL: " + money(tx.total) + "\n");
  add(0x1B, 0x45, 0x00);

  text("Pembayaran: " + tx.method + "\n");

  if (tx.method === "Tunai") {
    text("Bayar: " + money(tx.cash) + "\n");
    text("Kembali: " + money(tx.change) + "\n");
  }

  add(0x1B, 0x61, 0x01);
  text("\n" + store.footer + "\n\n\n");

  add(0x1D, 0x56, 0x01); // Potong kertas jika didukung
  return printerBase64(bytes);
}

function waitPrinterEvent(timeout = 15000) {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      window.removeEventListener("origin-printer", handler);
      reject(new Error("Waktu koneksi printer habis."));
    }, timeout);

    function handler(event) {
      const detail = event.detail || {};

      if (detail.event === "connected") {
        clearTimeout(timer);
        window.removeEventListener("origin-printer", handler);
        resolve(detail.message);
      }

      if (detail.event === "error" || detail.event === "permission") {
        clearTimeout(timer);
        window.removeEventListener("origin-printer", handler);
        reject(new Error(detail.message || "Koneksi printer gagal."));
      }
    }

    window.addEventListener("origin-printer", handler);
  });
}

$("printReceipt").onclick = async () => {
  const tx = activeReceipt;

  if (!tx) {
    toast("Pilih transaksi untuk mencetak struk.");
    return;
  }

  const bridge = window.OriginPrinter;

  if (!bridge) {
    toast("Printer Bridge Android belum tersedia.");
    return;
  }

  try {
    const printers = JSON.parse(bridge.listPairedPrinters());

    if (!printers.length) {
      toast("Pasangkan printer Bluetooth terlebih dahulu.");
      return;
    }

    let selected = printers[0];

    if (printers.length > 1) {
      const choices = printers.map(
        (p, i) => `${i + 1}. ${p.name} (${p.address})`
      ).join("\n");

      const answer = prompt(
        "Pilih printer:\n" + choices + "\nMasukkan nomor:"
      );

      const index = Number(answer) - 1;

      if (!Number.isInteger(index) || !printers[index]) return;
      selected = printers[index];
    }

    if (bridge.status() !== "connected") {
      const connected = waitPrinterEvent();
      bridge.connect(selected.address);
      await connected;
    }

    bridge.printBase64(buildPrinterData(tx));
    toast("Perintah cetak dikirim ke printer.");

  } catch (error) {
    toast(error.message || "Gagal mencetak struk.");
  }
};

function openForm(p){editId=p?.id??null;$("formTitle").textContent=p?"Edit barang":"Tambah barang";$("pName").value=p?.name||"";$("pBarcode").value=p?.barcode||"";$("pCost").value=p?.cost??"";$("pPrice").value=p?.price??"";$("pStock").value=p?.stock??0;$("pCategory").value=p?.category||"";$("productFormBox").hidden=false;$("productFormBox").scrollIntoView({behavior:"smooth"});}
$("newProductBtn").onclick=()=>openForm();$("inventoryRows").onclick=e=>{let b=e.target.closest("[data-edit]");if(b)openForm(products.find(p=>p.id===Number(b.dataset.edit)));};
$("cancelProduct").onclick=()=>{$("productFormBox").hidden=true;editId=null;};
$("saveProduct").onclick=()=>{let name=$("pName").value.trim(),barcode=$("pBarcode").value.trim(),cost=Number($("pCost").value),price=Number($("pPrice").value),stock=Number($("pStock").value),category=$("pCategory").value.trim()||"Umum";if(!name||!barcode||cost<0||price<0||stock<0||!Number.isFinite(cost+price+stock)){toast("Lengkapi data barang dengan benar.");return}if(products.some(p=>p.barcode===barcode&&p.id!==editId)){toast("Barcode sudah digunakan barang lain.");return}if(editId){let p=products.find(p=>p.id===editId);Object.assign(p,{name,barcode,cost,price,stock,category});}else products.push({id:Date.now(),name,barcode,cost,price,stock,category,emoji:"📦"});save();renderInventory();renderProducts();$("productFormBox").hidden=true;toast("Data barang tersimpan.");};
function renderStock(){$("stockProduct").innerHTML=products.map(p=>`<option value="${p.id}">${esc(p.name)} (stok ${p.stock})</option>`).join("");$("stockHistory").innerHTML=stockLogs.length?stockLogs.map(x=>`<div class="historyrow"><div><b>${esc(x.name)} +${x.qty}</b>${new Date(x.date).toLocaleString("id-ID")} · Modal/unit ${money(x.cost)}</div><strong>${money(x.qty*x.cost)}</strong></div>`).join(""):'<p class="muted">Belum ada catatan stok masuk.</p>';}
$("stockProduct").onchange=()=>{let p=products.find(p=>p.id===Number($("stockProduct").value));if(p)$("stockCost").value=p.cost;};
$("saveStock").onclick=()=>{let p=products.find(p=>p.id===Number($("stockProduct").value)),qty=Number($("stockQty").value),cost=Number($("stockCost").value);if(!p||!Number.isInteger(qty)||qty<=0||cost<0||!Number.isFinite(cost)){toast("Periksa jumlah dan harga modal.");return}p.stock+=qty;p.cost=cost;stockLogs.unshift({name:p.name,qty,cost,date:new Date().toISOString()});save();renderStock();renderProducts();toast("Stok berhasil ditambahkan.");};
function renderReports(){let sales=transactions.reduce((a,t)=>a+t.total,0),profit=transactions.reduce((a,t)=>a+t.items.reduce((s,x)=>s+(x.price-x.cost)*x.qty,0),0);$("salesStat").textContent=money(sales);$("profitStat").textContent=money(profit);$("countStat").textContent=transactions.length;$("skuStat").textContent=products.length;$("reportHistory").innerHTML=historyHTML(transactions.slice(0,15));}
function historyHTML(list){return list.length?list.map(t=>`<div class="historyrow"><div><b>${t.id}</b>${new Date(t.date).toLocaleString("id-ID")} · ${t.items.length} jenis barang · ${t.method}</div><strong>${money(t.total)}</strong></div>`).join(""):'<p class="muted">Belum ada transaksi.</p>';}
$("historyBtn").onclick=()=>{$("allHistory").innerHTML=historyHTML(transactions);$("historyDialog").showModal();};$("closeHistory").onclick=()=>$("historyDialog").close();
$("cameraBtn").onclick=async()=>{if(!("BarcodeDetector" in window)){toast("Browser ini belum mendukung pemindai barcode kamera. Gunakan scanner atau input manual.");return}try{stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:"environment"}});$("video").srcObject=stream;await $("video").play();$("cameraArea").hidden=false;$("cameraMessage").textContent="Arahkan kamera ke barcode.";let detector=new BarcodeDetector({formats:["ean_13","ean_8","upc_a","upc_e","code_128","code_39","qr_code"]});let scan=async()=>{if(!stream)return;try{let codes=await detector.detect($("video"));if(codes.length){stopCamera();lookup(codes[0].rawValue);return}}catch{}requestAnimationFrame(scan)};requestAnimationFrame(scan);}catch{toast("Kamera tidak dapat diakses. Periksa izin kamera dan HTTPS.");}};
function stopCamera(){if(stream){stream.getTracks().forEach(t=>t.stop());stream=null}$("cameraArea").hidden=true;}
$("stopCamera").onclick=stopCamera;
window.addEventListener("online",()=>{$("connection").innerHTML="<i style='background:#25a35a'></i> Internet tersedia";});window.addEventListener("offline",()=>{$("connection").innerHTML="<i></i> Mode lokal";});
if("serviceWorker"in navigator)window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
renderProducts();renderCart();
