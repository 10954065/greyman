import type { ImageAsset } from "@/types/catalog";

/**
 * Brand image registry.
 *
 * Every frame below is GREYMAN's own photography, taken from the public
 * @greymanluxury Instagram profile and cropped for web use. Dimensions match
 * the optimised files in /public/images/greyman. Swap a file here and the
 * whole site follows.
 */

function brand(file: string, width: number, height: number, alt: string, colorId?: string): ImageAsset {
  return {
    src: `/images/greyman/${file}.jpg`,
    width,
    height,
    alt,
    source: "greyman-instagram",
    ...(colorId ? { colorId } : {}),
  };
}

export const images = {
  atriumCampaign: brand(
    "atrium-campaign",
    2400,
    3200,
    "Looking up through a curved concrete atrium towards an open sky, the GREYMAN wordmark at its centre",
  ),
  auraCognacFront: brand(
    "aura-cognac-front",
    1284,
    1284,
    "Aura cross-strap leather slides in cognac, photographed from above",
    "cognac",
  ),
  auraCognacAngle: brand(
    "aura-cognac-angle",
    1284,
    1284,
    "Aura cross-strap leather slides in cognac, angled view showing the strap layering",
    "cognac",
  ),
  auraStoneFront: brand(
    "aura-stone-front",
    1284,
    1284,
    "Aura cross-strap leather slides in stone grey, photographed from above",
    "stone",
  ),
  scriptTeeWhitePortrait: brand(
    "script-tee-white-portrait",
    924,
    924,
    "A man wearing the white GREYMAN script tee, black-and-white portrait",
    "white",
  ),
  scriptTeeWhiteDetail: brand(
    "script-tee-white-detail",
    1284,
    1712,
    "Close detail of the hand-drawn GREYMAN script embroidered on a white tee",
    "white",
  ),
  scriptTeeBlackGallery: brand(
    "script-tee-black-gallery",
    1060,
    1413,
    "A man in the black GREYMAN script tee standing in a white gallery beside two framed paintings",
    "black",
  ),
  scriptTeeBlackSmile: brand(
    "script-tee-black-smile",
    1600,
    2000,
    "A woman smiling and pointing at the GREYMAN script on her black tee, on a sunny street",
    "black",
  ),
  cremeOwnersClubBack: brand(
    "creme-owners-club-back",
    1600,
    2130,
    "Back of a cream tee printed Crème De La Crème, Owners' Club, Limited Edition, under a crystal chandelier",
    "cream",
  ),
  trouserIvoryPortrait: brand(
    "trouser-ivory-portrait",
    1436,
    1612,
    "A man with arms folded wearing a white vest and ivory side-adjuster trousers against an olive backdrop",
    "ivory",
  ),
  trouserIvoryWaistband: brand(
    "trouser-ivory-waistband",
    1500,
    630,
    "Detail of an ivory textured trouser waistband with double buttons and side adjuster",
    "ivory",
  ),
  madeByAHuman: brand(
    "made-by-a-human",
    1296,
    1664,
    "Textured paper printed with the words: Made slowly. Made imperfectly. Made by a human. The new luxury.",
  ),
  scrapbookPencil: brand(
    "scrapbook-pencil",
    1440,
    1440,
    "Pencil sketch of the cross-strap slide from Greyman's scrapbook",
  ),
  scrapbookVerde: brand(
    "scrapbook-verde",
    1440,
    1440,
    "Coloured sketch of the cross-strap slide in deep green, from Greyman's scrapbook",
  ),
  scrapbookStudies: brand(
    "scrapbook-studies",
    1440,
    1440,
    "Three sketch studies of the cross-strap slide, from outline to pencil to colour",
  ),
  whiteTeeMonochrome: brand(
    "white-tee-monochrome",
    1284,
    1712,
    "High-contrast black-and-white photograph of a seated man in a white tee and dark trousers",
  ),
  windowPlaces: brand(
    "window-places",
    1600,
    2000,
    "An aircraft window framing a runway, the GREYMAN wordmark set across it",
  ),
  sportAesthetics: brand(
    "sport-aesthetics",
    870,
    1161,
    "Black-and-white frame of tennis rackets and sports kit with the GREYMAN wordmark",
  ),
  suedeCare: brand("suede-care", 1284, 1284, "A hand gently brushing tan suede: how to care for a suede piece"),
  leatherCare: brand(
    "leather-care",
    1284,
    1284,
    "Care guidance for leather: avoid water and oils, spot clean gently, air dry naturally, store in the dust bag",
  ),
} as const satisfies Record<string, ImageAsset>;
