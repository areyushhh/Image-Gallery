const gallery=document.getElementById('gallery');
const images=['https://picsum.photos/seed/a/400/300','https://picsum.photos/seed/b/400/300','https://picsum.photos/seed/c/400/300','https://picsum.photos/seed/d/400/300','https://picsum.photos/seed/e/400/300'];
images.forEach(src=>{const img=document.createElement('img');img.src=src;gallery.appendChild(img)});