/* MiniCamp product media gallery
   Additional media is loaded from assets/product-media.json.
   Existing product main images are intentionally left untouched. */
(async function () {
  const detail = document.querySelector("section.detail");
  const skuNode = document.querySelector(".detail .code");
  if (!detail || !skuNode) return;
  const sku = skuNode.textContent.trim().toUpperCase();
  try {
    const response = await fetch("../assets/product-media.json", { cache: "no-cache" });
    if (!response.ok) return;
    const manifest = await response.json();
    const media = manifest[sku];
    if (!media) return;
    const images = Array.isArray(media.images) ? media.images : [];
    const videos = Array.isArray(media.videos) ? media.videos : [];
    if (!images.length && !videos.length) return;

    const section = document.createElement("section");
    section.className = "product-media-section";
    section.setAttribute("aria-label", sku + " additional product media");
    const heading = document.createElement("div");
    heading.className = "product-media-heading";
    heading.innerHTML = '<span class="eyebrow">More to explore</span><h2>Product Gallery</h2><p>More views and demonstrations of this model.</p>';
    section.appendChild(heading);

    if (images.length) {
      const grid = document.createElement("div");
      grid.className = "product-media-images";
      images.forEach((file, index) => {
        const figure = document.createElement("figure");
        figure.className = "product-media-image";
        const img = document.createElement("img");
        img.src = "../images/" + file;
        img.alt = sku + " product view " + (index + 1);
        img.loading = "lazy";
        img.addEventListener("error", () => figure.remove(), { once: true });
        figure.appendChild(img);
        grid.appendChild(figure);
      });
      section.appendChild(grid);
    }
    if (videos.length) {
      const grid = document.createElement("div");
      grid.className = "product-media-videos";
      videos.forEach((file, index) => {
        const video = document.createElement("video");
        video.controls = true;
        video.preload = "metadata";
        video.playsInline = true;
        video.src = "../videos/" + file;
        video.setAttribute("aria-label", sku + " product demonstration " + (index + 1));
        video.addEventListener("error", () => video.remove(), { once: true });
        grid.appendChild(video);
      });
      section.appendChild(grid);
    }
    detail.insertAdjacentElement("afterend", section);
  } catch (error) {
    console.warn("MiniCamp product media could not be loaded for " + sku, error);
  }
})();