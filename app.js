
const $ = (id) => document.getElementById(id);

function formatNumber(n){
  if (n === null || n === undefined || Number.isNaN(n)) return "--";
  // keep up to 2 decimals, remove trailing zeros
  return new Intl.NumberFormat("es-ES", { minimumFractionDigits: 0, maximumFractionDigits: 2 }).format(n);
}

function formatDate(iso){
  try{
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return "--";
    const pad = (x) => String(x).padStart(2,"0");
    const day = pad(d.getDate());
    const mon = pad(d.getMonth()+1);
    const yr  = d.getFullYear();
    const hh  = pad(d.getHours());
    const mm  = pad(d.getMinutes());
    const ss  = pad(d.getSeconds());
    return `${day}/${mon}/${yr}, ${hh}:${mm}:${ss}`;
  }catch(e){
    return "--";
  }
}

async function loadRates({forceNetwork=false} = {}){
  // Cache-busting query helps when the browser is aggressive with caching.
  const url = `rates.json?v=${Date.now()}`;
  const res = await fetch(url, { cache: forceNetwork ? "reload" : "no-store" });
  if(!res.ok) throw new Error("No se pudo cargar rates.json");
  const data = await res.json();

  $("usdBcv").textContent = formatNumber(Number(data.usd_bcv));
  $("brVe").textContent   = formatNumber(Number(data.br_ve));
  $("veBr").textContent   = formatNumber(Number(data.ve_br));
  $("lastUpdated").textContent = formatDate(data.lastUpdated);

  return data;
}

async function init(){
  // register service worker
  if ("serviceWorker" in navigator){
    try{
      await navigator.serviceWorker.register("./sw.js");
    }catch(e){
      // ignore
      console.warn("SW error", e);
    }
  }

  // first load
  try{
    await loadRates();
  }catch(e){
    console.warn(e);
  }

  $("refreshBtn").addEventListener("click", async () => {
    $("refreshBtn").textContent = "Actualizando…";
    try{
      await loadRates({forceNetwork:true});
    }catch(e){
      alert("No se pudo actualizar. Revisa tu conexión o vuelve a intentar.");
    }finally{
      $("refreshBtn").textContent = "Actualizar";
    }
  });
}

init();
