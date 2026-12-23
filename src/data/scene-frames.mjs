/**
 * How each scent's scene picture is framed: the ONE copy, keyed by slug. BaseLayout hands each entry to the browser
 * scripts as `frame` on window.ENZ_SCENTS. Readers: scenes.js (the scent page), grid.js (the Collection tap reveal, which
 * must land on exactly the same picture) and hero.js (Home's name is sized like Omeya Dew's).
 *
 * The numbers belong to the pictures and were tuned by eye with TJ: change them only with the picture, and look at it.
 *
 * nameBox      [width, height] of the name's outline in src/scripts/scenes/name-outlines.js (the one line version where there is one).
 * nameBoxTall  the same for phones, only where phones use another outline.
 * wide, tall   computer and portrait phone pictures:
 *   w, h       size the framing numbers were measured on (only the ratio matters).
 *   fg         front layer picture. Left out = nothing in front of the name.
 *   fgd        front layer depth. Left out = 1; 0.15 moves it exactly with the sky.
 *   headW      wide: where the head top sits, as a share of the picture height.
 *   head       tall: the same, for phones.
 *   zoomW, headGap   wide: enlarge the picture; px between the head and the foot of the letters.
 *   zoom, midX       tall: scale; the share of the width to centre on.
 *   keepR      the share of the width that must stay in frame on the right.
 */
export const SCENE_FRAMES = {
  "tamu-orchard":{
    nameBox:[7313,712],
    // scene (TJ, 3 Dec): a couple in cream walk down a misty orchard garden path, she with a basket of apples, he with a small dog.
    // Desktop: the whole picture is the sky (people included) and a cut out of the couple is the front layer, so the name passes behind
    // both heads. Because the sky still holds the people, the front layer moves exactly with the sky (fgd the same as the sky's depth),
    // or a doubled outline would show. Phone: the tall picture, the garden extended upward by Gemini (free) above the same couple.
    // headW (TJ, 3 Dec, lighter after seeing it at 1280 x 800): his hat crown and her curls only touch the foot of the letters, as on Ruby Oba,
    // so every letter reads, the last D included. No zoom needed for that (zoomW 1.12 was tried first and covered half the letters). keepR: the man and dog end at 0.859.
    // Sources and work files: Downloads tamu-orchard-scene (scene-final-mist.png, scene-tall-extend.png). head: the man's hat top in the tall picture.
    wide:{w:3840,h:2143,headW:0.329,keepR:0.875,fg:"img/tamu-orchard-fg.webp",fgd:0.15},
    tall:{w:1440,h:2560,head:0.400},
  },
  "velvet-zawadi":{
    nameBox:[7347,717],
    // scene (TJ, 5 Dec): cream velvet wall with the ENZIWA pattern pressed in, she in strawberry red velvet, he in chocolate velvet feeding her
    // a chocolate dipped strawberry; desktop: couple on the left, bottle in the middle, chocolate fountain and a bowl of strawberries on a plinth
    // on the right. Phone: the couple only, the real zigzag motif centred above. Nothing cut out, so the front layer is the empty placeholder.
    // headW: her hat top in the wide picture. head: her hat top in the tall picture. Sources: lab/scene-options velvet-zawadi-scene-wide-master.jpg and -tall.jpg
    wide:{w:3455,h:1846,headW:0.232},
    tall:{w:1880,h:3368,head:0.451,zoom:1.0,midX:0.53},
  },
  "ruby-oba":{
    nameBox:[4374,712],
    // scene (TJ, 26 Nov): red carpet staircase, she on the left, he on the right, three photographers along the bottom edge.
    // Desktop only: the whole picture is the sky and a cut out of the two standing people is the front layer, so the name sits behind their heads.
    // The picture is the original widened by mirrored curtain on both sides and a darkened extension on top, so the people sit smaller with more room above. The picture is the empty staircase plate with the two people cut out and set back in, moved sideways so their heads cross solid strokes of the name, with a soft light haze on the drape behind it. Sources: Downloads ruby-oba-red-carpet-scene.jpg (Gemini, free). The phone picture (27 Nov) is built from the empty tall staircase plate (Gemini, free) with the same two cut out people scaled to 0.80 (her) and 0.76 (him), her in front on the floor, him behind her right shoulder with his raised foot on the first step, contact shadows painted in, the top extended with darkened drape and a warm blurred light haze behind the name. Work files: Downloads ruby-oba-red-carpet.
    wide:{w:4140,h:2343,headW:0.36,fg:"img/ruby-oba-fg.webp",fgd:0.15},
    tall:{w:1800,h:3400,head:0.412},
  },
  "oud-panga":{
    nameBox:[5163,717],
    // test scene (21 Nov): Congo rainforest couple. Whole photo as one layer for now; the people are not cut out yet, so the
    // front layer is an empty placeholder (their heads sit well below the name). Sources: scene/oud-panga-scene*.jpg
    // keepR (TJ, 21 Nov): the man's right edge sits at 94 percent of the wide picture; the picture slides left so he is never cut off
    wide:{w:2048,h:1143,keepR:0.955},
    tall:{w:1080,h:2160,head:0.44},   // head: the man's head top, 44 percent down
  },
  "omeya-dew":{
    nameBox:[5525,717],
    // three layer scene: sky with the people and tree taken out, then the glass name, then people, lion, tree and land in front
    wide:{w:2752,h:1536,fg:"img/omeya-dew-fg.webp"},
    tall:{w:1536,h:2752,fg:"img/omeya-dew-fg-tall.webp"},
  },
  "timbila-truffle-royale":{
    nameBox:[11710,712], nameBoxTall:[7595,1654],
    // scene (TJ, 4 Dec): a black and gold carved room, he lights a cigar in a leather chair, she pours from a bottle into a glass tower.
    // Nothing cut out yet, so the front layer is the empty placeholder on both shapes and the name sits over the wall above their heads.
    // headW: her hair top (she is the taller); with the one line name it lands at 30 percent of the screen height, well under the letters.
    // head (phones): her hair top, 14px under the bottle's base as on the other pages. midX: the middle of the two people in the tall picture.
    // Sources: lab/scene-options timbila-royale-black-gold-room-wide.jpg and -tall.jpg
    // zoomW and headGap (TJ, 4 Dec: her head "much closer" to the name): the picture enlarged so her hair top can sit headGap px under the foot of the letters on every computer screen
    wide:{w:3584,h:2016,headW:0.30,zoomW:1.15,headGap:16},
    tall:{w:2178,h:4852,head:0.452,zoom:0.94,midX:0.4875},
    // phone (4 Dec): the tall picture has plain darkness added above (450px) and a dark floor below (530px), so it is fitted by the
    // screen width; zoom 0.94 trims the spare edge so his shoe (0.009) and her fingertips (0.966) both stay on screen; midX centres that span
  },
  "sabo-silk":{
    nameBox:[4499,725],
    // scene (TJ, 22 Nov): infinity pool edge above an African city at dusk, no building. Desktop: she on the left, he on the
    // right, her sheer silk streaming across the centre to him. Phone: both on the right, the silk lifting up and to the left.
    // Sources: Downloads sabo-silk-scene-desktop.jpg and sabo-silk-scene-phone.jpg (Gemini, free). The tall picture has 225px of
    // sky added on top; head: the man's head top (TJ, 22 Nov: his head under the bottle, not his hand; zoom back to 1.0 later the same day so their feet and the pool show on most phones). headW: the man's head top in the wide picture.
    wide:{w:3615,h:2067,headW:0.9,fg:"img/sabo-silk-fg.webp",fgd:0.15},
    tall:{w:2144,h:3072,head:0.421,zoom:1.0,midX:0.541},
  },
};
