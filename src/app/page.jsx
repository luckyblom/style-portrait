'use client';
import { useState, useEffect } from 'react';
import { Copy, Check, X } from 'lucide-react';

const STYLES = [
  {
    id: 'mert-marcus',
    name: 'Mert & Marcus',
    era: '2000s–today',
    tagline: 'Hard flash · Centered · Hyper-saturated',
    family: 'modern',
    swatch: 'linear-gradient(135deg, #ff4d6d 0%, #c41e3a 50%, #1a1a1a 100%)',
    image: '/mert-marcus.jpg',
    opening: 'Mert Alas & Marcus Piggott\'s signature camera, lens, lighting and post-production',
    reshoot_mode: 'this is a full reshoot of the same scene with new camera, new lens, new lights and new post — REFRAME and RECOMPOSE the subject within the same environment, do not preserve the reference\'s framing or crop',
    lens_framing: 'shot on 80mm to 110mm medium format lens, slight telephoto compression flattering facial features, tight portrait or three-quarter framing crop, frontal or slight three-quarter angle to the subject, controlled symmetrical composition with the subject CENTERED and CONFRONTING the camera, eye-level or very slightly low camera position. Crop in noticeably closer than the reference — tight on face and shoulders or face and upper body. The environment is the same but seen through this new tighter telephoto perspective',
    dof: 'f/4 to f/5.6 controlled — subject critically sharp from front to back, background only mildly separated, prioritizing subject detail and clothing texture over heavy bokeh',
    lighting: 'REPLACE the existing lighting with HARD direct flash key from camera position or slightly above-axis, glossy frontal illumination wrapping smoothly across the face, sharp distinct flash shadow falling cleanly behind the subject onto background, ambient pushed underexposed so the flash entirely defines the subject. The original ambient light no longer functions as a light source. Skin renders smooth, polished, retouched-luxury — refined high-end campaign skin, NOT wet or oily. Ref: Mert & Marcus Vogue Paris and Vogue Italia editorials, W Magazine covers, Pirelli Calendar 2008-2014',
    grade: 'STRIKING glossy high-saturation editorial grade — rich vivid colors pushed past natural, polished refined skin rendering with smooth highlights and clean deep shadows, blacks crushed to true black, color palette intense and graphic, lacquered luxury sheen on the overall image (not on the skin itself). Ref: Mert Alas & Marcus Piggott Vogue Italia archive, Pirelli Calendar editorials, Lara Stone campaigns',
    film_texture: 'no grain, hyper-clean retouched digital file, glossy high-contrast tonal separation with crushed blacks and brilliant saturated highlights',
    priority_1: 'REFRAMED tight centered confronting composition with 80-110mm compression — Mert & Marcus framing signature, same location reframed',
    priority_2: 'The hard direct flash with smooth polished skin and sharp graphic flash shadow REPLACING the ambient lighting — defining lighting signature',
    priority_3: 'STRIKING high-saturation glossy grade with crushed blacks and graphic color — dominant aesthetic signature',
    must_read_as: 'a Mert & Marcus Vogue Italia or W Magazine reshoot of this exact scene — same location, same subject, same wardrobe, but reshot through their tight centered telephoto framing, hard flash with polished retouched skin, hyper-saturated graphic color and crushed glossy blacks as the defining visual signatures',
    suffix: 'glossy high-fashion campaign photography',
    eye_detail: 'Razor-sharp focus on eyes with natural catchlights from the flash, polished refined skin rendering with smooth highlights and visible structural detail',
  },
  {
    id: 'avedon',
    name: 'Richard Avedon',
    era: '1960s–90s',
    tagline: 'White seamless · Hard flash · Monochrome',
    family: 'classic',
    swatch: 'linear-gradient(180deg, #f4f1ea 0%, #e8e2d3 50%, #1a1a1a 50%, #000000 100%)',
    image: '/avedon.jpg',
    opening: 'Richard Avedon\'s signature studio camera, lens, lighting and post-production',
    reshoot_mode: 'this is a full reshoot — REPLACE the environment with Avedon\'s signature white seamless studio backdrop. The subject remains the same but is now isolated against pure white seamless paper as Avedon always worked. REFRAME and RECOMPOSE accordingly',
    lens_framing: 'shot on 80mm to 150mm large format or medium format lens with neutral compression, classic Avedon framing — subject isolated frontally against pure white, either tight head and shoulders or full-body or three-quarter, eye-level camera position, subject CONFRONTING the camera directly with no environmental context, generous negative white space around the subject',
    dof: 'f/8 to f/11 — subject critically sharp throughout, every wrinkle, hair, fabric texture hyper-detailed, no bokeh, large format clarity',
    lighting: 'REPLACE the existing lighting with HARD frontal flash key from camera position, evenly and brightly exposed across the subject with minimal modeling, classic seamless paper backdrop with subtle paper texture and natural slight tonal variation across the surface (NOT pure clinical white — real photographic seamless paper with visible fibrous texture, slight warm cream undertone in the highlights, gentle natural vignetting toward the edges, microscopic paper grain visible). The subject standing in their own minimal grounded shadow on the floor only. ALL ambient and environmental light from the original is overridden by the studio flash. Ref: Richard Avedon "In the American West" series, "The Family" portraits, Avedon studio archive — note the natural paper texture in original silver gelatin prints',
    grade: 'BOLD high-key monochrome silver gelatin print aesthetic — paper whites with subtle warm cream undertone (never pure digital white), controlled deep blacks in clothing and hair, hyper-detailed midtones in skin showing every pore and texture, very slight natural paper toning, no harsh digital cast. Ref: Richard Avedon silver gelatin prints, In the American West, The Family series',
    film_texture: 'visible silver gelatin print texture with subtle paper grain throughout the white background, classic Tri-X grain in the subject, controlled high contrast with detailed whites and rich detailed blacks, no crushed shadows in skin, fine-art print quality with natural slight imperfection',
    priority_1: 'Pure white seamless backdrop REPLACING the original environment — defining Avedon signature',
    priority_2: 'Hard frontal flash with hyper-detailed monochrome rendering — defining lighting signature',
    priority_3: 'Confronting frontal framing with isolated subject and generous negative space — Avedon composition signature',
    must_read_as: 'a Richard Avedon studio portrait — subject isolated against pure white seamless paper with hard flash and hyper-detailed silver gelatin monochrome as the defining visual signatures',
    suffix: 'iconic studio portrait commercial photography',
    eye_detail: 'Razor-sharp focus on eyes with hyper-detailed monochrome rendering, every pore and fabric texture critically sharp',
    overrides_environment: true,
  },
  {
    id: 'lindbergh',
    name: 'Peter Lindbergh',
    era: '1980s–2010s',
    tagline: 'Naturalistic mono · No retouching · Cinematic',
    family: 'classic',
    swatch: 'linear-gradient(135deg, #f4f4f4 0%, #888888 50%, #1a1a1a 100%)',
    image: '/lindbergh.jpg',
    opening: 'Peter Lindbergh\'s signature naturalistic camera, lens, lighting and post-production',
    reshoot_mode: 'this is a full reshoot of the same scene with Lindbergh\'s aesthetic — REFRAME with naturalistic editorial framing, do not preserve the reference\'s framing or crop',
    lens_framing: 'shot on 50mm or 85mm medium format lens, naturalistic perspective with subtle compression, classic Lindbergh framing — medium-distance three-quarter or environmental portrait that includes some context, slight asymmetry, off-center compositions allowed, eye-level or slightly low camera position, subject can be looking off-camera or directly at lens. Crop gives breathing space and shows environment around subject',
    dof: 'f/2.8 to f/4 — subject sharp, environment softly separated but readable, cinematic depth',
    lighting: 'REPLACE the existing lighting with naturalistic available-light quality, soft cool-neutral diffused illumination from a window-like source, gentle directional shaping, subtle reflector fill, slight atmospheric haze and depth, NO obvious studio setup visible. The lighting should feel found, not built. Ref: Peter Lindbergh archive, Images of Women, Pirelli Calendar 2017',
    grade: 'BOLD organic black-and-white with deep cinematic blacks, true silver tonality, never digital-looking, slight atmospheric haze, no retouching aesthetic — every wrinkle, freckle, line preserved and visible. Ref: Peter Lindbergh archive, Images of Women series, Pirelli Calendar portraits',
    film_texture: 'visible Tri-X 400 organic film grain, classic 35mm texture, cinematic deep contrast with true blacks and lifted naturalistic highlights, atmospheric depth',
    priority_1: 'BOLD organic black-and-white with true silver tonality and visible film grain — defining Lindbergh aesthetic signature',
    priority_2: 'Naturalistic found-light quality replacing the original lighting — defining lighting signature',
    priority_3: 'Naturalistic editorial framing with environmental context and breathing space — Lindbergh composition signature',
    must_read_as: 'a Peter Lindbergh naturalistic monochrome portrait — true silver tonality, cinematic atmosphere, organic film grain and zero retouching aesthetic as the defining visual signatures',
    suffix: 'iconic naturalistic editorial portrait photography',
    eye_detail: 'Razor-sharp focus on eyes with natural catchlights, preserved natural skin texture with visible pores, every line and freckle preserved',
  },
  {
    id: 'leibovitz',
    name: 'Annie Leibovitz',
    era: '1980s–today',
    tagline: 'Painterly Old Master light · Dimensional · Neutral color',
    family: 'classic',
    swatch: 'linear-gradient(135deg, #d4a574 0%, #8b4513 50%, #2a1810 100%)',
    image: '/leibovitz.jpg',
    opening: 'Annie Leibovitz\'s signature portrait camera, lighting design and post-production',
    reshoot_mode: 'this is a full reshoot — Leibovitz has rebuilt the lighting for the scene. REFRAME with Leibovitz\'s signature compositional intelligence. Do not preserve the reference\'s framing or crop',
    lens_framing: 'shot on 50mm to 85mm medium format lens, classic Leibovitz portrait framing — the subject is the clear focus but placed with compositional intelligence within the frame. Can range from tight three-quarter portrait to wider environmental depending on what the scene offers. Slight asymmetric composition, eye-level or slightly low camera. Leibovitz adapts her framing to the story',
    dof: 'f/2.8 to f/5.6 — subject critically sharp with painterly separation from the background, environment soft but readable, cinematic depth',
    lighting: 'LIGHTING DESIGN (THIS IS THE MOST IMPORTANT ELEMENT): PRIMARY KEY: A large, soft, directional light falling from above and to one side (approximately 45 degrees from camera, elevated). The key wraps SOFTLY around the face creating gentle but clear directional modeling. Transitions from highlight to shadow are GRADUAL and painterly, never hard-edged. The light feels like it could come from a grand north-facing window. FILL: Always present. The shadow side of the face is darker but ALWAYS READABLE — you can see detail, skin texture, expression in the shadows. Shadow-to-highlight ratio approximately 3:1 — dimensional but never lost in darkness. BACKGROUND: The background is darker than the subject through natural light falloff, with subtle tonal variation and painterly depth (dark olive, deep grey, or muted blue-brown tones). It sits behind the subject as a painterly field. QUALITY: Painterly Old Master quality — think Rembrandt, Caravaggio, Vermeer. Dimensional, sculpted, warm-neutral. Looks like controlled studio lighting but FEELS like classical painting light. Ref: Annie Leibovitz Vanity Fair portraits, Vogue covers, Women series, Pilgrimage, American Music, Disney Dream Portraits',
    grade: 'NEUTRAL — let the lighting do the work. Do NOT push warm or cool. Rich natural color saturation from the subject and wardrobe, not from grading. Skin tones TRUE and accurate — not golden, not cool, just natural and dimensional. Deep but lifted shadows with full detail. Clean highlights. Fine-art print quality. Leave white balance as-is from the lighting',
    film_texture: 'subtle medium format grain, refined and clean, controlled contrast with deep-but-readable shadows and rich natural highlights, fine-art print quality',
    priority_1: 'LARGE SOFT DIRECTIONAL KEY LIGHT with painterly dimensional modeling, readable fill shadows, and darker painterly background — the complete Leibovitz lighting design makes the image',
    priority_2: 'NEUTRAL ACCURATE COLOR with rich natural saturation from the subject and wardrobe, not from warm grading — the colors are real and earned, the white balance is untouched',
    priority_3: 'Painterly Old Master dimensional quality — the image looks like a classical painting lit by a north-facing window, not a fashion photograph',
    must_read_as: 'an Annie Leibovitz portrait — large soft directional key light creating painterly Old Master dimensionality, readable shadow detail, rich natural color saturation with neutral untouched white balance, and darker painterly background as the defining visual signatures. The lighting sculpts the subject like a classical painting. No lighting equipment or added objects visible anywhere in the frame',
    suffix: 'high-end cinematic editorial portrait photography',
    eye_detail: 'Razor-sharp focus on eyes with soft large-source catchlights, preserved natural skin texture with painterly dimensional rendering',
  },
  {
    id: 'newton',
    name: 'Helmut Newton',
    era: '1960s–2000s',
    tagline: 'Hard contrast B&W · Glamour · Provocative',
    family: 'classic',
    swatch: 'linear-gradient(135deg, #ffffff 0%, #ffffff 30%, #000000 30%, #000000 100%)',
    opening: 'Helmut Newton\'s signature high-glamour camera, lens, lighting and post-production',
    reshoot_mode: 'this is a full reshoot of the same scene with Newton\'s aesthetic — REFRAME with dramatic glamour framing, embrace hard graphic shadows and theatrical confrontation. Do not preserve the reference\'s framing or crop',
    lens_framing: 'shot on 50mm to 85mm medium format lens, classic Newton framing — full-body or three-quarter portrait with dramatic positioning, slight low angle giving subject power and presence, frontal or three-quarter angle, theatrical staging within the environment, the subject commands the frame',
    dof: 'f/5.6 to f/8 — subject and environment both sharp, graphic clarity throughout, no bokeh softening, every shadow edge crisp',
    lighting: 'REPLACE the existing lighting with HARD direct illumination — either harsh direct sunlight or hard flash creating SHARP geometric shadows with crisp edges, dramatic chiaroscuro, deep clean blacks against bright highlights, theatrical glamour quality, no soft fill. The shadows are as important as the lit areas. Ref: Helmut Newton "Big Nudes", Vogue Paris 1970s-90s archive, Sumo monograph',
    grade: 'BOLD high-contrast silver gelatin monochrome — deep crushed blacks, brilliant whites, sharp tonal separation, glamorous and graphic, no midtone softness. Ref: Helmut Newton Big Nudes, Vogue Paris archive, Sumo monograph',
    film_texture: 'subtle silver gelatin film grain, classic print texture, HIGH dramatic contrast with crushed blacks and brilliant highlights, graphic tonal separation',
    priority_1: 'HARD direct light creating sharp geometric shadows REPLACING the original ambient — defining Newton lighting signature',
    priority_2: 'BOLD high-contrast silver gelatin monochrome with crushed blacks — dominant aesthetic signature',
    priority_3: 'Dramatic theatrical framing with subject commanding the frame — Newton composition signature',
    must_read_as: 'a Helmut Newton high-glamour monochrome portrait — sharp geometric shadows, brilliant high-contrast silver tonality, and theatrical dramatic framing as the defining visual signatures',
    suffix: 'iconic high-glamour editorial photography',
    eye_detail: 'Razor-sharp focus on eyes with dramatic catchlights, preserved skin texture with graphic shadow detail',
  },
  {
    id: 'penn',
    name: 'Irving Penn',
    era: '1940s–2000s',
    tagline: 'Minimalist studio · Painterly · Refined',
    family: 'classic',
    swatch: 'linear-gradient(135deg, #ede4d3 0%, #a89378 50%, #5a4a3a 100%)',
    opening: 'Irving Penn\'s signature minimalist studio camera, lens, lighting and post-production',
    reshoot_mode: 'this is a full reshoot — REPLACE the environment with Penn\'s signature plain neutral grey or muted backdrop. The subject remains the same but is now placed against a minimal painterly studio backdrop as Penn always worked. REFRAME and RECOMPOSE accordingly',
    lens_framing: 'shot on 85mm to 150mm large format or medium format lens, classic Penn framing — subject isolated against a plain neutral muted backdrop, refined compositional perfection, three-quarter or head-and-shoulders portrait, slight asymmetry within otherwise controlled composition, eye-level camera position, painterly stillness',
    dof: 'f/8 to f/11 — subject critically sharp throughout, refined large format clarity, every detail rendered with painterly precision',
    lighting: 'REPLACE the existing lighting with large soft north-light quality from camera left or right, gentle controlled falloff like classical painting, refined painterly illumination, no harshness, slight directional shaping that wraps softly. ALL ambient and environmental light from the original is overridden by the studio north-light setup. Ref: Irving Penn Vogue archive, Small Trades series, Worlds in a Small Room',
    grade: 'STRIKING refined neutral grade with painterly tonality, controlled muted palette, soft natural skin rendering with slight warm undertone, refined like a fine-art print, controlled saturation. Ref: Irving Penn Vogue archive, Small Trades, Worlds in a Small Room',
    film_texture: 'subtle medium format grain, refined and clean, painterly controlled contrast with soft graduations and refined tonal range',
    priority_1: 'Plain neutral muted backdrop REPLACING the original environment — defining Penn signature',
    priority_2: 'Soft painterly north-light quality REPLACING the original lighting — defining lighting signature',
    priority_3: 'Refined compositional perfection with subject isolated against minimal backdrop — Penn composition signature',
    must_read_as: 'an Irving Penn minimalist studio portrait — subject isolated against a plain muted backdrop with painterly north-light and refined compositional perfection as the defining visual signatures',
    suffix: 'iconic minimalist studio portrait photography',
    eye_detail: 'Razor-sharp focus on eyes with painterly catchlights, preserved natural skin texture with refined tonality',
    overrides_environment: true,
  },
  {
    id: 'teller',
    name: 'Juergen Teller',
    era: '1990s–today',
    tagline: 'Anti-fashion · Ambient light · Faded snapshot',
    family: 'modern',
    swatch: 'linear-gradient(135deg, #fff8e7 0%, #e8d5a3 50%, #8b7355 100%)',
    image: '/teller.jpg',
    opening: 'Juergen Teller\'s signature anti-fashion snapshot camera and aesthetic',
    reshoot_mode: 'this is a full reshoot — Teller works fast and alone. REFRAME with deliberately casual snapshot composition. Do not preserve the reference\'s framing or crop. The image should feel grabbed in passing, not composed',
    lens_framing: 'shot on compact camera with 28mm to 40mm wide lens, slight barrel distortion at edges, casual snapshot angle — slightly above eye-level looking down or at a slight tilt, subject placed off-center or awkwardly in the frame with too much space around them, environment FULLY included and unstyled. Foreground obstructions allowed — a doorframe edge, a car bumper, a post, a piece of furniture partially blocking the view. Full-body or three-quarter shot showing the subject standing in their environment, NOT a tight portrait. Ref: Contax T2, Yashica T4 snapshot aesthetic',
    dof: 'f/5.6 to f/8 — everything in flat even focus from foreground to background, no bokeh, no separation, snapshot depth where the environment is as sharp and present as the subject',
    lighting: 'USE WHATEVER AMBIENT LIGHT EXISTS in the scene — do NOT add flash, studio light, or any artificial source. If outdoors, use flat overcast daylight with no directional quality, no golden hour, no dramatic shadows — grey, even, unflattering municipal daylight like a cloudy day in London or Berlin. If indoors, use flat overhead fluorescent or tungsten room light, equally unflattering. The light should make everything look slightly dull and mundane. NO atmospheric quality, NO cinematic mood — just ordinary everyday illumination. Ref: Juergen Teller Go-Sees, Céline campaigns, Marc Jacobs SS96, Vivienne Westwood campaigns',
    grade: 'faded desaturated snapshot color — colors drained of vibrancy as if shot on expired consumer film (Kodak Gold, Fuji Superia) and processed cheaply. Slight warm yellow-green colorcast throughout as if white balance is slightly off. Highlights soft and slightly blown — creamy and warm, not chalky-white. Shadows lifted to milky grey-brown, NEVER deep black. Overall: muted, dull, faded, warm-grey palette. Everything looks slightly flat and washed-out as if the image has been sitting in a shoebox for years. NOT polished, NOT clean — deliberately mundane color',
    film_texture: 'visible consumer 35mm film grain throughout, texture of cheap drugstore-processed film, soft overall sharpness, flat low contrast with no true blacks and soft creamy highlights, slight color noise in shadow areas',
    priority_1: 'FLAT UNFLATTERING AMBIENT LIGHT with no directional quality or atmospheric mood — ordinary everyday illumination that makes the scene look mundane and anti-glamour',
    priority_2: 'FADED desaturated warm-grey snapshot color with yellow-green cast, milky lifted shadows and soft creamy blown highlights — expired consumer film aesthetic',
    priority_3: 'Deliberately casual off-kilter snapshot framing with wide lens, foreground obstructions, too much space, and unstyled environment fully visible — anti-composition',
    must_read_as: 'a Juergen Teller snapshot — flat unflattering ambient light, faded warm-grey desaturated color with yellow-green cast, deliberately casual wide framing with unstyled environment and foreground obstructions, and soft compact-camera grain as the defining visual signatures. It should look like a world-class photographer deliberately choosing to make an unglamorous, mundane, beautiful image',
    suffix: 'raw anti-fashion snapshot editorial photography',
    eye_detail: 'Slightly soft focus throughout with no special attention to eyes, natural ambient catchlights, unretouched natural skin, consumer snapshot quality',
  },
  {
    id: 'klein',
    name: 'Steven Klein',
    era: '1990s–today',
    tagline: 'Dark mood · Cinematic shadow · Provocative',
    family: 'modern',
    swatch: 'linear-gradient(135deg, #2a5a6a 0%, #1a3a4a 50%, #000000 100%)',
    image: '/klein.jpg',
    opening: 'Steven Klein\'s signature dark cinematic camera, lighting design and post-production',
    reshoot_mode: 'this is a full reshoot — Klein has KILLED all ambient light in the scene. The room is now in near-total darkness. He has rebuilt the lighting from scratch with his own hard sources. Do not preserve any of the reference\'s original lighting',
    lens_framing: 'shot on 50mm to 85mm medium format lens, dramatic three-quarter or close portrait, the subject carved from darkness by the single hard light source, slight low angle giving weight and menace, eye-level or slightly below, controlled cinematic composition where negative dark space is as important as the lit subject',
    dof: 'f/2.8 to f/4 — subject sharp, darkness surrounding rather than bokeh providing the separation',
    lighting: 'LIGHTING DESIGN (THIS IS THE MOST IMPORTANT ELEMENT): PRIMARY KEY: A single HARD, sharply focused light source — either a tightly gridded spot, a strip light, or a hard fresnel — positioned to one side of the subject (camera left or right, approximately 90 degrees), aimed to sculpt the face and body with razor-sharp shadow edges. Only ONE side of the face is lit. The shadow side falls into deep black. The transition between light and shadow on the face is ABRUPT — a knife-edge falloff. FILL: NONE or almost none. The shadow side should be near-black. Klein does NOT use fill light. The darkness IS the composition. ENVIRONMENT: The background falls into deep darkness. Architectural elements may catch small accidental spills — a glint on metal, a faint edge — but the majority is crushed to black. QUALITY: HARD and SPECULAR — sharp defined shadows with crisp edges, not soft falloff. Highlights on skin are tight and controlled with slight specular sheen on cheekbones and brow. OPTIONAL: thin rim light from behind separating subject from black background. Ref: Steven Klein W Magazine editorials, Madonna X-STaTIC Pro=CeSS, Brad Pitt W 2005, Lady Gaga Fame campaign',
    grade: 'The grade FOLLOWS the lighting. Deep rich TRUE BLACK (not grey, not teal) in unlit areas, controlled highlight rolloff in lit areas, slight cool undertone in midtones only, skin rendered with hard specular detail where lit. Overall palette is DARK — 60-70% of the frame in deep shadow or black. White balance slightly cool 5000-5500K giving the hard light a clinical edge',
    film_texture: 'minimal grain, clean digital precision, HIGH dramatic contrast between hard-lit subject and surrounding darkness',
    priority_1: 'The SINGLE HARD LIGHT SOURCE sculpting the subject from one side with razor-sharp shadow edges and knife-edge falloff — this is the image. Without this specific lighting it is not a Klein photograph',
    priority_2: 'DEEP TRUE BLACK negative space occupying 60-70% of the frame — the darkness is compositional, not accidental',
    priority_3: 'Dramatic cinematic framing where the subject is carved from darkness — Klein composition signature',
    must_read_as: 'a Steven Klein editorial — a single hard light source sculpting the subject from darkness with razor-sharp shadow edges, deep true-black negative space dominating the frame, and cinematic dramatic staging as the defining visual signatures. The lighting MAKES the image',
    suffix: 'dark cinematic fashion editorial photography',
    eye_detail: 'Razor-sharp focus on eyes with single hard specular catchlight, preserved skin texture rendered with clinical precision in the lit areas',
  },
  {
    id: 'walker',
    name: 'Tim Walker',
    era: '1990s–today',
    tagline: 'Surrealist · Uncanny · Theatrical staging',
    family: 'modern',
    swatch: 'linear-gradient(135deg, #ffe5e8 0%, #e8b8c8 50%, #a87890 100%)',
    image: '/walker.jpg',
    opening: 'Tim Walker\'s signature surrealist theatrical camera, lens, lighting, set design and post-production',
    reshoot_mode: 'this is a fully RESTAGED reshoot — Walker has transformed the location into an uncanny surreal scene. The architectural bones of the room remain but the dressing is entirely Walker\'s surrealist vision. He has added scale-distorted props, anachronistic objects, and uncanny details that make the scene feel slightly OFF — beautiful but unsettling',
    lens_framing: 'shot on 50mm medium format lens, classic Walker framing — wide theatrical composition where the subject is intentionally NOT dominant, often placed slightly off-center or made small relative to the surreal elements around them, generous negative space, architectural framing elements when present (doorways, arches, window frames, beams), slight low angle giving theatrical staging, camera positioned to make the scene feel like a constructed tableau',
    dof: 'f/4 to f/5.6 — subject critically sharp, surreal set elements also clearly readable, sharp painterly clarity throughout. NOT hazy, NOT foggy. Every uncanny detail must be VISIBLE',
    lighting: 'REPLACE the existing lighting with soft directional indirect daylight, gentle but CLEAR illumination from a large window or skylight, refined painterly modeling, warm 4000K undertone, soft falloff into corners. Light is SOFT but CRISP — every surreal prop and detail readable. Original lighting entirely overridden. Ref: Tim Walker "Mechanical Dolls", "Lily Cole and the Snowman", Wonderful Things V&A exhibition, Vogue UK editorials, Story Teller monograph',
    grade: 'STRIKING painterly grade with muted but CRISP pastels and one sharp contrasting accent — clean and clear color rendering, slight cream undertone in highlights, lifted soft shadows retaining detail. Like a Lewis Carroll illustration or a Wes Anderson production design — strange but beautifully rendered. AVOID princess-y prettiness — Walker is SURREALIST not romantic',
    film_texture: 'subtle medium format grain, painterly refined clarity, LOW soft contrast with lifted shadows but maintained sharp detail throughout',
    priority_1: 'SURREAL set design with scale-distorted, uncanny or anachronistic elements (oversized objects, vintage taxidermy, antique scientific instruments, masks, marionettes, anachronistic placements) transforming the location into a dreamlike-strange tableau — defining Walker signature (uncanny, NOT pretty)',
    priority_2: 'Refined muted pastel palette with ONE disruptive sharp contrasting accent color — dominant aesthetic signature',
    priority_3: 'Wide theatrical framing with subject not dominant, surreal elements given equal compositional weight — Walker composition signature',
    must_read_as: 'a Tim Walker Vogue UK editorial — a surrealist theatrical tableau with characteristic Walker production design including scale-distorted or uncanny elements, refined muted pastel palette with disruptive accent, wide theatrical framing, and dreamlike-strange narrative quality as the defining visual signatures (uncanny and surrealist, NOT pretty or princess-like)',
    suffix: 'theatrical surrealist fashion editorial photography',
    eye_detail: 'Razor-sharp focus on eyes with clear painterly catchlights, preserved natural skin texture in refined tonality',
    restages_scene: true,
  },
  {
    id: 'sims',
    name: 'David Sims',
    era: '1990s–today',
    tagline: 'Cool minimal · Sharp clean · Modern',
    family: 'modern',
    swatch: 'linear-gradient(135deg, #d8dee5 0%, #6a7a8a 50%, #2a3540 100%)',
    opening: 'David Sims\'s signature cool minimalist camera, lens, lighting and post-production',
    reshoot_mode: 'this is a full reshoot of the same scene with Sims\'s aesthetic — REFRAME with clean controlled minimalist framing, strip away atmospheric noise and make every element intentional. Do not preserve the reference\'s framing or crop',
    lens_framing: 'shot on 85mm to 105mm medium format lens, classic Sims framing — tight controlled portrait or three-quarter, frontal or slight three-quarter angle, eye-level camera position, restrained symmetrical composition with the environment simplified, minimal and modern, the subject placed with intention in cleaned-up surroundings',
    dof: 'f/2.8 to f/4 — subject critically sharp, background softly separated with controlled clean bokeh, modern crisp depth',
    lighting: 'REPLACE the existing lighting with clean directional studio softbox or daylight quality, controlled refined dimensional shaping, cool-neutral 5500K to 6000K temperature, subtle modeling without drama, no atmospheric mood, hyper-clean and modern, the original lighting is entirely overridden by this controlled studio quality. Ref: David Sims Calvin Klein campaigns, Jil Sander, modern Helmut Lang aesthetic, AnOther Magazine',
    grade: 'STRIKING clean cool minimalist grade with controlled blue-grey shadows, neutral-to-cool highlights, refined skin rendering with subtle natural tones, modern crisp palette, restrained saturation, contemporary minimalism. Ref: David Sims Calvin Klein campaigns, Jil Sander, AnOther Magazine, modern Helmut Lang',
    film_texture: 'no grain, clean digital file, controlled crisp contrast with clean tonal separation, modern and refined',
    priority_1: 'STRIKING clean cool minimalist grade with controlled blue-grey palette — dominant aesthetic signature',
    priority_2: 'Clean controlled studio-quality lighting REPLACING the original ambient — defining lighting signature',
    priority_3: 'Restrained minimalist framing with simplified intentional surroundings — Sims composition signature',
    must_read_as: 'a David Sims cool minimalist editorial — clean directional light, controlled cool refined palette, and modern restrained framing as the defining visual signatures',
    suffix: 'cool minimalist fashion editorial photography',
    eye_detail: 'Razor-sharp focus on eyes with clean controlled catchlights, preserved natural skin texture with cool refined tonality',
  },
  {
    id: 'wiking',
    name: 'Gustav Wiking',
    era: 'Contemporary',
    tagline: 'Nordic outdoor \u00b7 Golden naturalism \u00b7 Cinematic lifestyle',
    family: 'modern',
    swatch: 'linear-gradient(135deg, #d4a574 0%, #8b7355 50%, #4a6741 100%)',
    image: '/wiking.jpg',
    opening: 'Gustav Wiking\'s signature Nordic outdoor editorial camera, natural lighting and post-production',
    reshoot_mode: 'this is a full reshoot of the same scene with Wiking\'s aesthetic — REFRAME with cinematic Nordic outdoor editorial framing. Do not preserve the reference\'s framing or crop. Embrace the environment as a character',
    lens_framing: 'shot on 50mm to 85mm, classic Wiking framing — cinematic environmental portrait where the subject is integrated into a Nordic landscape or location. Can range from tight emotive close-ups with extreme shallow depth to wider environmental shots showing the subject within nature or urban Scandinavia. Often slightly low angle or eye-level. Composition balances subject and environment — neither dominates completely. Movement and gesture encouraged — hair in wind, hands in water, turning away, caught mid-action',
    dof: 'f/1.8 to f/2.8 — characteristically SHALLOW with creamy organic bokeh. Subject critically sharp, environment dissolving into soft painterly blur. The shallow depth creates intimacy and pulls the viewer into the subject\'s world',
    lighting: 'USE ONLY NATURAL AVAILABLE LIGHT — do NOT add any artificial light. Wiking\'s signature is finding and using extraordinary natural light moments: golden hour side-light that rakes across the face illuminating skin texture and individual hair strands, overcast Nordic diffusion that wraps softly and evenly, backlight creating hair halos and rim separation, dappled forest light, reflected light from water or snow. The light should feel FOUND and REAL — a specific moment in time, not built or controlled. If the reference is outdoors, enhance the natural light direction. If indoors, use window light only. Key quality: the light has a SPECIFIC TIME-OF-DAY feeling — you can tell if it is morning, golden hour, overcast midday, or blue hour. Ref: Gustav Wiking editorial work, Scandinavian outdoor lifestyle campaigns',
    grade: 'Rich natural color with organic warmth that comes FROM the natural light, not from grading. Golden hour shots are naturally warm. Overcast shots are naturally cool-neutral. Do not force a color temperature — let the time-of-day dictate the palette. Skin tones are rich, natural, sun-kissed where the light allows. Colors are saturated but ORGANIC — deep greens of Nordic forest, warm amber of golden light on skin, cool blue-grey of overcast sky, earthy browns of rock and soil. Slight film-like quality with rich midtones. NOT pushed, NOT filtered — naturally beautiful color that comes from being in the right place at the right time',
    film_texture: 'subtle organic grain like medium format film, refined but present, rich natural contrast with deep shadows and warm highlights, cinematic depth in the tonal range. Slight vintage film quality without being retro',
    priority_1: 'EXTRAORDINARY NATURAL LIGHT with specific time-of-day quality — golden hour rake, overcast wrap, backlight halo, or dramatic natural moment. The light must feel FOUND and REAL, never artificial',
    priority_2: 'SHALLOW DEPTH OF FIELD with creamy organic bokeh creating intimacy — the subject pulled forward from a painterly blurred environment',
    priority_3: 'RICH ORGANIC NATURAL COLOR — warm where the light is warm, cool where the light is cool, always natural and earned from the environment',
    must_read_as: 'a Gustav Wiking Nordic outdoor editorial — extraordinary found natural light with specific time-of-day quality, shallow intimate depth of field, rich organic natural color, and cinematic integration of subject within a Nordic landscape or environment as the defining visual signatures. The natural light moment makes the image',
    suffix: 'Nordic outdoor editorial lifestyle photography',
    eye_detail: 'Razor-sharp focus on eyes with natural light catchlights, preserved natural skin texture with sun-kissed organic rendering, visible freckles and skin detail',
  },
];

const buildPrompt = (style) => {
  const keepEnvironmentLine = style.overrides_environment
    ? `- The subject (identity, face, hair, body, wardrobe, styling, accessories)
- The subject's general body position and pose
- The subject's facial expression and gaze direction

Note: ${style.name}'s signature requires REPLACING the original environment — this is part of the photographer's signature and is handled in the CHANGE section below.`
    : `- The subject (identity, face, hair, body, wardrobe, styling, accessories)
- The physical location and environment (same room, same architectural features, same furniture, same props, same background elements)
- The subject's general body position and pose
- The subject's facial expression and gaze direction`;

  const doNotEnvironmentLines = style.overrides_environment
    ? `- Change pose, expression, gaze or body language
- Regenerate the subject's facial features or identity
- Modify the wardrobe, hair or styling`
    : `- Change the physical location or environment
- Replace, remove or add furniture, architectural features or props
- Change pose, expression, gaze or body language
- Regenerate the subject's facial features or identity
- Modify the wardrobe, hair or styling`;

  return `Reshoot this subject through ${style.opening}. Treat this as a real reshoot by a different photographer${style.overrides_environment ? '' : ' on the same set on the same day'}, not a filter applied to the original frame.

KEEP from the reference image:
${keepEnvironmentLine}

CHANGE COMPLETELY through ${style.name}'s lens (these changes must dominate):

- Reshoot mode: ${style.reshoot_mode}

- Lens & framing: ${style.lens_framing}

- Rendering quality: Hasselblad medium format — high resolution, refined tonal range, classic medium format depth and dimensionality

- Depth of field: ${style.dof}

- Lighting: ${style.lighting}

- Grade: ${style.grade}

- White balance: professionally calibrated — whites remain clean and neutral, skin tones and shadows carry the grade's intended color temperature, no unintentional color casts

- Film texture: ${style.film_texture}

- Frozen sharp moment, no motion blur

VISUAL PRIORITY ORDER (most important visual signatures, in descending order):

1. ${style.priority_1}

2. ${style.priority_2}

3. ${style.priority_3}

4. Subject identity and pose preservation (locked by KEEP above)

DO NOT:

${doNotEnvironmentLines}

The final result must read UNMISTAKABLY as ${style.must_read_as}. A true alternative reshoot${style.overrides_environment ? ' of this subject' : ' on the same set'}, not a portrait with mild filters applied.

${style.eye_detail}, anatomically perfect features, ${style.suffix}, editorial production value.`;
};

// Positioner för stilkort runt om titeln — relativt till container
// Varje kort har z-depth (1-5) som styr hur mycket det rör sig med musen
// z 1 = längst bak (rör sig minst), z 5 = längst fram (rör sig mest)
const CARD_POSITIONS = [
  { id: 'avedon',      top: '8%',  left: '6%',  delay: 0,    size: 'lg', z: 5 },
  { id: 'mert-marcus', top: '14%', left: '78%', delay: 0.4,  size: 'md', z: 3 },
  { id: 'lindbergh',   top: '38%', left: '2%',  delay: 0.8,  size: 'md', z: 2 },
  { id: 'klein',       top: '60%', left: '12%', delay: 1.2,  size: 'lg', z: 4 },
  { id: 'leibovitz',   top: '52%', left: '82%', delay: 0.6,  size: 'md', z: 5 },
  { id: 'walker',      top: '78%', left: '40%', delay: 1.6,  size: 'md', z: 3 },
  { id: 'newton',      top: '76%', left: '70%', delay: 1.0,  size: 'lg', z: 4 },
  { id: 'penn',        top: '30%', left: '68%', delay: 1.4,  size: 'sm', z: 1 },
  { id: 'teller',      top: '82%', left: '4%',  delay: 0.2,  size: 'sm', z: 2 },
  { id: 'sims',        top: '4%',  left: '40%', delay: 1.8,  size: 'sm', z: 1 },
  { id: 'wiking',      top: '46%', left: '42%', delay: 2.0,  size: 'md', z: 3 },
];

const sizeMap = {
  sm: { width: 160, height: 160 },
  md: { width: 200, height: 200 },
  lg: { width: 240, height: 240 },
};

export default function StylePortrait() {
  const [selectedStyle, setSelectedStyle] = useState(null);
  const [copied, setCopied] = useState(false);
  const [hoveredId, setHoveredId] = useState(null);
  // Mus-position i förhållande till hela viewport, -0.5 till 0.5
  const [scenePos, setScenePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      const x = (e.clientX / window.innerWidth) - 0.5;
      const y = (e.clientY / window.innerHeight) - 0.5;
      setScenePos({ x, y });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const handleCopy = async () => {
    if (!selectedStyle) return;
    const text = buildPrompt(selectedStyle);
    let success = false;

    // Försök 1: modern Clipboard API
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        success = true;
      }
    } catch (err) {
      console.warn('Clipboard API failed, trying fallback:', err);
    }

    // Försök 2: fallback med textarea + execCommand
    if (!success) {
      try {
        const textarea = document.createElement('textarea');
        textarea.value = text;
        textarea.style.position = 'fixed';
        textarea.style.top = '-9999px';
        textarea.style.left = '-9999px';
        textarea.style.opacity = '0';
        textarea.setAttribute('readonly', '');
        document.body.appendChild(textarea);
        textarea.select();
        textarea.setSelectionRange(0, text.length);
        success = document.execCommand('copy');
        document.body.removeChild(textarea);
      } catch (err) {
        console.error('Fallback copy also failed:', err);
      }
    }

    if (success) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } else {
      // Sista utvägen: visa prompten markerad så användaren kan kopiera manuellt
      alert('Could not copy automatically. Please select the prompt text manually and copy with Cmd/Ctrl+C.');
    }
  };

  const closeModal = () => {
    setSelectedStyle(null);
    setCopied(false);
  };

  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') closeModal();
    };
    if (selectedStyle) {
      document.addEventListener('keydown', handleEsc);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', handleEsc);
      document.body.style.overflow = '';
    };
  }, [selectedStyle]);

  const currentPrompt = selectedStyle ? buildPrompt(selectedStyle) : '';

  return (
    <div style={{ minHeight: '100vh', background: '#fafaf7', color: '#0a0a0a', fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, sans-serif', overflow: 'hidden' }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&family=Fraunces:opsz,wght@9..144,300;9..144,400;9..144,500;9..144,700;9..144,900&family=JetBrains+Mono:wght@400;500&display=swap');
        * { box-sizing: border-box; }
        body { margin: 0; }
        .display { font-family: 'Inter', sans-serif; font-weight: 500; letter-spacing: -0.04em; }
        .display-serif { font-family: 'Fraunces', Georgia, serif; font-weight: 400; }
        .label { font-family: 'JetBrains Mono', monospace; font-size: 11px; letter-spacing: 0.15em; text-transform: uppercase; }
        .body-text { font-family: 'Inter', sans-serif; font-weight: 400; }

        @keyframes float-card {
          0%, 100% { transform: translate(0, 0); }
          50% { transform: translate(var(--drift-x, 8px), var(--drift-y, -12px)); }
        }

        .card-wrapper {
          position: absolute;
          will-change: transform;
          transition: transform 0.8s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .card-float {
          width: 100%;
          height: 100%;
          animation: float-card 9s ease-in-out infinite;
          will-change: transform;
        }

        .floating-card {
          width: 100%;
          height: 100%;
          cursor: pointer;
          border-radius: 10px;
          overflow: hidden;
          transition:
            transform 0.7s cubic-bezier(0.22, 1, 0.36, 1),
            box-shadow 0.7s cubic-bezier(0.22, 1, 0.36, 1);
          will-change: transform;
        }

        .floating-card .swatch {
          width: 100%;
          height: 100%;
          position: relative;
          transition: transform 1.2s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .floating-card.hovered .swatch {
          transform: scale(1.15);
        }

        .card-label {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          padding: 14px 16px;
          background: linear-gradient(to top, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0) 100%);
          opacity: 0;
          transition: opacity 0.6s cubic-bezier(0.22, 1, 0.36, 1), transform 0.6s cubic-bezier(0.22, 1, 0.36, 1);
          transform: translateY(10px);
          color: #fff;
          z-index: 2;
          pointer-events: none;
        }
        .floating-card.hovered .card-label {
          opacity: 1;
          transform: translateY(0);
        }

        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(30px) scale(0.96); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        .fade-in { animation: fadeIn 0.4s ease; }
        .modal-enter { animation: slideUp 0.5s cubic-bezier(0.16, 1, 0.3, 1); }

        @keyframes appear {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .appear { animation: appear 0.8s cubic-bezier(0.16, 1, 0.3, 1) backwards; }
      `}</style>

      {/* Main stage */}
      <div style={{ position: 'relative', width: '100%', minHeight: '100vh', padding: '32px' }}>

        {/* Header — top left */}
        <header style={{ position: 'relative', zIndex: 10, marginBottom: '24px' }}>
          <div className="label" style={{ color: '#999', marginBottom: '4px' }}>Reform~Society — Tool 001</div>
          <div className="label" style={{ color: '#999' }}>Style Portrait · v2.0</div>
        </header>

        {/* Stage area where cards float */}
        <div style={{ position: 'relative', width: '100%', height: 'calc(100vh - 120px)', minHeight: '680px' }}>

          {/* Center title with subtle reverse parallax for depth */}
          <div className="appear" style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: `translate(calc(-50% + ${scenePos.x * -6}px), calc(-50% + ${scenePos.y * -6}px))`,
            textAlign: 'center',
            zIndex: 5,
            maxWidth: '600px',
            padding: '0 32px',
            transition: 'transform 1.2s cubic-bezier(0.22, 1, 0.36, 1)',
            pointerEvents: 'none',
          }}>
            <h1 className="display" style={{
              fontSize: 'clamp(48px, 8vw, 96px)',
              margin: 0,
              lineHeight: 1.0,
              color: '#0a0a0a',
              fontWeight: 500,
            }}>
              Reshoot, <br/>
              <em className="display-serif" style={{ fontWeight: 300, fontStyle: 'italic' }}>through their lens.</em>
            </h1>
            <p className="body-text appear" style={{
              marginTop: '32px',
              fontSize: '17px',
              color: '#666',
              lineHeight: 1.5,
              maxWidth: '460px',
              marginLeft: 'auto',
              marginRight: 'auto',
              animationDelay: '0.3s',
            }}>
              Pick a photographer. Get a Nano Banana prompt that reshoots your subject through their signature lens, lighting and grade.
            </p>
          </div>

          {/* Floating style cards with scene-wide parallax */}
          {CARD_POSITIONS.map((pos, idx) => {
            const style = STYLES.find((s) => s.id === pos.id);
            if (!style) return null;
            const size = sizeMap[pos.size];
            const driftX = (idx % 2 === 0 ? 1 : -1) * (8 + (idx % 3) * 4);
            const driftY = -8 - (idx % 4) * 3;
            const isHovered = hoveredId === style.id;

            // Parallax-djup baserat på z (1-5)
            // z=1 är längst bak (subtil rörelse), z=5 är längst fram (kraftig rörelse)
            const parallaxStrength = pos.z * 18; // pixlar att flytta vid full mus-extrem
            const parallaxX = -scenePos.x * parallaxStrength;
            const parallaxY = -scenePos.y * parallaxStrength;

            // Skala och skugga baserat på z för djup-känsla
            const baseScale = 0.85 + (pos.z * 0.05); // z=1: 0.90, z=5: 1.10
            const shadowBlur = 12 + (pos.z * 8);
            const shadowOpacity = 0.04 + (pos.z * 0.02);

            // Hover lägger till extra scale
            const hoverScale = isHovered ? 1.12 : 1;
            const finalScale = baseScale * hoverScale;

            // Stack ordning - högre z är ovanpå
            const zIndex = isHovered ? 100 : pos.z * 10;

            return (
              <div
                key={style.id}
                className="card-wrapper"
                style={{
                  top: pos.top,
                  left: pos.left,
                  width: `${size.width}px`,
                  height: `${size.height}px`,
                  zIndex,
                  transform: `translate3d(${parallaxX}px, ${parallaxY}px, 0)`,
                }}
              >
                <div
                  className="card-float"
                  style={{
                    '--drift-x': `${driftX}px`,
                    '--drift-y': `${driftY}px`,
                    animationDelay: `${pos.delay}s`,
                    animationPlayState: isHovered ? 'paused' : 'running',
                  }}
                >
                  <div
                    className={`floating-card ${isHovered ? 'hovered' : ''}`}
                    onClick={() => setSelectedStyle(style)}
                    onMouseEnter={() => setHoveredId(style.id)}
                    onMouseLeave={() => setHoveredId(null)}
                    style={{
                      transform: `scale(${finalScale})`,
                      boxShadow: isHovered
                        ? `0 ${shadowBlur * 1.5}px ${shadowBlur * 4}px rgba(0,0,0,${shadowOpacity * 4})`
                        : `0 ${shadowBlur}px ${shadowBlur * 2.5}px rgba(0,0,0,${shadowOpacity})`,
                    }}
                  >
                    <div className="swatch" style={{
                      background: style.image
                        ? `url(${style.image}) center/cover no-repeat`
                        : style.swatch,
                    }}>
                    </div>
                    <div className="card-label">
                      <div style={{ fontFamily: 'Inter, sans-serif', fontWeight: 500, fontSize: '14px', letterSpacing: '-0.01em' }}>
                        {style.name}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer label */}
        <footer style={{ position: 'absolute', bottom: '24px', left: '32px', right: '32px', display: 'flex', justifyContent: 'space-between', zIndex: 10 }}>
          <div className="label" style={{ color: '#999' }}>11 photographers · Classic + Modern + Nordic</div>
          <div className="label" style={{ color: '#999' }}>Hover · Click · Copy</div>
        </footer>
      </div>

      {/* Modal */}
      {selectedStyle && (
        <div
          className="fade-in"
          onClick={closeModal}
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'rgba(10, 10, 10, 0.5)',
            backdropFilter: 'blur(12px)',
            zIndex: 100,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '32px',
          }}
        >
          <div
            className="modal-enter"
            onClick={(e) => e.stopPropagation()}
            style={{
              background: '#fff',
              maxWidth: '780px',
              width: '100%',
              maxHeight: '85vh',
              display: 'flex',
              flexDirection: 'column',
              borderRadius: '12px',
              overflow: 'hidden',
              boxShadow: '0 24px 80px rgba(0,0,0,0.25)',
            }}
          >
            {/* Modal header */}
            <div style={{
              padding: '32px 40px 24px',
              borderBottom: '1px solid #eee',
              display: 'flex',
              alignItems: 'flex-start',
              justifyContent: 'space-between',
              gap: '24px',
            }}>
              <div style={{ flex: 1 }}>
                <div className="label" style={{ color: '#999', marginBottom: '8px' }}>{selectedStyle.era}</div>
                <h2 className="display" style={{ fontSize: '40px', margin: '0 0 6px', color: '#0a0a0a', lineHeight: 1.0, fontWeight: 500 }}>
                  {selectedStyle.name}
                </h2>
                <p className="body-text" style={{ fontSize: '14px', color: '#666', margin: 0, fontStyle: 'italic' }}>
                  {selectedStyle.tagline}
                </p>
              </div>
              <button
                onClick={closeModal}
                style={{
                  background: '#f4f4f0',
                  border: 'none',
                  width: '40px',
                  height: '40px',
                  borderRadius: '50%',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#666',
                  flexShrink: 0,
                  transition: 'all 0.2s ease',
                }}
                onMouseOver={(e) => { e.currentTarget.style.background = '#e8e8e0'; }}
                onMouseOut={(e) => { e.currentTarget.style.background = '#f4f4f0'; }}
              >
                <X size={18} />
              </button>
            </div>

            {/* Modal body — prompt */}
            <div style={{ flex: 1, overflow: 'auto', padding: '24px 40px' }}>
              <div className="label" style={{ color: '#999', marginBottom: '12px' }}>The prompt</div>
              <pre style={{
                margin: 0,
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: '12px',
                lineHeight: 1.7,
                color: '#333',
                whiteSpace: 'pre-wrap',
                wordWrap: 'break-word',
                background: '#fafaf7',
                padding: '20px',
                borderRadius: '8px',
                border: '1px solid #eee',
              }}>
                {currentPrompt}
              </pre>
            </div>

            {/* Modal footer */}
            <div style={{
              padding: '20px 40px',
              borderTop: '1px solid #eee',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '16px',
              background: '#fafaf7',
            }}>
              <div className="body-text" style={{ fontSize: '13px', color: '#888' }}>
                Paste the prompt into Nano Banana together with your reference image.
              </div>
              <button
                onClick={handleCopy}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  background: copied ? '#0a3a0a' : '#0a0a0a',
                  color: copied ? '#7aff7a' : '#fff',
                  border: 'none',
                  padding: '14px 24px',
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: '11px',
                  letterSpacing: '0.15em',
                  textTransform: 'uppercase',
                  cursor: 'pointer',
                  borderRadius: '8px',
                  transition: 'all 0.2s ease',
                  whiteSpace: 'nowrap',
                }}
              >
                {copied ? <Check size={14} /> : <Copy size={14} />}
                {copied ? 'Copied' : 'Copy prompt'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
