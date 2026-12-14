(function(){var c=document.getElementById('card');if(!c)return;
document.addEventListener('click',function(){var f=c.classList.toggle('flipped');
c.setAttribute('aria-pressed',f?'true':'false');document.body.classList.add('seen');});})();
