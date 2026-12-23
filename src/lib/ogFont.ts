// Loads Geist, the site's typeface, for generated images (share image, icons).
// Generated images can't use the site's CSS fonts, so the font file is
// fetched from Google Fonts, which is also where next/font gets it.
// If the fetch fails the image still renders, in the default font.

type Weight = 400 | 500 | 600 | 700;

async function loadWeight(weight: Weight): Promise<ArrayBuffer | null> {
  try {
    const css = await (await fetch(`https://fonts.googleapis.com/css2?family=Geist:wght@${weight}`)).text();
    const url = css.match(/src: url\((.+?)\) format\('(?:opentype|truetype)'\)/)?.[1];
    if (!url) return null;
    const res = await fetch(url);
    return res.ok ? await res.arrayBuffer() : null;
  } catch {
    return null;
  }
}

export async function geistFonts(weights: Weight[]) {
  const loaded = await Promise.all(weights.map(loadWeight));
  return weights.flatMap((weight, i) => {
    const data = loaded[i];
    return data ? [{ name: 'Geist', data, weight, style: 'normal' as const }] : [];
  });
}
