import{f as i,S as t}from"./index-pAM6cte1.js";function u(e,n,s){var l;const o=n.map((r,p)=>{const $=r.product.price*r.quantity;return[`${p+1}. ${r.product.name}`,`   Quantite: ${r.quantity}`,`   Prix unitaire: ${i(r.product.price)}`,`   Sous-total: ${i($)}`].join(`
`)}).join(`

`),a=(l=e.notes)!=null&&l.trim()?`Notes: ${e.notes.trim()}`:"Notes: -";return["Nouvelle commande - Fifty Store","",`Client: ${e.fullName}`,`Telephone: ${e.phone}`,`Ville: ${e.city}`,`Adresse: ${e.address}`,a,"","Produits:",o,"",`Total: ${i(s)}`,`Paiement: ${t.paymentLabel}`,`Livraison: ${t.deliveryLabel}`].join(`
`)}function d(e,n=1){return["Bonjour Fifty Store,","","Je souhaite commander ce produit:",`Produit: ${e.name}`,`Marque: ${e.brand}`,`Prix unitaire: ${i(e.price)}`,`Quantite: ${n}`,`Total: ${i(e.price*n)}`,`Paiement: ${t.paymentLabel}`,`Livraison: ${t.deliveryLabel}`].join(`
`)}function m(e){const n=e.map((o,a)=>`${a+1}. ${o.name} - ${i(o.price)}`),s=e.reduce((o,a)=>o+a.price,0);return["Bonjour Fifty Store,","","Je souhaite composer ce pack:",...n,"",`Total affiche: ${i(s)}`,`Paiement: ${t.paymentLabel}`,`Livraison: ${t.deliveryLabel}`,"","Merci de confirmer la disponibilite et une eventuelle offre pack."].join(`
`)}function f(e){const n=encodeURIComponent(e);window.open(`https://wa.me/${t.whatsappNumber}?text=${n}`,"_blank","noopener,noreferrer")}export{d as a,u as b,m as c,f as o};
