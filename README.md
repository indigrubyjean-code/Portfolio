# Ruby Jean V. Indig | Portfolio

Open **index.html** in a modern browser. If you downloaded the ZIP, extract it first. All fonts and graphics are local, and the site needs no build or installation.

## Light and dark themes

Use the moon or sun button beside **Let's Talk** to switch themes. The page follows the device setting until you select a theme. Your browser remembers that choice when local storage is available. Both palettes are defined at the top of styles.css.

## Personalize the site

Open **portfolio.js** in a text editor, save your changes, then refresh the browser.

1. Replace the sample introduction, background, education and skills with your details. The current web development background is illustrative.
2. To update Ruby's portrait later, put a square transparent PNG in assets and change portrait and portraitAlt. Keep a little space above the hair. The lower edge fades into the page, and the floating effect respects the visitor's reduced motion preference.
3. Edit the three entries in projects. Set title, image, description, technologies and repository. Supply a complete HTTPS GitHub repository URL and change sample to false. The cards and enlarged previews use the same data.
4. Add certificate images to assets/certificates. For each entry, set title, issuer, date and image. Use a relative path such as `assets/certificates/design.jpg`. Add or remove entries as needed. A blank image triggers the sample design.
5. Fill in contact.email with an email address, then contact.github and contact.linkedin with full HTTPS profile links. Blank links show a pending label.

## Publish

Use a static host. Keep index.html, styles.css, main.js, portfolio.js and the assets folder together at the root of the site. Only upload certificates and contact information intended for public viewing. Test each link once you have added your own content.

## Credits

The portfolio uses local copies of Newsreader, Allura and DM Sans from Fontsource. Their licenses are included in assets/fonts. Project graphics are editable SVG mockups in assets/projects. The certificate samples use HTML and CSS.

The site displays the 1,254 × 1,254 AI-enhanced **assets/ruby-portrait-hd.png**. The built-in image generation tool supplied formal attire, a transparent silhouette and reconstructed facial detail. The backdrop is defined by the light and dark values of `--portrait-backdrop` in styles.css. For the softer version with the original facial pixels, change `portrait` in portfolio.js to `"assets/ruby-transparent.png"`.

<details>
<summary>Background removal prompt</summary>

Use case: background-extraction. Precisely cut out the existing person in the supplied square portfolio portrait, removing the entire beige background to genuine alpha transparency. Keep the same 1:1 square canvas, exact pose, body placement and size, crop, and headroom. Preserve the original pixels of her face, natural smile, dimples, exact features, proportions and complexion without retouching. No facial sharpening or changes to expression. Preserve her straight dark hair with fine natural edges, existing navy blazer and ivory collared blouse. Retain realistic natural photographic lighting with subtle highlights along the hair and shoulders for dimensionality. Keep her opaque. Clean edges with no background fringe. No cast shadow, no frame, no border, no glow, no graphics, no text. Output only the isolated person on a transparent background.

</details>

<details>
<summary>Formal portrait edit prompt</summary>

Use case: identity-preserve. Edit the attached photograph for the woman's professional portfolio. Treat the entire head and face in the original as a locked, uneditable region. Keep the actual original face as exactly as possible. Preserve the precise original facial structure, proportions, eyes and eyelids, brows, cheeks, dimples, nose, lips, jaw, skin tone, age and natural asymmetry. Preserve the lovely gentle closed-lip smile with both dimples already visible in this photo. No teeth. Do not beautify, reshape, slim, replace or stylize her face, no makeup or retouching. Preserve her long straight dark hair, its center part and its position behind her shoulders. Same head position, front-facing gaze, pose, camera angle and shoulder position.
Change her white casual T-shirt to formal women's professional business attire: an elegant tailored deep midnight navy suit blazer with defined notched lapels over a pressed ivory white collared blouse. Replace the background with smooth, very light warm neutral greige studio paper, soft natural light. Keep her existing skin color, subtle realistic textures and natural appearance. Produce a single professional photographic headshot. Keep the same square composition as the uploaded photo, same size and placement of her head in the frame and same amount of space above her hair. No graphics, no lettering, no props, no accessories.

</details>
