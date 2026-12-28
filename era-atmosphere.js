document.addEventListener('DOMContentLoaded',()=>{const era=document.body.dataset.era;if(!era||matchMedia('(prefers-reduced-motion: reduce)').matches)return;const types={first:'ember',second:'ring-mote',third:'ash',fourth:'starlight',hobbit:'leaf'};const layer=document.createElement('div');layer.className='atmosphere-layer';layer.setAttribute('aria-hidden','true');document.body.prepend(layer);for(let i=0;i<30;i++){const particle=document.createElement('i');particle.className='era-particle '+types[era];particle.style.left=Math.random()*100+'%';particle.style.top=Math.random()*115+'%';particle.style.setProperty('--duration',8+Math.random()*11+'s');particle.style.setProperty('--delay',-Math.random()*14+'s');particle.style.setProperty('--drift',Math.round(-45+Math.random()*90)+'px');particle.style.setProperty('--opacity',(0.25+Math.random()*0.55).toFixed(2));layer.append(particle)}if(matchMedia('(pointer:fine)').matches){const cursor=document.createElement('div');cursor.className='era-cursor '+era;cursor.setAttribute('aria-hidden','true');document.body.append(cursor);
    document.addEventListener('pointermove', event => {
      cursor.style.left = event.clientX + 'px';
      cursor.style.top = event.clientY + 'px';
      document.body.classList.add('atmospheric-cursor');
      const overControl = event.composedPath().some(node => node instanceof Element && node.matches('a, button, summary'));
      cursor.classList.toggle('cursor-over', overControl);
    });
  }
});
