(function(){
  const detail=document.querySelector("section.detail");
  const skuNode=document.querySelector(".detail .code");
  if(!detail||!skuNode)return;
  const sku=skuNode.textContent.trim().toUpperCase();
  if(detail.dataset.mcGalleryReady==="true")return;
  detail.dataset.mcGalleryReady="true";

  const addStyles=()=>{
    if(document.getElementById("mc-product-media-style"))return;
    const style=document.createElement("style");
    style.id="mc-product-media-style";
    style.textContent=`
      .product-gallery{display:block!important;min-height:0!important;padding:14px!important;background:#f5f6f1!important;border:1px solid #e7eae3!important;border-radius:14px!important;overflow:hidden}
      .mc-gallery-stage{position:relative;display:flex;align-items:center;justify-content:center;min-height:340px;background:#fff;border-radius:10px;overflow:hidden;cursor:zoom-in}
      .mc-gallery-stage img{display:block;width:100%;height:clamp(300px,42vw,510px);max-height:510px;object-fit:contain;padding:12px}
      .mc-gallery-zoom{position:absolute;right:14px;bottom:14px;border:1px solid #e4e8e1;background:rgba(255,255,255,.94);color:#244638;border-radius:30px;padding:8px 12px;font:600 12px Arial;cursor:pointer;box-shadow:0 3px 12px rgba(20,40,28,.08)}
      .mc-gallery-thumbs{display:flex;gap:10px;overflow-x:auto;padding:13px 2px 2px;scrollbar-width:thin}
      .mc-gallery-thumb{flex:0 0 76px;width:76px;height:70px;border:1px solid #e1e6df;border-radius:8px;background:#fff;padding:4px;cursor:pointer;overflow:hidden}
      .mc-gallery-thumb[aria-current="true"]{border:2px solid #315b45;padding:3px;box-shadow:0 0 0 2px rgba(49,91,69,.10)}
      .mc-gallery-thumb img{display:block;width:100%;height:100%;object-fit:contain}
      .mc-gallery-count{display:flex;justify-content:space-between;align-items:center;color:#78847b;font:600 11px Arial;letter-spacing:.08em;padding:10px 2px 0;text-transform:uppercase}
      .mc-video-section{max-width:1180px;margin:12px auto 68px;padding:0 24px}
      .mc-video-head{margin-bottom:18px}
      .mc-video-kicker{display:block;color:#6b8b79;font:800 11px Arial;letter-spacing:2px;text-transform:uppercase;margin-bottom:7px}
      .mc-video-head h2{font:800 27px Manrope,Arial,sans-serif;color:#183d32;margin:0 0 6px}
      .mc-video-head p{color:#64756c;margin:0;font-size:14px}
      .mc-video-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:18px}
      .mc-video-card{background:#f5f6f1;border:1px solid #e7eae3;border-radius:13px;padding:10px;overflow:hidden}
      .mc-video-card video{display:block;width:100%;aspect-ratio:16/9;object-fit:contain;background:#111;border-radius:8px}
      .mc-video-label{padding:10px 4px 2px;color:#42564a;font:600 12px Arial}
      .mc-lightbox{border:0;padding:0;background:transparent;max-width:min(94vw,1200px);max-height:94vh;overflow:visible}
      .mc-lightbox::backdrop{background:rgba(10,20,15,.88);backdrop-filter:blur(4px)}
      .mc-lightbox-inner{position:relative;display:flex;align-items:center;justify-content:center;min-width:min(88vw,900px);min-height:240px}
      .mc-lightbox img{display:block;max-width:90vw;max-height:86vh;object-fit:contain;background:#fff;border-radius:8px}
      .mc-lightbox-close{position:absolute;right:-12px;top:-12px;width:38px;height:38px;border:0;border-radius:50%;background:#fff;color:#183d32;font-size:24px;line-height:1;cursor:pointer;box-shadow:0 3px 14px rgba(0,0,0,.2)}
      @media(max-width:760px){
        .product-gallery{padding:9px!important}
        .mc-gallery-stage{min-height:260px}
        .mc-gallery-stage img{height:clamp(250px,75vw,390px);padding:8px}
        .mc-gallery-thumb{flex-basis:64px;width:64px;height:60px}
        .mc-video-section{padding:0 16px;margin:8px auto 48px}
        .mc-video-grid{grid-template-columns:1fr;gap:12px}
        .mc-video-head h2{font-size:24px}
        .mc-lightbox-inner{min-width:88vw}
      }`;
    document.head.appendChild(style);
  };

  const buildGallery=(media)=>{
    const gallery=detail.querySelector(".product-gallery");
    if(!gallery)return;
    const original=gallery.querySelector(".main-product-image")||gallery.querySelector("img");
    const mainSrc=original?original.getAttribute("src"):"";
    const mainAlt=original?original.getAttribute("alt"):(sku+" product photo");
    const sources=[];
    if(mainSrc)sources.push({src:mainSrc,alt:mainAlt,label:"Main product"});
    (Array.isArray(media.images)?media.images:[]).forEach((file,index)=>{
      const src="../images/"+file;
      if(!sources.some(item=>item.src===src))sources.push({src,alt:sku+" product view "+(index+1),label:"Detail view "+(index+1)});
    });
    if(!sources.length)return;
    gallery.innerHTML="";
    const stage=document.createElement("div");
    stage.className="mc-gallery-stage";
    const image=document.createElement("img");
    image.src=sources[0].src;
    image.alt=sources[0].alt;
    image.fetchPriority="high";
    stage.appendChild(image);
    const zoom=document.createElement("button");
    zoom.type="button";
    zoom.className="mc-gallery-zoom";
    zoom.textContent="View larger";
    stage.appendChild(zoom);
    gallery.appendChild(stage);

    const count=document.createElement("div");
    count.className="mc-gallery-count";
    const countLabel=document.createElement("span");
    const countTotal=document.createElement("span");
    countTotal.textContent=String(sources.length).padStart(2,"0")+" IMAGES";
    count.append(countLabel,countTotal);
    gallery.appendChild(count);

    let active=0;
    const thumbs=document.createElement("div");
    thumbs.className="mc-gallery-thumbs";
    const buttons=[];
    const select=(index)=>{
      active=index;
      image.src=sources[index].src;
      image.alt=sources[index].alt;
      countLabel.textContent=String(index+1).padStart(2,"0")+" / "+String(sources.length).padStart(2,"0");
      buttons.forEach((button,i)=>button.setAttribute("aria-current",i===index?"true":"false"));
    };
    sources.forEach((item,index)=>{
      const button=document.createElement("button");
      button.type="button";
      button.className="mc-gallery-thumb";
      button.setAttribute("aria-label","Show "+item.label);
      button.setAttribute("aria-current",index===0?"true":"false");
      const thumb=document.createElement("img");
      thumb.src=item.src;
      thumb.alt="";
      thumb.loading="lazy";
      thumb.onerror=()=>{button.hidden=true};
      button.appendChild(thumb);
      button.addEventListener("click",()=>select(index));
      buttons.push(button);
      thumbs.appendChild(button);
    });
    if(sources.length>1)gallery.appendChild(thumbs);else count.hidden=true;
    select(0);

    const dialog=document.createElement("dialog");
    dialog.className="mc-lightbox";
    const inner=document.createElement("div");
    inner.className="mc-lightbox-inner";
    const large=document.createElement("img");
    const close=document.createElement("button");
    close.type="button";
    close.className="mc-lightbox-close";
    close.setAttribute("aria-label","Close image");
    close.textContent="×";
    inner.append(large,close);
    dialog.appendChild(inner);
    document.body.appendChild(dialog);
    const openLarge=()=>{large.src=sources[active].src;large.alt=sources[active].alt;if(typeof dialog.showModal==="function")dialog.showModal();};
    zoom.addEventListener("click",event=>{event.stopPropagation();openLarge()});
    stage.addEventListener("click",openLarge);
    close.addEventListener("click",()=>dialog.close());
    dialog.addEventListener("click",event=>{if(event.target===dialog)dialog.close()});
  };

  const buildVideos=(media)=>{
    const videos=Array.isArray(media.videos)?media.videos:[];
    if(!videos.length)return;
    const section=document.createElement("section");
    section.className="mc-video-section";
    const head=document.createElement("div");
    head.className="mc-video-head";
    head.innerHTML='<span class="mc-video-kicker">See it in action</span><h2>Product Videos</h2><p>Watch product details and demonstrations.</p>';
    section.appendChild(head);
    const grid=document.createElement("div");
    grid.className="mc-video-grid";
    videos.forEach((file,index)=>{
      const card=document.createElement("div");
      card.className="mc-video-card";
      const video=document.createElement("video");
      video.controls=true;
      video.preload="metadata";
      video.playsInline=true;
      video.src="../videos/"+file;
      video.setAttribute("aria-label",sku+" product demonstration "+(index+1));
      const label=document.createElement("div");
      label.className="mc-video-label";
      label.textContent="Product demonstration "+String(index+1).padStart(2,"0");
      video.addEventListener("error",()=>card.remove());
      card.append(video,label);
      grid.appendChild(card);
    });
    section.appendChild(grid);
    detail.insertAdjacentElement("afterend",section);
  };

  addStyles();
  fetch("../assets/product-media.json",{cache:"no-cache"})
    .then(response=>{if(!response.ok)throw new Error("Media manifest unavailable");return response.json()})
    .then(manifest=>{
      const media=manifest[sku];
      if(!media)return;
      buildGallery(media);
      buildVideos(media);
    })
    .catch(error=>console.warn("MiniCamp gallery error:",sku,error));
})();