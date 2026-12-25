// Multi-MP3's own rules, ported from the public repo (MIT): github.com/TC6IDM/Multi-MP3
// src/loudness.py plan_steps, src/match.py score (for a title that matches), src/ratelimit.py.
(function(){
  var STEP=20*Math.log10(Math.pow(2,.25)), PEAK=-1;               // one global_gain step: 1.505 dB
  window.MM={
    STEP:STEP,
    /* how many steps bring a song to the target; a quiet one only goes up as far as its peak allows */
    planSteps:function(lufs,peak,target){
      var want=Math.round((target-lufs)/STEP),steps=want;
      if(steps>0)steps=Math.min(steps,Math.max(0,Math.floor((PEAK-peak)/STEP)));
      return {steps:steps,limited:steps<want};
    },
    /* title 0.55, length 0.30, artist 0.15; used only at 0.70 or more. c.title is the app's own title score
       (extra words such as "live" lower it); the tie-break for view counts, up to 0.03, is left out */
    ACCEPT:.70,
    score:function(want,c){
      var diff=Math.abs(want-c.len);
      if(diff>Math.max(12,want*.10))return {score:.3,why:'length off by '+Math.round(diff)+' s'};
      var dur=diff<=3?1:diff<=8?.8:diff<=15?.5:.2,t=.55*(c.title||1)+.30*dur+(c.artist?.15:0)+(c.official?.03:0),why=['title','length ±'+Math.round(diff)+' s',c.artist?'artist':'artist not named'];
      if(c.other){t-=.25;why.push('by '+c.other);}
      if(c.version){t-=.4;why.push('version: '+c.version);}
      return {score:Math.max(0,Math.min(1,t)),why:why.join(', ')};
    },
    /* the pace of one service: a step up after every 10 clean songs, halved when it is told to slow down */
    pace:function(o){
      var r=o.start,streak=0,out=[r];
      for(var i=1;i<=o.songs;i++){
        if(o.limits.indexOf(i)>=0){r=Math.max(o.min,r/2);streak=0;}
        else if(++streak>=10){streak=0;r=Math.min(o.max,r+1);}
        out.push(r);
      }
      return out;
    }
  };
  /* clips: muted, only the scheme that shows, only on screen, still under reduced motion */
  addEventListener('DOMContentLoaded',function(){
    var rm=matchMedia('(prefers-reduced-motion: reduce)');
    [].forEach.call(document.querySelectorAll('[data-clip]'),function(box){
      var btn=box.querySelector('button'),v=[].slice.call(box.querySelectorAll('video')),seen=false,on=!rm.matches;
      function go(){v.forEach(function(x){if(on&&seen&&getComputedStyle(x).display!=='none'){var p=x.play();if(p)p.catch(function(){});}else x.pause();});btn.textContent=on?'Pause':'Play';}
      btn.addEventListener('click',function(){on=!on;go();});
      new IntersectionObserver(function(e){seen=e[e.length-1].isIntersecting;go();},{threshold:.2}).observe(box);
      matchMedia('(prefers-color-scheme: dark)').addEventListener('change',go);go();
    });
  });
})();
