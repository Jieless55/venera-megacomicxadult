// MegaComixAdult - Venera R18 漫画源基础模板
const name = "MegaComixAdult";
const baseUrl = "https://megacomicxadult.com";
const lang = "en";

async function home() {
  const html = await fetch(baseUrl).then(r => r.text());
  const $ = cheerio.load(html);
  const comics = [];

  $('div.grid div, div.item, .comic-thumb, .thumbnail, .card, .post').each((i, el) => {
    const $el = $(el);
    let title = $el.find('h3, .title, a, .name, span').first().text().trim();
    let cover = $el.find('img').attr('data-src') || $el.find('img').attr('src') || $el.find('img').attr('data-lazy-src');
    let link = $el.find('a').attr('href');

    if (cover && cover.startsWith('/')) cover = baseUrl + cover;
    if (link && link.startsWith('/')) link = baseUrl + link;
    if (link && !link.startsWith('http')) link = baseUrl + link;

    if (title && link) {
      comics.push({ title, cover, url: link });
    }
  });

  return { comics: comics.slice(0, 30) };
}

async function search(keyword, page = 1) {
  return { comics: [] };
}

async function detail(comicUrl) {
  return { title: "", cover: "", description: "", chapters: [] };
}

async function images(chapterUrl) {
  return [];
}

module.exports = { name, baseUrl, lang, home, search, detail, images };
