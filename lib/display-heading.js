// Capitalization for display headings only; metadata, slugs and article content keys stay intact.
export function displayHeading(text) {
 const particles = new Set(['di','ke','dari','dan','atau','untuk','yang','dengan','pada','dalam','hingga','sebagai','agar','oleh','tanpa','serta','antara','per','bagi','karena','tentang','sebelum','setelah','sampai','terhadap','jika','apabila','secara','vs']);
 let first = true;
 return text.replace(/\p{L}+(?:-\p{L}+)*/gu, word => {
   const result = !first && particles.has(word.toLowerCase()) ? word.toLowerCase() : word[0].toUpperCase() + word.slice(1);
   first = false;
   return result;
 });
}
