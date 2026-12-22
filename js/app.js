const $=s=>document.querySelector(s);
const moeda=v=>Number(v).toLocaleString("pt-BR",{style:"currency",currency:"BRL"});
const esc=v=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const CONSENTIMENTO="fio_afeto_imagens_externas";
let categoriaAtiva="Todos";
function imagemPermitida(url){try{const u=new URL(url);return u.protocol==="https:"&&u.hostname==="images.unsplash.com"}catch{return false}}
function carregarImagens(){document.querySelectorAll("[data-imagem-externa]").forEach(img=>{const url=img.dataset.imagemExterna;if(imagemPermitida(url))img.src=url})}
function mostrarConsentimento(){const escolha=localStorage.getItem(CONSENTIMENTO);if(escolha==="permitido")carregarImagens();else if(escolha===null)$("#consentimento").hidden=false}
function definirConsentimento(valor){localStorage.setItem(CONSENTIMENTO,valor);$("#consentimento").hidden=true;if(valor==="permitido")carregarImagens()}
$("#aceitar-imagens").addEventListener("click",()=>definirConsentimento("permitido"));
$("#recusar-imagens").addEventListener("click",()=>definirConsentimento("recusado"));
function renderCategorias(){const categorias=["Todos",...new Set(PRODUTOS.map(p=>p.categoria))];$("#categorias").innerHTML=categorias.map(c=>'<button type="button" class="chip '+(c===categoriaAtiva?"ativo":"")+'" aria-pressed="'+(c===categoriaAtiva)+'" data-categoria="'+esc(c)+'">'+esc(c)+"</button>").join("")}
function linkMarketplace(url,nome){try{const u=new URL(url);const hosts=nome==="Shopee"?["shopee.com.br","www.shopee.com.br"]:["mercadolivre.com.br","www.mercadolivre.com.br"];if(u.protocol!=="https:"||!hosts.includes(u.hostname))return "";return '<a class="link-marketplace" href="'+esc(u.href)+'" target="_blank" rel="noopener noreferrer nofollow">'+nome+"</a>"}catch{return ""}}
function renderProdutos(){const termo=$("#busca").value.trim().toLocaleLowerCase("pt-BR");const lista=PRODUTOS.filter(p=>(categoriaAtiva==="Todos"||p.categoria===categoriaAtiva)&&[p.nome,p.descricao,p.categoria].join(" ").toLocaleLowerCase("pt-BR").includes(termo));if(!lista.length){$("#produtos").innerHTML='<p class="vazio">Nenhuma peça encontrada. Tente outra busca.</p>';return}
$("#produtos").innerHTML=lista.map(p=>{const links=[linkMarketplace(p.shopeeUrl,"Shopee"),linkMarketplace(p.mercadoLivreUrl,"Mercado Livre")].filter(Boolean);const imagem=imagemPermitida(p.imagem)?'<img data-imagem-externa="'+esc(p.imagem)+'" alt="'+esc(p.nome)+'" loading="lazy">':"";return '<article class="card"><div class="foto">'+imagem+'</div><div class="info"><span class="categoria">'+esc(p.categoria)+'</span><h3>'+esc(p.nome)+'</h3><p class="descricao">'+esc(p.descricao)+'</p>'+(p.preco>0?'<strong class="preco">'+moeda(p.preco)+'</strong>':"")+'<div class="links-produto">'+(links.length?links.join(""):'<span class="sem-link">Link de compra em breve</span>')+"</div></div></article>"}).join("");if(localStorage.getItem(CONSENTIMENTO)==="permitido")carregarImagens()}
$("#categorias").addEventListener("click",e=>{const b=e.target.closest("[data-categoria]");if(!b)return;categoriaAtiva=b.dataset.categoria;renderCategorias();renderProdutos()});
$("#busca").addEventListener("input",renderProdutos);
$("#ano").textContent=new Date().getFullYear();
renderCategorias();renderProdutos();mostrarConsentimento();