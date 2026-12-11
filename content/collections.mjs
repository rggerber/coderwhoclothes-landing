// Stable aesthetic groups. Add any number of collages to a group's slug.
export const aesthetics = [
  ['collected-contrast', 'Collected Contrast', 'Embroidery, fluid satin and unexpected color. Pieces with individual character, brought together with intention.', '6325807', '#d7dbc6'],
  ['tempered-romance', 'Tempered Romance', 'Draping, soft shapes and delicate details, balanced with grounded everyday pieces.', '5817907', '#e5d3cc'],
  ['relaxed-layering', 'Relaxed Layering', 'Easy denim, loose proportions and thoughtful layers for everyday dressing.', '5041895', '#d6dee0'],
  ['controlled-sensuality', 'Controlled Sensuality', 'A considered approach to revealing lines, draped shapes and evening dressing.', '4898061', '#d9c5bb'],
  ['refined-ease', 'Refined Ease', 'Soft draping and clean tailoring. Understated pieces with a distinctive point of view.', '4715550', '#e7dfce'],
  ['sculpted-contrast', 'Sculpted Contrast', 'An exploration of silhouette: defined shapes, contrasting proportions and an intentional balance.', '4682462', '#d6d0c6'],
  ['cultured-eclectic', 'Cultured Eclectic', 'Unexpected combinations, expressive details and pieces that feel collected over time.', '4352313', '#d5c7b4'],
  ['sculpted-minimalism', 'Sculpted Minimalism', 'Shape and proportion take the lead in a restrained, considered wardrobe.', '4187672', '#e5e1d9'],
  ['structured-intelligence', 'Structured Intelligence', 'An edit centered on structure, precise lines and thoughtful outfit composition.', '4178531', '#c8ced0'],
  ['controlled-wild', 'Controlled Wild', 'Animal print and statement texture, grounded by simpler supporting pieces.', '4163437', '#d6c3a7'],
].map(([slug, title, description, collectionId, color]) => ({ slug, title, description, color, shopUrl: `https://shopmy.us/shop/collections/${collectionId}` }));

// User-selected moodboard covers, kept in their full original proportions.
const coverSlugs = ["collected-contrast", "controlled-wild", "structured-intelligence", "sculpted-minimalism", "cultured-eclectic", "sculpted-contrast", "refined-ease", "relaxed-layering", "controlled-sensuality", "tempered-romance"];
for (const group of aesthetics) {
 if (coverSlugs.includes(group.slug)) {
  group.cover = `/aesthetic-covers/${group.slug}.jpg`;
  group.coverAlt = `${group.title} outfit moodboard`;
 }
}

// Edits → category → individual edit → visuals. Aesthetics stay separate.
export const editCategories = [
  { slug: 'gift-guides', title: 'Gift Guides', description: 'Thoughtful finds for giving, from small delights to pieces worth the upgrade. Browse curated ideas by budget and occasion.', color: '#e5d5cc' },
  { slug: 'fall-fashion', title: 'Fall/Winter Fashion', description: 'Fall and winter fashion inspiration through rich textures, relaxed tailoring, coats and secondhand finds. Explore seasonal color stories and outfit ideas.', color: '#d6c3af' },
  { slug: 'statement-bags-clutches', title: 'Statement Bags & Clutches', description: 'Distinctive bags, evening clutches and accessories worth building an outfit around. Explore color stories and considered shapes.', color: '#ded6c7' },
];

// Set category on every edit. Optional path preserves a legacy public URL.
// Collages and guide visuals are stored separately below.
export const editTopics = [
  { slug: 'green-bags', category: 'statement-bags-clutches', path: '/collections/edits/green-bags/', title: 'Green bags', description: 'A color-focused edit of green evening bags, clutches and statement shapes.', color: '#cdd7b4', shopUrl: 'https://shopmy.us/collections/8326267', shopLabel: 'Browse the wider bag collection' },
  { slug: 'gifts-under-50', category: 'gift-guides', title: 'Gifts Under $50', layout: 'editorial', searchTitle: 'Gifts Under $50: Thoughtful Gift Guide', description: 'Little luxuries, personal accessories, beauty finds and thoughtful objects I would actually give. Explore the gift guide and shop the full selection.', metaDescription: 'Explore Rebecca Gerber’s Gifts Under $50 guide, with ideas across accessories, beauty, home and more. View the editorial slides and shop the linked collection.', color: '#e8ddd2', cover: '/collection-assets/01-under-50-01.webp', coverAlt: 'Gifts Under $50 editorial cover featuring gold earrings, a bright scarf, beauty products and accessories.', coverWidth: 1080, coverHeight: 1920, showCoverOnPage: false, shopUrl: 'https://shopmy.us/collections/8678994', shopLabel: 'Shop Gifts Under $50', galleryTitle: 'The gift guide', note: 'These slides were designed for social sharing. Shop the linked collection for the full list and current product details.' },
  { slug: 'gifts-under-100', category: 'gift-guides', title: 'Gifts Under $100', layout: 'editorial', searchTitle: 'Gifts Under $100: Considered Gift Guide', description: 'Pieces worth the upgrade: expressive accessories, soft layers, beauty and home finds that feel special to give. Explore the guide and shop the full selection.', metaDescription: 'Explore Rebecca Gerber’s Gifts Under $100 guide, with considered fashion, beauty and home gift ideas. View the editorial slides and shop the linked collection.', color: '#ded4d4', cover: '/collection-assets/02-under-100-01.webp', coverAlt: 'Gifts Under $100 editorial cover featuring a lilac sweater, red pouch, colorful bowl, beauty products and accessories.', coverWidth: 1080, coverHeight: 1920, showCoverOnPage: false, shopUrl: 'https://shopmy.us/collections/8678998', shopLabel: 'Shop Gifts Under $100', galleryTitle: 'The gift guide', note: 'These slides were designed for social sharing. Shop the linked collection for the full list and current product details.' },
];

for (const [slug, title, prefix, collectionId, description, color] of [
  ['gifts-under-250', 'Gifts Under $250', '03-under-250', '8679003', 'A considered mix of fashion, accessories, jewelry and pieces for the home, with gifts for the people closest to you.', '#ded6cb'],
  ['the-splurge', 'The Splurge', '04-splurge', '8679006', 'Statement pieces and enduring luxuries for a memorable gift.', '#d7c8bb'],
  ['whats-on-my-wishlist', "What's on My Wishlist", '05-wishlist', '8679008', 'The fashion, accessories and jewelry I keep coming back to.', '#ded2ca'],
  ['gifts-for-the-homebody', 'Gifts for the Homebody', '06-homebody', '8679009', 'Comfort, character and little rituals for staying in.', '#d9dbca'],
  ['jewelry-shell-actually-wear', "Jewelry She'll Actually Wear", '07-jewelry', '8679011', 'Everyday pieces with a little sparkle, from delicate details to expressive rings.', '#e7dcd0'],
  ['vintage-designer-gifts', 'Vintage Designer Gifts', '08-vintage', '8679012', 'Pre-owned designer finds with individual character.', '#d6c8b7'],
  ['gifts-for-him', 'Gifts for Him', '09-for-him', '8679014', 'Useful, considered gifts for his wardrobe and everyday life.', '#ded8cc'],
]) {
  editTopics.push({
    slug, category: 'gift-guides', title, layout: 'editorial',
    searchTitle: `${title}: Coder Who Clothes Gift Guide`, description: `${description} Explore the slides and shop the full selection.`,
    metaDescription: `Explore Rebecca Gerber’s ${title} guide. View the editorial slides and shop the linked collection.`,
    color, cover: `/collection-assets/${prefix}-01.webp`, coverAlt: `${title} editorial gift guide cover.`,
    coverWidth: 1080, coverHeight: 1920, showCoverOnPage: false,
    shopUrl: `https://shopmy.us/collections/${collectionId}`, shopLabel: `Shop ${title}`,
    galleryTitle: 'The gift guide',
    note: 'These slides were designed for social sharing. Shop the linked collection for the full list and current product details.',
  });
}

editTopics.push({
  slug: 'nico', category: 'fall-fashion', title: 'Nico', layout: 'editorial', showCoverOnPage: false,
  searchTitle: 'Nico: Elevated Denim & Neutral Fall Outfit Ideas',
  description: 'Nico is a considered approach to everyday dressing, built around elevated denim, tonal browns, and sophisticated combinations of cream, camel, and navy. The collection brings together relaxed tailoring, rich textures, soft knitwear, and polished accessories for a wardrobe that feels effortless but intentional.',
  metaDescription: 'Explore elevated denim outfit ideas, chocolate brown outfits, and cream, camel and navy combinations in Nico, a considered fall fashion edit by Rebecca Gerber.',
  color: '#d6c3af', cover: '/collection-assets/nico-elevated-denim.jpeg',
  coverAlt: 'Nico editorial collage with relaxed blue denim, black tailoring, cream tops and brown accessories.',
  coverWidth: 1299, coverHeight: 1938,
  shopUrl: 'https://shopmy.us/collections/8644947', shopLabel: 'Shop the Edit',
  interpretation: 'These AI-assisted styling interpretations explore the Nico collection. Colors, proportions and details may differ from the linked products; exact product correspondence has not been independently verified. Refer to the ShopMy collection for product details.',
});

export const editPath = group => group.path || `/collections/edits/${group.category}/${group.slug}/`;
export const groupPath = (section, group) => section === 'edits' ? editPath(group) : `/collections/aesthetics/${group.slug}/`;

// Publication is authorized by Rebecca for this batch, including retained sold-out links.
// Set status: 'published' only after the image, product facts and destination
// have been reviewed. Drafts are excluded from normal production builds.
export const collages = [
  { slug: 'green-four-ways', section: 'edits', group: 'green-bags', title: 'Green, four ways.', searchTitle: 'Green Evening Bags: Satin, Beaded and Leather Styles', description: 'A color-focused shopping edit: compare green satin, beaded texture and a sculptural leather knot. Try these accents with cream, chocolate or black.', image: 'green-four-ways.webp', alt: 'Collage of four green bags: STAUD Eve clutch, FANCI CLUB forest-green long clutch, peridot beaded Josphine bag and MÉLISSE knot bag.', products: ['STAUD Eve clutch in Wasabi', 'Peridot beaded Josphine mini bag', 'FANCI CLUB Extended Ostrich Long Clutch in Forest Green', 'MÉLISSE chartreuse leather knot bag'] },
  { slug: 'lace-satin-and-green', section: 'aesthetics', group: 'collected-contrast', title: 'Lace, satin & a little green', searchTitle: 'Lace Top and Satin Maxi Skirt Outfit Ideas', description: 'A texture-led outfit study combining embroidery, ivory satin and a moss-green bag.', image: '01.png', alt: 'Four-piece collage with an ivory pleated maxi skirt, black embroidered jacket, green tassel bag and black lace-trimmed top.', products: ['Manière De Voir Fiona ivory satin skirt', 'RIXO Denver embroidered jacket', 'SIMONMILLER moss-green tassel bag', 'RIXO Emmie lace-trimmed top'] },
  { slug: 'soft-shapes-interesting-layers', section: 'aesthetics', group: 'tempered-romance', title: 'Soft shapes. Interesting layers.', searchTitle: 'Asymmetric Skirt Outfit Ideas with Draped Tops', description: 'Two top directions to consider with an asymmetric skirt: a draped sleeveless shape or a close-fitting knit.', image: '02.png', alt: 'Four-piece collage of a pear-colored top, asymmetric skirt, black ballet flats and a mocca turtleneck.', products: ['The Five Studio Rio top in pear', '1999 Estudio Falda Sueño Café', 'Scarlet & Sam Noa black ballet flats', 'The Five Studio Frida mocca turtleneck'] },
  { slug: 'relaxed-denim-layers', section: 'aesthetics', group: 'relaxed-layering', title: 'Relaxed layers. Considered details.', searchTitle: 'Relaxed Denim Outfit Ideas with a Cream Jacket', description: 'Light denim and cream create an easy base; a loose shirt and a structured jacket give two layering options.', image: '03.png', alt: 'Four-piece collage of a putty jacket, light jeans, denim shirt and light-colored sandal clogs.', products: ['OZMA Loretta jacket in putty', 'OZMA Cinch jeans in salt', 'OZMA Denim Marcie shirt', 'Rachel Comey Sesley sandal clogs'] },
  { slug: 'ivory-satin-black-tailoring', section: 'aesthetics', group: 'refined-ease', title: 'Ivory satin. Black tailoring.', searchTitle: 'Ivory Satin Top and Black Wide-Leg Pants Outfit', description: 'Soft draping with a clean trouser line: a dinner outfit idea with a woven bag and coffee-colored heels.', image: '04.png', alt: 'Four-piece collage of an ivory cowl-neck satin top, black wide-leg pants, coffee-colored heels and a black woven bag.', products: ['JAKI Les ivory satin top', 'DISSH Parker black wide-leg pants', 'St. Agni Petit Pouch heels in coffee', 'St. Agni black woven mini tote'] },
  { slug: 'animal-print-controlled-dose', section: 'aesthetics', group: 'controlled-wild', title: 'Animal print. A controlled dose.', searchTitle: 'Animal Print Outfit Ideas with Black Trousers', description: 'Choose a printed coat or a tiger clutch as the focal point, with simpler black pieces to ground the look.', image: '05.png', alt: 'Four-piece collage of a tiger-print clutch, black faux-leather trousers, animal-print coat and wide black belt.', products: ['Le Nodo Le Clutch Classic Tigre', 'SEROYA Ronja black trousers', 'SEROYA Chiara Bengal-print coat', 'St. Agni Wide Classic Belt in black'] },
].map(item => ({ ...item, status: 'published' }));

// Approved final editorial images supplied by Rebecca. No unverified product names.
collages.push(
  { slug: 'elevated-denim', section: 'edits', group: 'nico', status: 'published', title: 'Elevated Denim', searchTitle: 'Nico — Elevated Denim Outfit Ideas', description: 'Relaxed denim meets black tailoring, contrast-trimmed knitwear, and refined accessories. An exploration of making familiar wardrobe pieces feel more considered.', image: 'nico-elevated-denim.jpeg', width: 1299, height: 1938, alt: 'AI-assisted Nico editorial collage showing wide-leg blue denim with black blazers and trench styling, cream blouses, contrast-trimmed cardigans and brown bags.', interpretation: true },
  { slug: 'espresso-dressing', section: 'edits', group: 'nico', status: 'published', title: 'Espresso Dressing', searchTitle: 'Nico — Espresso Dressing & Chocolate Brown Outfits', description: 'Rich browns, suede textures, soft knits, and relaxed tailoring create a tonal wardrobe with depth and character.', image: 'nico-espresso-dressing.jpeg', width: 1320, height: 1964, alt: 'AI-assisted Espresso Dressing editorial collage showing tonal brown outfits with checked tailoring, textured knitwear, a camel skirt, trousers and brown accessories.', interpretation: true },
  { slug: 'cream-camel-navy', section: 'edits', group: 'nico', status: 'published', title: 'Cream, Camel & Navy', searchTitle: 'Nico — Cream, Camel & Navy Outfit Ideas', description: 'Soft cream knitwear and camel suede meet structured navy pieces, balancing ease with a more polished silhouette.', image: 'nico-cream-camel-navy.jpeg', width: 1320, height: 1962, alt: 'AI-assisted Nico editorial collage combining cream knitwear and blouses, a camel skirt, navy trousers and outerwear, and brown bags and heels.', interpretation: true },
);

// Supplied social slides in original sequence and proportions. Current shopping
// details are supplied by each guide's ShopMy collection.
for (const [group, prefix, count, title] of [
  ['gifts-under-50', '01-under-50', 9, 'Gifts Under $50'],
  ['gifts-under-100', '02-under-100', 11, 'Gifts Under $100'],
  ['gifts-under-250', '03-under-250', 10, 'Gifts Under $250'],
  ['the-splurge', '04-splurge', 10, 'The Splurge'],
  ['whats-on-my-wishlist', '05-wishlist', 8, "What's on My Wishlist"],
  ['gifts-for-the-homebody', '06-homebody', 8, 'Gifts for the Homebody'],
  ['jewelry-shell-actually-wear', '07-jewelry', 11, "Jewelry She'll Actually Wear"],
  ['vintage-designer-gifts', '08-vintage', 3, 'Vintage Designer Gifts'],
  ['gifts-for-him', '09-for-him', 4, 'Gifts for Him'],
]) {
  // The final social slide asks viewers to comment for links. The website has
  // a direct ShopMy button instead, so omit that slide from the gallery.
  for (let number = 1; number < count; number++) {
    const page = String(number).padStart(2, '0');
    collages.push({ slug: `slide-${page}`, section: 'edits', group, status: 'published', title: number === 1 ? 'The cover' : `Gift ideas · ${page}`, searchTitle: `${title} — Slide ${number} of ${count - 1}`, description: number === 1 ? `An introduction to the ${title} edit.` : `A page of ideas from the ${title} guide.`, image: `${prefix}-${page}.webp`, width: 1080, height: 1920, alt: `${title} editorial gift guide collage, slide ${number} of ${count - 1}.`, interpretation: true });
  }
}

// Fall/Winter '26 secondhand finds: 14 four-product visuals covering all 56 items
// in ShopMy collection 9344223. Product photos are the listing photos. eBay listings
// without a readable title are described by what is pictured, not given a product name.
// Newest edits go first in their category: insert before older ones.
editTopics.splice(editTopics.findIndex(t => t.category === 'fall-fashion'), 0, {
  slug: 'fall-winter-26-secondhand-finds', category: 'fall-fashion', title: "Fall/Winter '26 Secondhand Finds", layout: 'editorial', showCoverOnPage: false,
  searchTitle: "Affordable Fall/Winter '26 Secondhand Finds: Fur Collars, Tapestry, Deep Reds & Velvet",
  description: "Affordable secondhand finds inspired by my Pinterest this season: fur collars, tapestry jackets, deep reds and velvet. A lot of what's trending was already in style in earlier eras, so the originals are sitting on eBay, Poshmark and vintage sites in better materials and for better prices. Take what resonates and leave the rest.",
  metaDescription: "Shop Rebecca Gerber's affordable Fall/Winter '26 secondhand edit: vintage and pre-owned fur collars, tapestry jackets, deep red accessories, velvet blazers, leopard and textured bags.",
  color: '#d9c7b4', cover: '/collection-assets/secondhand-00-cover.webp',
  coverAlt: 'Fall/Winter 26 secondhand finds cover with twelve pieces: a faux fur collar maxi coat, red brocade velvet blazer, red Loewe drawstring bag, cream faux fur jacket, Etro paisley jacket, Saint Laurent red slingbacks, maroon velvet blazer, spotted faux fur coat, zebra bag, Christian Lacroix tapestry blazer, Manolo Blahnik leopard pumps and a paillette midi skirt.',
  coverWidth: 1000, coverHeight: 1500,
  shopUrl: 'https://shopmy.us/collections/9344223', shopLabel: 'Shop the secondhand edit', galleryTitle: 'The edit',
  note: 'Every piece is secondhand, so each listing is one of a kind and may sell. Shop the linked collection for current availability, sizes and prices.',
});

const SH = 'fall-winter-26-secondhand-finds';
collages.push({ slug: 'the-cover', section: 'edits', group: SH, status: 'published', title: 'The cover', searchTitle: "The cover — Fall/Winter '26 Secondhand Finds", description: 'Twelve pieces from the edit at a glance: fur collars, tapestry, deep reds, velvet, leopard and zebra.', image: 'secondhand-00-cover.webp', width: 1000, height: 1500, alt: 'Fall/Winter 26 secondhand finds cover with twelve pieces from the edit.', products: ['House of Harlow 1960 black wool blend maxi coat with detachable faux fur collar', 'Free People Victorian brocade tapestry velvet blazer in red', 'Vintage Loewe red leather Anagram mini Flamenco drawstring crossbody bag', 'Marc Jacobs cream vintage 2000 faux fur cropped jacket', 'Etro paisley jacquard jacket in black and multicolor', 'Saint Laurent red patent pointed slingback pumps', 'Zara maroon velvet fitted blazer with faux fur cuffs', 'Spotted faux fur coat (eBay find)', 'Laura Di Maggio zebra print handbag', 'Christian Lacroix Paris tapestry jacquard embellished brown blazer', 'Manolo Blahnik leopard-print pointed toe pumps', 'Rohe paillette-embellished midi skirt'] });
for (const [n, slug, title, description, alt, products] of [
  ['01', 'deep-red-accessories', 'Deep red, the accessories.', 'The easiest way into deep red: one bag or one pair of shoes against brown, cream or black.', 'Four deep red accessories: a vintage Loewe leather drawstring crossbody, Saint Laurent red patent slingback pumps, a Mansur Gavriel BonBon bag in red patent and a Mansur Gavriel red leather mini bucket bag.', ['Vintage Loewe red leather Anagram mini Flamenco drawstring crossbody bag', 'Saint Laurent red patent pointed slingback pumps', 'Mansur Gavriel BonBon bag in red patent leather', 'Mansur Gavriel red leather mini bucket bag']],
  ['02', 'deep-red-pieces', 'Deep red, head to toe.', 'Red in bigger doses: leather trousers, brocade velvet, a toggle jacket and a feather-trimmed mini.', 'Four deep red pieces: red leather trousers, a Free People brocade velvet blazer, a Burberry red toggle jacket and a 16Arlington burgundy sequin mini skirt with feather trim.', ['Red leather trousers (eBay find)', 'Free People Victorian brocade tapestry velvet blazer in red', 'Burberry red jacket', '16Arlington Giaci feather-trimmed sequined mini skirt in Borgogna']],
  ['03', 'velvet', 'Velvet, four ways.', 'Maroon, mauve, gold and a floral ombre: velvet that reads more interesting than black.', 'Four velvet pieces: a Zara maroon velvet blazer with faux fur cuffs, a Zara mauve double-breasted velvet blazer, a Zara golden long velvet coat and an Etro ombre floral tapestry jacket.', ['Zara maroon velvet fitted blazer with faux fur cuffs', 'Zara double-breasted velvet faux fur blazer in mauve', 'Zara ZW Collection long velvet coat with frog fastening in gold', 'Etro Milano ombre floral tapestry jacket in wool velvet']],
  ['04', 'tapestry-jackets', 'Tapestry jackets.', 'The tapestry jacket is everywhere this season, and the designer originals are easy to find secondhand.', 'Four tapestry jackets: an Etro black paisley jacquard jacket, a Christian Lacroix brown tapestry blazer, an embroidered jacket with faux fur trim and an Etro vintage silk patchwork jacket.', ['Etro paisley jacquard jacket in black and multicolor', 'Christian Lacroix Paris tapestry jacquard embellished brown blazer', 'Embroidered jacket with faux fur trim (eBay find)', 'Etro vintage patchwork silk jacket']],
  ['05', 'brocade-and-embellishment', 'Brocade & embellishment.', 'Texture that does the work for you: brocade, beading, a printed silk skirt and quilting.', 'Four embellished pieces: a dark floral brocade coat, a Tory Burch green embellished jacket, a printed silk scarf skirt and an ivory quilted jacket.', ['Dark floral brocade coat (eBay find)', "Tory Burch 'Avery' Hills embellished linen blend jacket", 'Silk scarf-print skirt (eBay find)', 'Ivory quilted jacket (eBay find)']],
  ['06', 'fur-collars', 'Fur collars, four ways.', 'The faux fur collar on a long coat, a duster, a cape and a leopard coat.', 'Four coats with fur collars: a House of Harlow 1960 black maxi coat, a LUSH tan duster cardigan, a check cape and a leopard print coat.', ['House of Harlow 1960 black wool blend maxi coat with detachable faux fur collar', 'LUSH faux fur collar duster cardigan in tan', 'Check cape with dark fur collar (eBay find)', 'Leopard print coat with fur collar (eBay find)']],
  ['07', 'faux-fur', 'Faux fur, all of it.', 'A cropped jacket, a two-tone teddy, a stole and a hooded bomber.', 'Four faux fur pieces: a Marc Jacobs cream cropped jacket, an Unreal Fur cream and black teddy jacket, a Silk & Sable chocolate stole and a Donna Salyers brown hooded bomber.', ['Marc Jacobs cream vintage 2000 faux fur cropped jacket', 'Unreal Fur two-tone faux fur teddy jacket in cream and black', 'Silk & Sable chocolate brown faux fur stole', 'Donna Salyers Fabulous Furs faux fur hooded bomber jacket in brown']],
  ['08', 'statement-coats', 'The statement coat.', 'One coat that makes jeans and a sweater feel finished.', 'Four statement coats: a Mixit ivory velvet overcoat with faux fur trim, an amber faux fur coat, a long black coat with fur trim and a leopard faux fur coat.', ['Mixit Y2K ivory velvet faux fur trim overcoat', 'Amber faux fur coat (eBay find)', 'Long black coat with fur trim (eBay find)', 'Leopard faux fur coat (eBay find)']],
  ['09', 'leopard', 'Leopard, four ways.', 'Leopard as a coat, a silk scarf, a pump and a bag. Pick the dose you actually like.', 'Four leopard pieces: a spotted faux fur coat, a Bill Blass vintage silk leopard scarf, Manolo Blahnik leopard pumps and a Cavalcanti leopard haircalf bag.', ['Spotted faux fur coat (eBay find)', 'Bill Blass 70s silk leopard and accessory print scarf', 'Manolo Blahnik leopard-print pointed toe pumps', 'Cavalcanti leopard print haircalf bag with black trim']],
  ['10', 'textured-bags', 'The textured bag.', 'Zebra, cowhide, croc and macramé: a bag with texture carries a simple outfit.', 'Four textured bags: a Laura Di Maggio zebra print handbag, a cowhide pattern hobo bag, a Danse Lente green croc-embossed crossbody and a Clare V red macramé tote.', ['Laura Di Maggio zebra print handbag', 'Cowhide pattern hobo bag in white and brown', 'Danse Lente green and black croc-embossed crossbody bag', 'Clare V red knotted macramé tote bag']],
  ['11', 'shimmer', 'A little shimmer.', 'Sequins and gold for the season, in pieces you would still wear in daylight.', 'Four shimmering pieces: a Rohe paillette midi skirt, a Zara brown sequin midi skirt, Chanel gold flats and a Dries Van Noten silk drawstring pouch.', ['Rohe paillette-embellished midi skirt', 'Zara sequin midi skirt in brown', 'Chanel gold flats', 'Dries Van Noten silk drawstring pouch']],
  ['12', 'tailoring', 'Brown tailoring.', 'Brown and olive tailoring to ground everything else in the edit.', 'Four tailored pieces: a Lauren Ralph Lauren brown tweed blazer, a brown swing coat, a Favorite Daughter gray pinstripe maxi coat and cinq à sept olive satin cargo pants.', ['Lauren Ralph Lauren brown tweed wool blend stand collar blazer', 'Brown swing coat (eBay find)', 'Favorite Daughter The Simon Coat in gray pinstripe', 'cinq à sept olive satin cargo jogger pants']],
  ['13', 'jewelry-and-belts', 'The finishing touches.', 'A brooch on a blazer or a statement buckle on a coat changes the whole outfit.', 'Four accessories: a green crystal necklace and earring set, a Ben-Amun black enamel floral brooch, a Judith Leiber filigree buckle belt and an Ames black leather belt with a stone buckle.', ['Green crystal necklace and earring set (eBay find)', 'Vintage Ben-Amun 4" floral brooch in black enamel', 'Judith Leiber black decorative filigree buckle belt', 'Ames black leather belt with black stone buckle']],
  ['14', 'statement-shoes', 'The shoes.', 'Pumps, slingbacks, brocade flats and a snakeskin heel.', 'Four pairs of shoes: black pumps with gold detail, Burberry Nova check slingback pumps, brocade pointed flats and Rejina Pyo snakeskin slingback heels.', ['Black pumps with gold detail (eBay find)', 'Burberry leather Nova check canvas slingback pumps', 'Brocade pointed flats (eBay find)', 'Rejina Pyo snakeskin leather slingback heel']],
]) {
  collages.push({ slug, section: 'edits', group: SH, status: 'published', title, searchTitle: `${title.replace(/\.$/, '')} — Fall/Winter '26 Secondhand Finds`, description, image: `secondhand-${n}-${slug}.webp`, width: 1000, height: 1500, alt, products });
}

// My Monthly Wishlists: one edit per ShopMy wishlist collection, newest first.
// Visuals use the listing photos; every item in each collection appears once.
editCategories.push({ slug: 'monthly-wishlists', title: 'My Monthly Wishlists', description: 'What I was saving each month: the pieces, shapes and colors I kept coming back to. Browse every month and shop each list.', color: '#e3d8cc' });
for (const [slug, title, month, collectionId, count, visuals] of [
  ["december-2026-wishlist", "December ’26 Wishlist", "December 2026", "8811143", 40, [["wishlist-2026-12-01.webp", ["Lecia Shawl Collar Volume Jacket", "Loewe Round Green Marble Acetate Sunglasses", "VR Jewels Natural Blue Sapphire and Diamond Serpent Wrap Ring in 14k Solid Yellow Gold", "Zebra baguette bag (eBay find)"]], ["wishlist-2026-12-02.webp", ["Liffner Belted Tote Black Croc", "Vintage beige fur collar (eBay find)", "De La Vali Sable Trousers in Serpiente Yellow", "Dorsey Romy Eternity Band in Moissanite, Gold Vermeil"]], ["wishlist-2026-12-03.webp", ["Susana Monaco Mock Neck Overlay Gathered Top", "Nana Jacqueline Adriana Faux Fur Coat in Black & Brown", "Rayane Bacha Astra Feather Denim Pants", "EAVES Hansen Wool Cashmere Sweater in Navy"]], ["wishlist-2026-12-04.webp", ["EAVES Hansen Wool Cashmere Pant in Navy", "NADRI Beatrix Asymmetrical Cz Y Necklace", "Chanel 27C pony hair animal print ballet flats", "Apparis Odette Shaved Leopard Faux Fur Bolero"]], ["wishlist-2026-12-05.webp", ["Chan Luu Techno Taffeta Marquise Trench", "Magda Butrym Ruched Skirt in Black", "MARTÏ Collection Ophelia Wool Coat in White", "Ferragamo Vidya contoured heel pumps"]], ["wishlist-2026-12-06.webp", ["The Attico Python print knit skirt", "EAVES Adrian Faux Fur Trim Jacket in Beluga", "Roberto Cavalli Vintage 2003 fur-trim jacket", "Christopher Esber Gesine Asymmetric Ruched Jersey Top"]], ["wishlist-2026-12-07.webp", ["Dries Van Noten Leather slingback sandals", "Lirika Matoshi Drive Fast Coat", "Faux Tibetan lamb curly shawl collar", "POSSE Sofia beaded miniskirt"]], ["wishlist-2026-12-08.webp", ["SETTE Revel Radiant Bracelet", "Asos Design Fur trim boxy jacket in red tapestry", "Zebra print mini bag with red fringe", "Saint Laurent Anne-Marie slingback pumps"]], ["wishlist-2026-12-09.webp", ["Reiss Mari Toscana-collar shearling coat", "Reformation Joann Regen Wool Zip Sweater Jacket", "Reformation Ines Pant", "Bottega Veneta Small Campana Intrecciato suede bag"]], ["wishlist-2026-12-10.webp", ["Maurizio Taiuti Zebra print pony hair tote", "Carelli Dolly", "Cap-toe ballet flats (eBay find)", "Aya Muse Vita Knit Shorts"]]]],
  ["november-2026-wishlist", "November ’26 Wishlist", "November 2026", "8209759", 26, [["wishlist-2026-11-01.webp", ["Shushu/Tong Back Slit Straight Skirt in Olive", "Carelli Debby", "Reformation Stella Satin Coat", "Tuckernuck Accessories Peridot Beaded Josphine Mini Bag"]], ["wishlist-2026-11-02.webp", ["Jasel Jewelry Pear Radiance Tennis Necklace", "de Savary London Dalmatian Faux Pony Hair Peplum Jacket", "EAVES Dmitry Trench Coat in Black", "Jeffrey Campbell Beaucoup Pump in Black"]], ["wishlist-2026-11-03.webp", ["STAUD Porcupine Clutch", "POSSE Chester Fur-Trimmed Satin Coat", "Arakii Exclusive Asymmetric Pin Wool Blazer", "Aurate x Frye Kinetic spur ring"]], ["wishlist-2026-11-04.webp", ["Maison Essentiele Penny Lane Jacket", "Bembien Nille Petite Braided Leather Shoulder Bag", "Aurate Lab Grown White Sapphire Edwardian Lariat Necklace", "Carelli Patty"]], ["wishlist-2026-11-05.webp", ["Veronica Beard Cameron Corduroy Bootcut Pant", "Topshop Evie knot tassel clutch in olive satin", "L'agence Tapestry Mini Dress in Multi Leopard", "Scanlan Theodore Cotton Twill Italian Trench"]], ["wishlist-2026-11-06.webp", ["Scanlan Theodore Knee-high boot", "Stand Studio Myra Faux Fur Jacket", "ROTATE Mini faux fur skirt in black"]], ["wishlist-2026-11-07.webp", ["Miu Miu Vintage ponyhair shoulder bag", "DIFF The Downtown sunglasses in olive crystal", "ROTATE Bonded fur leather jacket in dark brown"]]]],
  ["october-2026-wishlist", "October ’26 Wishlist", "October 2026", "7068109", 28, [["wishlist-2026-10-01.webp", ["Fancì Club Extended Ostrich Long Clutch", "Tory Burch Pierced Pump", "SAME Silk Peplum Bomber Jacket (Sage)", "Reformation Easton Cashmere Sweater"]], ["wishlist-2026-10-02.webp", ["DEZI Marquise", "ZUT Tokyo Jacket in Cheetah", "Venroy Cotton Funnel Neck Zip Up Sweater - White", "SAME Silk Fringe Tee (Black)"]], ["wishlist-2026-10-03.webp", ["The Frankie Shop Leroy Funnel Neck Wool Coat - Brown Melange", "Statement Boutique Green Moissanite Tennis Bracelet - 3 MM", "Joiana The Birthstone Charm", "Kookaï Ariel Scoop Halter Top"]], ["wishlist-2026-10-04.webp", ["Kookaï Ariel Mock Front Pant", "Thatch Isla Pearl Bangle Bracelet", "St. Agni Leather Shoulder Bag", "Reformation Veda Celine Jacket"]], ["wishlist-2026-10-05.webp", ["Double pear clover bypass ring in 14K gold", "Schutz Loren Calf Hair Pump", "Essentiel Antwerp Floral-embellished tulle midi skirt", "SEAM The Envelope Clutch - Red"]], ["wishlist-2026-10-06.webp", ["Destree Mini Gunther bag in antique gold glitter", "Rachel Gilbert Isla Silk Top", "Naked Wardrobe Faux Leather Dual Collar Trench Coat in Dark Olive", "Canary yellow pear moissanite ring"]], ["wishlist-2026-10-07.webp", ["DISSH Daphne Black Knit Cape Top", "St. Agni Silk-Blend Ruffle Pants", "Jovitale Burgundy leather fringed framed clutch", "COS Corduroy Straight-leg Jeans"]]]],
  ["september-2026-wishlist", "September ’26 Wishlist", "September 2026", "6844851", 32, [["wishlist-2026-09-01.webp", ["Grover Rad Theodora Linen Coat", "STAUD Winslow Fringed Leather Bag", "Maticevski Endure Pleated Satin Top", "Venroy Flocked Cotton Jacket - Dark Chocolate"]], ["wishlist-2026-09-02.webp", ["Reformation Jonie Cashmere Oversized Scoop Neck", "A.w.a.k.e. Mode Cropped Faux-Fur Jacket", "Saint Laurent Pilot frame glasses", "Issey Miyake Long skirt in green"]], ["wishlist-2026-09-03.webp", ["Flore Flore Iman Cotton Tank Top", "Manolo Blahnik Vintage ponyhair cow print heels", "Reformation Blake Jacket", "Savette Macrame Leather Pouch"]], ["wishlist-2026-09-04.webp", ["Manolo Blahnik Colorblock T-strap pumps", "Eddie Borgo Marquise Inlaid Honeycomb Pendant", "Entire Studios Wrap caped turtleneck sweater", "Rat & Boa Eros Ring"]], ["wishlist-2026-09-05.webp", ["Georgian style ring, blackened gold setting", "Simkhai Rowen Fringe Jacket", "Dl1961 Scarf Neck Knit Tie Top", "Eddie Borgo Callie Bangle"]], ["wishlist-2026-09-06.webp", ["Sculpted polymer clay ring in champagne", "Tory Burch Beaded Pump", "Diotima Midi skirt", "The Frankie Shop Evolene Boxy Jacket - Leopard Brown"]], ["wishlist-2026-09-07.webp", ["Casona La Rumbera blouse", "Julietta Astra Rhodium-Plated Brass Onyx and Carnelian Necklace", "Inedito Clutch Kim", "& Other Stories Wool-Cotton V-Neck Jumper"]], ["wishlist-2026-09-08.webp", ["J.Crew Berkeley large tote in suede", "SLOAN Exclusive Cascade Chiffon Midi Skirt", "Bottega Veneta Leather colorblock sandals", "& Other Stories Nylon Funnel-Collar Jacket"]]]],
  ["august-2026-wishlist", "August ’26 Wishlist", "August 2026", "6619578", 26, [["wishlist-2026-08-01.webp", ["The Horse Fin Drawstring Bag: Mushroom", "Helsa Louisse Structured Blazer", "Simkhai Brighton Metallic Plisse Midi Skirt", "Manolo Blahnik Satin pumps"]], ["wishlist-2026-08-02.webp", ["Jluxlabel Yellow Laguna Breeze Pant Set", "Prada Vintage Sidonie bag", "Julietta Delfina Rhodium-Plated Brass Malachite Necklace", "Kookaï Davie Top"]], ["wishlist-2026-08-03.webp", ["Helmut Lang Mesh Layered Long Sleeve Top in Aqua Gray", "VEHLA Billie - Caramel/Toffee", "BaubleBar Lacey gold pinky ring", "Range Revolution Oversize Fringe Clutch"]], ["wishlist-2026-08-04.webp", ["Jimmy Fairly The Soa", "Saint Art Collins Fringe Knit Blouse", "Old European cut moissanite earrings", "Salomon XT-Whisper Sneakers"]], ["wishlist-2026-08-05.webp", ["Sylvia Toledano Bague Candies", "Malbon Mikayla Knit Polo", "Saint Laurent Square-Framed Acetate Sunglasses", "Petit Moments Loop Belt in Black & Gold"]], ["wishlist-2026-08-06.webp", ["Ann Taylor Zebra Print Tote", "The Park Thea Top", "Alexis Bittar Asterales 14K Gold-Plated Bracelet"]], ["wishlist-2026-08-07.webp", ["Zara Zw Collection High-neck Jacket", "Totore Studio Beaded aventurine necklace", "Manolo Blahnik Suede Animal Print Pumps"]]]],
  ["july-2026-wishlist", "July ’26 Wishlist", "July 2026", "6517957", 10, [["wishlist-2026-07-01.webp", ["Elisa Johnson Val Sunglasses in Gloss Black", "Malimarea Belissima Top Long Sleeve", "Bec + Bridge Dante Spiral Halter Top - Buttercream", "Le Febour No 05 Everything Bag in butter leather"]], ["wishlist-2026-07-02.webp", ["SAME Silk Pant (Chartreuse)", "Melissa Flip Flop Slim", "Christopher Esber Orion top"]], ["wishlist-2026-07-03.webp", ["St. Agni Fine Lace Skirt in Bark", "Reformation Bentley Cotton Polo Sweater", "Thistles The Atlas sunglasses"]]]],
  ["june-2026-wishlist", "June ’26 Wishlist", "June 2026", "5709716", 10, [["wishlist-2026-06-01.webp", ["Bianca Resortwear Nara wrap trousers in coffee", "Reformation Iris Pump", "EAVES Vivian Silk Top in Capers", "Kookaï Ariel Low Rise Midi Skirt"]], ["wishlist-2026-06-02.webp", ["SAME Fringe Sarong (Black/Cream)", "Marlies Grace Exclusive Celeste Taffeta Halter Top", "Simonmiller Tassel Boxy Clutch In Moss Green"]], ["wishlist-2026-06-03.webp", ["Christopher Esber Fusion Ruched Ripple Jersey Maxi Dress", "Sau Lee Nicola Crepe Top", "Tony Bianco Swift Wedge Sandal in Milk"]]]],
  ["may-2026-wishlist", "May ’26 Wishlist", "May 2026", "5515996", 12, [["wishlist-2026-05-01.webp", ["Chan Luu Mesh Net Sequin Tote Steel", "Aje Agave Knit Raffia Midi Skirt", "Ancegria Neve top in olive", "Seroya Misha Short in Charcoal & Black"]], ["wishlist-2026-05-02.webp", ["Double A Millie Suede Skirt Brown", "Malimarea Paloma Lace Top", "NA-KD Organza Skirt", "Tony Bianco Cherry Pump in Dove"]], ["wishlist-2026-05-03.webp", ["Mais X Frida Lace Skirt Taupe", "Reformation Dela Two Piece", "Aniye Records Heren Ruffle Top in Burgundy", "Zara Asymmetric fringed skirt"]]]],
  ["april-2026-wishlist", "April ’26 Wishlist", "April 2026", "4812394", 10, [["wishlist-2026-04-01.webp", ["Tory Burch Embellished Lace Skirt", "Because of Alice Cowl Neck Asymmetric Top - Black", "EAVES x Jasmine Tookes Luna parka", "Margaux The Deia 50 - Black Nappa"]], ["wishlist-2026-04-02.webp", ["SRG Galia Silk Top in Lace", "Chan Luu Shell-Embellished Tie Belt", "Because of Alice Satin jacquard fringed sarong skirt"]], ["wishlist-2026-04-03.webp", ["St. Agni Suede Column Skirt in Coffee", "Odissì Milly Scallop Flat in White", "Springmoonatelier Gold tassel crochet bag"]]]],
  ["march-2026-wishlist", "March ’26 Wishlist", "March 2026", "4352596", 10, [["wishlist-2026-03-01.webp", ["Cocosin Dune Glow Dress", "Siedrés Vivienne Pant in Black & Beige", "Artless Forever Blair Lace Pants", "ASTR the Label Cooper Funnel Neck Bomber Jacket"]], ["wishlist-2026-03-02.webp", ["Dries Van Noten Silk ruffled top", "Thatch Starlet Oval Choker Necklace", "Sea New York Ethel Camisole"]], ["wishlist-2026-03-03.webp", ["Charlie Suede Black Suede Fringe Pants", "La Veste Pippi Sequin Shorts Red", "Black leather fringed oversized belt"]]]],
  ["february-2026-wishlist", "February ’26 Wishlist", "February 2026", "3990687", 10, [["wishlist-2026-02-01.webp", ["Isabel Marant Lolya Studded Ruffle Boot in Black & Silver", "Gimaguas Boa Dress", "Paloma Wool Mopit", "Chan Luu Grey pearl and labradorite hoops"]], ["wishlist-2026-02-02.webp", ["Karen Millen Faux fur zebra belted midi coat", "Proenza Schouler Tate tote bag", "Easton Marley The Mayer in Jet"]], ["wishlist-2026-02-03.webp", ["Camila Coelho Collection Nika Rib Pant in Chocolate Brown", "Slantt Long Julian earrings", "Camila Coelho Collection Nika Sweater in Chocolate Brown"]]]],
  ["january-2026-wishlist", "January ’26 Wishlist", "January 2026", "3669918", 12, [["wishlist-2026-01-01.webp", ["Venroy Relaxed Wool Wide Leg Trouser - Black", "Hernán Herdez Element hoop", "SAME Stone Drop Necklace (Gold/Black)", "EAVES x Coco Ettore Maxi dress in butter yellow"]], ["wishlist-2026-01-02.webp", ["EAVES Yaron Manteco Wool Coat in Light Grey", "COS Animal print scarf", "Jimmy Fairly The Luz", "Courtney Zheng Ida Wool Silk Duchesse Shorts in Black"]], ["wishlist-2026-01-03.webp", ["SAME Silk Floral Gown (Brown/Red)", "Arakii Leather Biker Jacket", "Reformation Clara Cashmere Crew Cardigan", "B-Low The Belt Myra Nubuck Belt"]]]],
  ["december-2025-wishlist", "December ’25 Wishlist", "December 2025", "3395016", 8, [["wishlist-2025-12-01.webp", ["Steve Madden Aziel faux fur coat in brown", "Manière De Voir Ama plush ribbed jacket", "Maygel Coronel Burano Bodysuit in Brown", "H&M Wool-blend Mini Shorts"]], ["wishlist-2025-12-02.webp", ["Jenny Bird Lydia Bolo Tie in Silver", "J.Crew Leather tech-touch gloves", "Avec Les Filles Faux Suede Utility Trench", "Susan Alexandra Whole Heart Necklace"]]]],
  ["november-2025-wishlist", "November ’25 Wishlist", "November 2025", "2939149", 10, [["wishlist-2025-11-01.webp", ["Apparis Elis Espresso Short Coat", "Bronze Snake Rachel Pant Brown", "L'Academie Brynlee sweater in black", "Naked Wardrobe Suiting Double-Breasted Blazer"]], ["wishlist-2025-11-02.webp", ["DISSH Nico Bitter Choc Merino Knit Top", "S.Albert Designs Green eye earrings", "Gimaguas Claude Studs Dress"]], ["wishlist-2025-11-03.webp", ["STAUD Tessa Sweater", "Cult Gaia 10mm Cici slingback pumps", "Pien Studios Pien Balaclava Ash Melange"]]]],
  ["october-2025-wishlist", "October ’25 Wishlist", "October 2025", "2697385", 8, [["wishlist-2025-10-01.webp", ["Sau Lee Nevada Trench Coat in Espresso", "Le Febour Everything Bag 03", "American Vintage Vitow Sweater", "DISSH Ryan Black Cropped Blazer"]], ["wishlist-2025-10-02.webp", ["Deiji Studios Pod Knit - Cloud Grey", "Sally clip", "Pixie Market Leather scarf bomber jacket", "Helmut Lang Wide Double Pleat Trouser in Indigo"]]]],
  ["september-2025-wishlist", "September ’25 Wishlist", "September 2025", "2697160", 9, [["wishlist-2025-09-01.webp", ["EAVES Osk Midi Skirt in Champagne", "DISSH Esme White Asym Boat Neck Tee", "Cult Gaia Calla Vine Choker - White"]], ["wishlist-2025-09-02.webp", ["By Nicola Mila Maxi Dress in Ivory Polka", "Dolce Vita Serina Sneakers Yellow Suede", "Aeri Go Lula Ring"]], ["wishlist-2025-09-03.webp", ["Reformation Molly Linen Shirt", "Paige Terezia Top", "Paloma Wool Fernanda II"]]]],
  ["august-2025-wishlist", "August ’25 Wishlist", "August 2025", "2160185", 8, [["wishlist-2025-08-01.webp", ["STAUD Gus Relaxed Jean", "Dé Rococo Signature Leather Jacket", "Anine Bing Medium Kate Tote", "Andrea Gomez Amelia Clear Mesh Gold"]], ["wishlist-2025-08-02.webp", ["éliou Rafa Pant", "Salomon XT-Quest mesh sneakers", "Garda one-shoulder minidress", "Frēda Salvador Jada Square Toe Ballet Flat"]]]],
  ["july-2025-wishlist", "July ’25 Wishlist", "July 2025", "1993143", 6, [["wishlist-2025-07-01.webp", ["Cin Cin Scorpio classic swimsuit", "Yellow the Label Estelle Dress — Plum", "Mirchi by Kim Mirchi tank"]], ["wishlist-2025-07-02.webp", ["Atelier Aliz Myra blouse", "Glassons Print off-shoulder ruched top", "Mélani Saira"]]]],
  ["june-2025-wishlist", "June ’25 Wishlist", "June 2025", "1779612", 6, [["wishlist-2025-06-01.webp", ["Ronny Kobo Brigita dress", "By Anthropologie Ankle-Wrap Kitten Heels", "Manning Cartell Grand Illusion top"]], ["wishlist-2025-06-02.webp", ["Aaizel Deconstructed wrap shirt", "Archivepke Freckle Shoulder Bag [Light Beige]", "GIGI Eden skirt"]]]],
  ["may-2025-wishlist", "May ’25 Wishlist", "May 2025", "1761590", 4, [["wishlist-2025-05-01.webp", ["Rider shoulder bag in brown", "Eliya Seda blazer", "Glassons Print off-shoulder ruched top", "Caspar The Clara bow wool blouse"]]]],
]) {
  editTopics.push({
    slug, category: 'monthly-wishlists', title, layout: 'editorial', showCoverOnPage: false,
    searchTitle: `${title}: What I'm Saving for ${month}`,
    description: `My ${month} wishlist: ${count} pieces I was saving that month, from clothes to bags, shoes and jewelry. Browse the visuals and shop the full list.`,
    metaDescription: `Rebecca Gerber's ${month} wishlist: ${count} fashion and accessory pieces. View the edit and shop the linked ShopMy collection.`,
    color: '#e3d8cc', cover: `/collection-assets/${visuals[0][0]}`,
    coverAlt: `${title} visual: ${visuals[0][1].join(', ')}.`, coverWidth: 1000, coverHeight: 1500,
    shopUrl: `https://shopmy.us/collections/${collectionId}`, shopLabel: `Shop the ${title}`, galleryTitle: 'The wishlist',
    note: 'Wishlist pieces come and go. Shop the linked collection for current availability, sizes and prices.',
  });
  visuals.forEach(([image, products], i) => {
    const page = String(i + 1).padStart(2, '0');
    collages.push({ slug: `part-${page}`, section: 'edits', group: slug, status: 'published', title: `${title} · ${page}`, searchTitle: `${title} — Part ${i + 1} of ${visuals.length}`, description: products.join(', ') + '.', image, width: 1000, height: 1500, alt: `${title}, part ${i + 1}: ${products.join(', ')}.`, products });
  });
}

// December 7 review-only content.
export const draftEditCategories = [{"slug": "jewelry", "title": "Jewelry", "description": "Sculptural jewelry and expressive finishing details.", "color": "#e7e2d6"}, {"slug": "loungewear", "title": "Loungewear", "description": "Soft fabrics and considered matching sets.", "color": "#e8dfe3"}];
export const draftEditTopics = [{"slug": "sculptural-jewelry", "category": "jewelry", "title": "Sculptural jewelry, soft color", "description": "Choose one substantial shape to anchor a simple neckline. Compare a silver choker with a softer stone necklace, or use a sculptural cuff against a plain sleeve. These are separate accent options.", "color": "#e7e2d6", "shopUrl": "https://shopmy.us/shop/collections/7238724", "shopLabel": "Shop the edit"}, {"slug": "small-bags-texture", "category": "statement-bags-clutches", "title": "Small bags, tactile details", "description": "Try espresso satin with cream tailoring, a pear wristlet against chocolate, or a wooden clutch with a simple black dress. The soft taupe origami shape gives a more relaxed daytime direction.", "color": "#e7e2d6", "shopUrl": "https://shopmy.us/shop/collections/8326267", "shopLabel": "Shop the edit"}, {"slug": "soft-pajama-pairs", "category": "loungewear", "title": "Soft pajama pairs", "description": "Two matching tank-and-short directions for evenings at home. Keep heather grey together for a quiet set, or pair the pink ribbed tank with its matching shortie. Compare texture and silhouette before choosing.", "color": "#e7e2d6", "shopUrl": "https://shopmy.us/shop/collections/3812410", "shopLabel": "Shop the edit"}];
collages.push(...[
  {
    "slug": "december-cultured-eclectic",
    "section": "aesthetics",
    "group": "cultured-eclectic",
    "title": "Soft neutrals, green accent",
    "searchTitle": "Taupe Knit & Grey Corduroy Outfit with a Green Bandana Scarf",
    "description": "Let the roomy grey trousers balance a bare-shouldered taupe knit. A soft origami bag repeats the relaxed shape, while the green bandana adds a deliberate color accent.",
    "alt": "Taupe off-shoulder knit, grey corduroy trousers, taupe origami bag and green merino bandana in a four-product grid.",
    "image": "CWC-2026-12-07-cultured-eclectic.png",
    "width": 1000,
    "height": 1500,
    "products": [
      "Taupe Merino Wool Off-Shoulder Sweater",
      "Gray Corduroy Baggy Trousers",
      "Taupe Origami Bag",
      "Green Merino Wool Bandana Scarf"
    ],
    "status": "draft"
  },
  {
    "slug": "december-sculpted-contrast",
    "section": "aesthetics",
    "group": "sculpted-contrast",
    "title": "Gathered tops, wide-leg linen",
    "searchTitle": "Gathered Tops & Wide-Leg Linen Pants | Sculpted Contrast Outfit Ideas",
    "description": "Try the mahogany gathered top with natural-beige linen trousers, or the white tie-back shirt with white oversized pants. The gathered waist and wide leg create two different ways to play with proportion.",
    "alt": "Mahogany gathered top, natural-beige linen trousers, white tie-back shirt and white oversized linen pants in a four-product grid.",
    "image": "CWC-2026-12-07-sculpted-contrast.png",
    "width": 1000,
    "height": 1500,
    "products": [
      "Linh Gathered Top in Mahogany",
      "Raya Linen Pant in Natural Beige",
      "Noelia Tie Back Shirt in White",
      "Oriana Linen Pants in White"
    ],
    "status": "draft"
  },
  {
    "slug": "december-controlled-sensuality",
    "section": "aesthetics",
    "group": "controlled-sensuality",
    "title": "Satin & sheer summer layers",
    "searchTitle": "Satin Blouse & Sheer Tops with Tailored Shorts | Evening Outfit Ideas",
    "description": "Use beige tailored shorts as a quiet base for three neckline directions. Choose the pearl asymmetric blouse for sheen, black Jasmine for sheer contrast, or lemon Ember for a softer accent.",
    "alt": "Pearl satin asymmetric blouse, beige tailored shorts, black sheer Jasmine top and lemon Ember top in a four-product grid.",
    "image": "CWC-2026-12-07-controlled-sensuality.png",
    "width": 1000,
    "height": 1500,
    "products": [
      "Amia Satin Blouse in Pearl",
      "Andreia Short in Beige",
      "Jasmine Top in Black",
      "Ember Top in Lemon"
    ],
    "status": "draft"
  },
  {
    "slug": "december-sculptural-jewelry",
    "section": "edits",
    "group": "sculptural-jewelry",
    "title": "Sculptural jewelry, soft color",
    "searchTitle": "Sculptural Jewelry Ideas | Silver Choker, Resin Cuffs & Peridot Necklace",
    "description": "Choose one substantial shape to anchor a simple neckline. Compare a silver choker with a softer stone necklace, or use a sculptural cuff against a plain sleeve. These are separate accent options.",
    "alt": "Silver Koru choker, orange Callie bangle, alabaster Halo cuff and pale Pebble Peridot necklace in a four-product grid.",
    "image": "CWC-2026-12-07-sculptural-jewelry.png",
    "width": 1000,
    "height": 1500,
    "products": [
      "Déhanche Koru Choker in Silver",
      "Eddie Borgo Callie Bangle",
      "Lizzie Fortunato Halo Cuff",
      "Chan Luu Pebble Peridot Necklace"
    ],
    "status": "draft"
  },
  {
    "slug": "december-small-bags-texture",
    "section": "edits",
    "group": "small-bags-texture",
    "title": "Small bags, tactile details",
    "searchTitle": "Small Statement Bags | Satin, Wood & Folded Fabric Details",
    "description": "Try espresso satin with cream tailoring, a pear wristlet against chocolate, or a wooden clutch with a simple black dress. The soft taupe origami shape gives a more relaxed daytime direction.",
    "alt": "Espresso satin mini bag, pear satin wristlet, dark wood clutch with red tassel and taupe folded-fabric bag in a four-product grid.",
    "image": "CWC-2026-12-07-small-bags-texture.png",
    "width": 1000,
    "height": 1500,
    "products": [
      "Reformation Skye Mini Bag",
      "Reformation Solene Wristlet",
      "Marlies Clutch",
      "Casey Casey Taupe Origami Bag"
    ],
    "status": "draft"
  },
  {
    "slug": "december-soft-pajama-pairs",
    "section": "edits",
    "group": "soft-pajama-pairs",
    "title": "Soft pajama pairs",
    "searchTitle": "Soft Pajama Sets | Heather Grey & Pink Ribbed Tank-and-Short Pairings",
    "description": "Two matching tank-and-short directions for evenings at home. Keep heather grey together for a quiet set, or pair the pink ribbed tank with its matching shortie. Compare texture and silhouette before choosing.",
    "alt": "Heather-grey Whipped cami and mini short beside a light-pink Catalina rib tank and matching shortie in a four-product grid.",
    "image": "CWC-2026-12-07-soft-pajama-pairs.png",
    "width": 1000,
    "height": 1500,
    "products": [
      "Negative Whipped Cami in Heather Grey",
      "Negative Whipped Mini Short in Heather Grey",
      "Roller Rabbit Catalina Rib Astor Tank",
      "Roller Rabbit Catalina Rib Sullivan Shortie"
    ],
    "status": "draft"
  }
]);
