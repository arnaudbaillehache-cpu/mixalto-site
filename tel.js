/* Téléphone : bouton « M'envoyer le lien pour mon PC » (29/12) */
document.querySelectorAll('[data-lien-pc]').forEach(function(b){b.addEventListener('click',function(){
 var en=document.documentElement.lang==='en';
 var url=en?'https://mixalto.com/en/telecharger.html':'https://mixalto.com/telecharger.html';
 var text=en?'Mixalto, the DJ assistant for Windows. Free 14-day trial, to open on my PC:':'Mixalto, l\u2019assistant DJ pour Windows. Essai gratuit 14 jours, \u00e0 ouvrir sur mon PC :';
 var mail=function(){location.href='mailto:?subject='+encodeURIComponent(en?'Mixalto for my PC':'Mixalto pour mon PC')+'&body='+encodeURIComponent(text+'\n'+url)};
 if(navigator.share){navigator.share({title:'Mixalto',text:text,url:url}).catch(function(e){if(e&&e.name!=='AbortError')mail()})}else mail();
})});
