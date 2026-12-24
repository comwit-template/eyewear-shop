# 사진 만든 방법

견본 사진은 모두 Codex 내장 이미지 생성으로 만들었습니다(2026-12-24). 사람은 가상의 성인이고, 실제 브랜드와 사람을 쓰지 않았습니다. 새 선글라스를 더할 때는 `noon`의 프롬프트에서 선글라스 설명만 바꾸고, 만든 사진을 얼굴 사진의 참조로 붙입니다.

- 앞모습과 옆모습은 한 장에 위아래로 만들어 나눴습니다. 앞모습은 너비가 180mm가 되게 크기를 맞춰, 선글라스끼리 실제 비율로 놓입니다.
- 첫 화면의 얼굴은 눈동자 높이와 선글라스 자리를 맞춰 `sharp`로 잘랐습니다. 휴대폰 사진은 같은 장면을 세로로 다시 만든 것입니다.
- 그린과 스모크 렌즈는 앰버 렌즈 부분만 `sharp`로 물들였습니다. 햇빛에 하얗게 날아간 안경다리 끝은 원래 색으로 눌렀습니다.
- 착용 사진과 정물은 두 장을 나란히 만든 뒤 나눴습니다. 파일 크기는 `src/lib/sample-shop/items.ts`의 `pictureSize`에 있습니다.

## noon

### sheet

```text
Portrait 3:4 (1086x1448). TWO separate product photographs stacked one above the other, each exactly half of the height, each a 3:2 landscape, meeting in one perfectly horizontal line in the exact middle, no gap, no border. Both show the SAME sunglass on a seamless pure WHITE surface and background (#ffffff, completely blown out, no visible horizon).
NOON: a wide sunglass in polished solid BLACK acetate, 6 mm thick rims. Two large softly rounded rectangles with one single perfectly straight top line running across both lenses and the bridge, lower corners rounder than the upper ones. Low keyhole-free saddle bridge. Straight broad black temples 9 mm tall tapering to the tips. Lenses: clear warm AMBER (honey orange-brown, #b8691c), evenly tinted and see-through.
TOP photograph: exact front view, camera at lens height, perfectly symmetrical and level. The sunglass stands open on its lens rims and temple tips, temples pointing straight back away from the camera. It is centred and its full width is 80 percent of the picture width. Left and right half are mirror images: equal lenses, equal rims, equal hinges.
BOTTOM photograph: exact side view of the same open sunglass, pure 90 degree profile, the front of the frame on the LEFT and one temple running straight to the RIGHT with its curved ear tip, whole product inside the frame, 80 percent of the picture width.
Under it only one short crisp dark shadow directly beneath, touching the product. The lens colour is natural and slightly muted, never neon: a small patch of tinted light falls on the white surface below the lenses.
Light: the sun at its highest point of the day. One hard, small, very bright source from straight above and slightly in front. Everything white is almost blown out, shadows are short, black and crisp and fall straight down. Clean neutral-warm white balance, high contrast, very fine film grain, medium format, 100mm lens, no distortion. No text, no letters, no numbers, no logo, no hallmark, no engraving, no rivets shaped like a brand, no watermark, no border, no props. No people.
```

## awning

참조: `noon/sheet.png`

### sheet

```text
The attached ref1.png is another sunglass of the same shop: repeat its two camera positions, white surface, light, shadow and the size of the product in the frame exactly, but with the new sunglass described here.
Portrait 3:4 (1086x1448). TWO separate product photographs stacked one above the other, each exactly half of the height, each a 3:2 landscape, meeting in one perfectly horizontal line in the exact middle, no gap, no border. Both show the SAME sunglass on a seamless pure WHITE surface and background (#ffffff, completely blown out, no visible horizon).
AWNING: a wide low sunglass in DARK TORTOISESHELL acetate (deep brown with small caramel flecks). Each lens is a half-moon: a flat straight top edge and a full round lower edge. Medium rims 4 mm. Slim tortoise temples. Lenses: see-through warm BROWN (#7b4a26).
TOP photograph: exact front view, camera at lens height, perfectly symmetrical and level. The sunglass stands open on its lens rims and temple tips, temples pointing straight back away from the camera. It is centred and its full width is 80 percent of the picture width. Left and right half are mirror images: equal lenses, equal rims, equal hinges.
BOTTOM photograph: exact side view of the same open sunglass, pure 90 degree profile, the front of the frame on the LEFT and one temple running straight to the RIGHT with its curved ear tip, whole product inside the frame, 80 percent of the picture width.
Under it only one short crisp dark shadow directly beneath, touching the product. The lens colour is natural and slightly muted, never neon: a small patch of tinted light falls on the white surface below the lenses.
Light: the sun at its highest point of the day. One hard, small, very bright source from straight above and slightly in front. Everything white is almost blown out, shadows are short, black and crisp and fall straight down. Clean neutral-warm white balance, high contrast, very fine film grain, medium format, 100mm lens, no distortion. No text, no letters, no numbers, no logo, no hallmark, no engraving, no rivets shaped like a brand, no watermark, no border, no props. No people.
```

## lido

참조: `noon/sheet.png`

### sheet

```text
The attached ref1.png is another sunglass of the same shop: repeat its two camera positions, white surface, light, shadow and the size of the product in the frame exactly, but with the new sunglass described here.
Portrait 3:4 (1086x1448). TWO separate product photographs stacked one above the other, each exactly half of the height, each a 3:2 landscape, meeting in one perfectly horizontal line in the exact middle, no gap, no border. Both show the SAME sunglass on a seamless pure WHITE surface and background (#ffffff, completely blown out, no visible horizon).
LIDO: a sunglass with two LARGE PERFECTLY ROUND lenses in thin polished BLACK acetate rims, 3 mm thick, small arched bridge, slim black temples. Lenses: see-through warm AMBER (#c07a2a).
TOP photograph: exact front view, camera at lens height, perfectly symmetrical and level. The sunglass stands open on its lens rims and temple tips, temples pointing straight back away from the camera. It is centred and its full width is 80 percent of the picture width. Left and right half are mirror images: equal lenses, equal rims, equal hinges.
BOTTOM photograph: exact side view of the same open sunglass, pure 90 degree profile, the front of the frame on the LEFT and one temple running straight to the RIGHT with its curved ear tip, whole product inside the frame, 80 percent of the picture width.
Under it only one short crisp dark shadow directly beneath, touching the product. The lens colour is natural and slightly muted, never neon: a small patch of tinted light falls on the white surface below the lenses.
Light: the sun at its highest point of the day. One hard, small, very bright source from straight above and slightly in front. Everything white is almost blown out, shadows are short, black and crisp and fall straight down. Clean neutral-warm white balance, high contrast, very fine film grain, medium format, 100mm lens, no distortion. No text, no letters, no numbers, no logo, no hallmark, no engraving, no rivets shaped like a brand, no watermark, no border, no props. No people.
```

## meridian

참조: `noon/sheet.png`

### sheet

```text
The attached ref1.png is another sunglass of the same shop: repeat its two camera positions, white surface, light, shadow and the size of the product in the frame exactly, but with the new sunglass described here.
Portrait 3:4 (1086x1448). TWO separate product photographs stacked one above the other, each exactly half of the height, each a 3:2 landscape, meeting in one perfectly horizontal line in the exact middle, no gap, no border. Both show the SAME sunglass on a seamless pure WHITE surface and background (#ffffff, completely blown out, no visible horizon).
MERIDIAN: a small, very light WIRE sunglass in brushed SILVER metal, wire 1.2 mm thick. Each lens is a horizontal oval. One thin curved wire bridge, two small clear nose pads on fine arms, thin straight silver temples with black tips. Lenses: see-through neutral SMOKE GREY (#6a6a6a).
TOP photograph: exact front view, camera at lens height, perfectly symmetrical and level. The sunglass stands open on its lens rims and temple tips, temples pointing straight back away from the camera. It is centred and its full width is 80 percent of the picture width. Left and right half are mirror images: equal lenses, equal rims, equal hinges.
BOTTOM photograph: exact side view of the same open sunglass, pure 90 degree profile, the front of the frame on the LEFT and one temple running straight to the RIGHT with its curved ear tip, whole product inside the frame, 80 percent of the picture width.
Under it only one short crisp dark shadow directly beneath, touching the product. The lens colour is natural and slightly muted, never neon: a small patch of tinted light falls on the white surface below the lenses.
Light: the sun at its highest point of the day. One hard, small, very bright source from straight above and slightly in front. Everything white is almost blown out, shadows are short, black and crisp and fall straight down. Clean neutral-warm white balance, high contrast, very fine film grain, medium format, 100mm lens, no distortion. No text, no letters, no numbers, no logo, no hallmark, no engraving, no rivets shaped like a brand, no watermark, no border, no props. No people.
```

## curb

참조: `noon/sheet.png`

### sheet

```text
The attached ref1.png is another sunglass of the same shop: repeat its two camera positions, white surface, light, shadow and the size of the product in the frame exactly, but with the new sunglass described here.
Portrait 3:4 (1086x1448). TWO separate product photographs stacked one above the other, each exactly half of the height, each a 3:2 landscape, meeting in one perfectly horizontal line in the exact middle, no gap, no border. Both show the SAME sunglass on a seamless pure WHITE surface and background (#ffffff, completely blown out, no visible horizon).
CURB: a chunky sunglass in TRANSLUCENT HONEY-YELLOW acetate, rims 7 mm thick with crisp flat bevelled faces. Each lens is an upright soft square. Broad honey temples 10 mm tall, light passes through the material and glows. Lenses: see-through AMBER (#b8691c).
TOP photograph: exact front view, camera at lens height, perfectly symmetrical and level. The sunglass stands open on its lens rims and temple tips, temples pointing straight back away from the camera. It is centred and its full width is 80 percent of the picture width. Left and right half are mirror images: equal lenses, equal rims, equal hinges.
BOTTOM photograph: exact side view of the same open sunglass, pure 90 degree profile, the front of the frame on the LEFT and one temple running straight to the RIGHT with its curved ear tip, whole product inside the frame, 80 percent of the picture width.
Under it only one short crisp dark shadow directly beneath, touching the product. The lens colour is natural and slightly muted, never neon: a small patch of tinted light falls on the white surface below the lenses.
Light: the sun at its highest point of the day. One hard, small, very bright source from straight above and slightly in front. Everything white is almost blown out, shadows are short, black and crisp and fall straight down. Clean neutral-warm white balance, high contrast, very fine film grain, medium format, 100mm lens, no distortion. No text, no letters, no numbers, no logo, no hallmark, no engraving, no rivets shaped like a brand, no watermark, no border, no props. No people.
```

## sill

참조: `noon/sheet.png`

### sheet

```text
The attached ref1.png is another sunglass of the same shop: repeat its two camera positions, white surface, light, shadow and the size of the product in the frame exactly, but with the new sunglass described here.
Portrait 3:4 (1086x1448). TWO separate product photographs stacked one above the other, each exactly half of the height, each a 3:2 landscape, meeting in one perfectly horizontal line in the exact middle, no gap, no border. Both show the SAME sunglass on a seamless pure WHITE surface and background (#ffffff, completely blown out, no visible horizon).
SILL: a NARROW LONG sunglass in matte BLACK acetate. Each lens is a slim horizontal rectangle about three times as wide as tall, with small rounded corners. Rims 4 mm. Straight flat black temples. Lenses: see-through dark SMOKE GREY (#4b4b4b).
TOP photograph: exact front view, camera at lens height, perfectly symmetrical and level. The sunglass stands open on its lens rims and temple tips, temples pointing straight back away from the camera. It is centred and its full width is 80 percent of the picture width. Left and right half are mirror images: equal lenses, equal rims, equal hinges.
BOTTOM photograph: exact side view of the same open sunglass, pure 90 degree profile, the front of the frame on the LEFT and one temple running straight to the RIGHT with its curved ear tip, whole product inside the frame, 80 percent of the picture width.
Under it only one short crisp dark shadow directly beneath, touching the product. The lens colour is natural and slightly muted, never neon: a small patch of tinted light falls on the white surface below the lenses.
Light: the sun at its highest point of the day. One hard, small, very bright source from straight above and slightly in front. Everything white is almost blown out, shadows are short, black and crisp and fall straight down. Clean neutral-warm white balance, high contrast, very fine film grain, medium format, 100mm lens, no distortion. No text, no letters, no numbers, no logo, no hallmark, no engraving, no rivets shaped like a brand, no watermark, no border, no props. No people.
```

## veranda

참조: `noon/sheet.png`

### sheet

```text
The attached ref1.png is another sunglass of the same shop: repeat its two camera positions, white surface, light, shadow and the size of the product in the frame exactly, but with the new sunglass described here.
Portrait 3:4 (1086x1448). TWO separate product photographs stacked one above the other, each exactly half of the height, each a 3:2 landscape, meeting in one perfectly horizontal line in the exact middle, no gap, no border. Both show the SAME sunglass on a seamless pure WHITE surface and background (#ffffff, completely blown out, no visible horizon).
VERANDA: a sunglass in polished BLACK acetate with a gentle upward sweep: each lens is a wide almond whose outer top corner lifts softly, no sharp points. Rims 5 mm at the top getting thinner below. Slim black temples. Lenses: AMBER gradient, deeper honey brown at the top and almost clear at the bottom.
TOP photograph: exact front view, camera at lens height, perfectly symmetrical and level. The sunglass stands open on its lens rims and temple tips, temples pointing straight back away from the camera. It is centred and its full width is 80 percent of the picture width. Left and right half are mirror images: equal lenses, equal rims, equal hinges.
BOTTOM photograph: exact side view of the same open sunglass, pure 90 degree profile, the front of the frame on the LEFT and one temple running straight to the RIGHT with its curved ear tip, whole product inside the frame, 80 percent of the picture width.
Under it only one short crisp dark shadow directly beneath, touching the product. The lens colour is natural and slightly muted, never neon: a small patch of tinted light falls on the white surface below the lenses.
Light: the sun at its highest point of the day. One hard, small, very bright source from straight above and slightly in front. Everything white is almost blown out, shadows are short, black and crisp and fall straight down. Clean neutral-warm white balance, high contrast, very fine film grain, medium format, 100mm lens, no distortion. No text, no letters, no numbers, no logo, no hallmark, no engraving, no rivets shaped like a brand, no watermark, no border, no props. No people.
```

## dune

참조: `lido/sheet.png`

### sheet

```text
The attached ref1.png is another sunglass of the same shop: repeat its two camera positions, white surface, light, shadow and the size of the product in the frame exactly, but with the new sunglass described here.
Portrait 3:4 (1086x1448). TWO separate product photographs stacked one above the other, each exactly half of the height, each a 3:2 landscape, meeting in one perfectly horizontal line in the exact middle, no gap, no border. Both show the SAME sunglass on a seamless pure WHITE surface and background (#ffffff, completely blown out, no visible horizon).
DUNE: a sunglass in MILKY TRANSLUCENT SAND-BEIGE acetate (#d8c3a5). NO flat top bar. The two lenses are separate soft PEBBLE shapes, a rounded trapezoid that is wider at the top and narrows gently towards the cheeks, every corner a wide curve; the top edge of each rim arches upward on its own and dips clearly down to a slim curved bridge in the middle. Rims 5 mm. Same sand-beige temples 7 mm tall. Lenses: see-through warm BROWN (#8a5a34).
TOP photograph: exact front view, camera at lens height, perfectly symmetrical and level. The sunglass stands open on its lens rims and temple tips, temples pointing straight back away from the camera. It is centred and its full width is 80 percent of the picture width. Left and right half are mirror images: equal lenses, equal rims, equal hinges.
BOTTOM photograph: exact side view of the same open sunglass, pure 90 degree profile, the front of the frame on the LEFT and one temple running straight to the RIGHT with its curved ear tip, whole product inside the frame, 80 percent of the picture width.
Under it only one short crisp dark shadow directly beneath, touching the product. The lens colour is natural and slightly muted, never neon: a small patch of tinted light falls on the white surface below the lenses.
Light: the sun at its highest point of the day. One hard, small, very bright source from straight above and slightly in front. Everything white is almost blown out, shadows are short, black and crisp and fall straight down. Clean neutral-warm white balance, high contrast, very fine film grain, medium format, 100mm lens, no distortion. No text, no letters, no numbers, no logo, no hallmark, no engraving, no rivets shaped like a brand, no watermark, no border, no props. No people.
```

## glare

참조: `noon/sheet.png`

### sheet

```text
The attached ref1.png is another sunglass of the same shop: repeat its two camera positions, white surface, light, shadow and the size of the product in the frame exactly, but with the new sunglass described here.
Portrait 3:4 (1086x1448). TWO separate product photographs stacked one above the other, each exactly half of the height, each a 3:2 landscape, meeting in one perfectly horizontal line in the exact middle, no gap, no border. Both show the SAME sunglass on a seamless pure WHITE surface and background (#ffffff, completely blown out, no visible horizon).
GLARE: a one-piece SHIELD sunglass: one single continuous curved AMBER lens (#b8691c, see-through) spanning both eyes with a small notch for the nose, rimless, softly rounded outer corners. Slim straight matte BLACK temples joined to the lens edges by two small plain black hinge blocks.
TOP photograph: exact front view, camera at lens height, perfectly symmetrical and level. The sunglass stands open on its lens rims and temple tips, temples pointing straight back away from the camera. It is centred and its full width is 80 percent of the picture width. Left and right half are mirror images: equal lenses, equal rims, equal hinges.
BOTTOM photograph: exact side view of the same open sunglass, pure 90 degree profile, the front of the frame on the LEFT and one temple running straight to the RIGHT with its curved ear tip, whole product inside the frame, 80 percent of the picture width.
Under it only one short crisp dark shadow directly beneath, touching the product. The lens colour is natural and slightly muted, never neon: a small patch of tinted light falls on the white surface below the lenses.
Light: the sun at its highest point of the day. One hard, small, very bright source from straight above and slightly in front. Everything white is almost blown out, shadows are short, black and crisp and fall straight down. Clean neutral-warm white balance, high contrast, very fine film grain, medium format, 100mm lens, no distortion. No text, no letters, no numbers, no logo, no hallmark, no engraving, no rivets shaped like a brand, no watermark, no border, no props. No people.
```

## blind

참조: `noon/sheet.png`

### sheet

```text
The attached ref1.png is another sunglass of the same shop: repeat its two camera positions, white surface, light, shadow and the size of the product in the frame exactly, but with the new sunglass described here.
Portrait 3:4 (1086x1448). TWO separate product photographs stacked one above the other, each exactly half of the height, each a 3:2 landscape, meeting in one perfectly horizontal line in the exact middle, no gap, no border. Both show the SAME sunglass on a seamless pure WHITE surface and background (#ffffff, completely blown out, no visible horizon).
BLIND: a light sunglass in thin matte BLACK metal, rims 1.5 mm thick. Each lens is a soft SIX-SIDED shape, wider than tall. Straight black wire bridge, two small clear nose pads, thin black metal temples. Lenses: see-through deep GREEN (#3f5a45).
TOP photograph: exact front view, camera at lens height, perfectly symmetrical and level. The sunglass stands open on its lens rims and temple tips, temples pointing straight back away from the camera. It is centred and its full width is 80 percent of the picture width. Left and right half are mirror images: equal lenses, equal rims, equal hinges.
BOTTOM photograph: exact side view of the same open sunglass, pure 90 degree profile, the front of the frame on the LEFT and one temple running straight to the RIGHT with its curved ear tip, whole product inside the frame, 80 percent of the picture width.
Under it only one short crisp dark shadow directly beneath, touching the product. The lens colour is natural and slightly muted, never neon: a small patch of tinted light falls on the white surface below the lenses.
Light: the sun at its highest point of the day. One hard, small, very bright source from straight above and slightly in front. Everything white is almost blown out, shadows are short, black and crisp and fall straight down. Clean neutral-warm white balance, high contrast, very fine film grain, medium format, 100mm lens, no distortion. No text, no letters, no numbers, no logo, no hallmark, no engraving, no rivets shaped like a brand, no watermark, no border, no props. No people.
```

## parasol

참조: `lido/sheet.png`

### sheet

```text
The attached ref1.png is another sunglass of the same shop: repeat its two camera positions, white surface, light, shadow and the size of the product in the frame exactly, but with the new sunglass described here.
Portrait 3:4 (1086x1448). TWO separate product photographs stacked one above the other, each exactly half of the height, each a 3:2 landscape, meeting in one perfectly horizontal line in the exact middle, no gap, no border. Both show the SAME sunglass on a seamless pure WHITE surface and background (#ffffff, completely blown out, no visible horizon).
PARASOL: an oversized sunglass in glossy solid IVORY WHITE acetate (#efe8da), rims 6 mm. NO flat top bar. Each lens is a very large OVAL-ROUND shape, a little wider than tall, almost like two big upright discs, covering brow to cheekbone; the rims are two clearly separate rings joined only by a short low curved bridge. Broad ivory temples attached at mid height. Lenses: see-through SMOKE GREY (#565656).
TOP photograph: exact front view, camera at lens height, perfectly symmetrical and level. The sunglass stands open on its lens rims and temple tips, temples pointing straight back away from the camera. It is centred and its full width is 80 percent of the picture width. Left and right half are mirror images: equal lenses, equal rims, equal hinges.
BOTTOM photograph: exact side view of the same open sunglass, pure 90 degree profile, the front of the frame on the LEFT and one temple running straight to the RIGHT with its curved ear tip, whole product inside the frame, 80 percent of the picture width.
Under it only one short crisp dark shadow directly beneath, touching the product. The lens colour is natural and slightly muted, never neon: a small patch of tinted light falls on the white surface below the lenses.
Light: the sun at its highest point of the day. One hard, small, very bright source from straight above and slightly in front. Everything white is almost blown out, shadows are short, black and crisp and fall straight down. Clean neutral-warm white balance, high contrast, very fine film grain, medium format, 100mm lens, no distortion. No text, no letters, no numbers, no logo, no hallmark, no engraving, no rivets shaped like a brand, no watermark, no border, no props. No people.
```

## shade

참조: `noon/sheet.png`

### sheet

```text
The attached ref1.png is another sunglass of the same shop: repeat its two camera positions, white surface, light, shadow and the size of the product in the frame exactly, but with the new sunglass described here.
Portrait 3:4 (1086x1448). TWO separate product photographs stacked one above the other, each exactly half of the height, each a 3:2 landscape, meeting in one perfectly horizontal line in the exact middle, no gap, no border. Both show the SAME sunglass on a seamless pure WHITE surface and background (#ffffff, completely blown out, no visible horizon).
SHADE: a sunglass in LIGHT TORTOISESHELL acetate (caramel with brown flecks). Each lens is nearly round but slightly flattened along the top, rims 4 mm. Softly curved bridge, slim tortoise temples. Lenses: see-through GREEN (#4c6650).
TOP photograph: exact front view, camera at lens height, perfectly symmetrical and level. The sunglass stands open on its lens rims and temple tips, temples pointing straight back away from the camera. It is centred and its full width is 80 percent of the picture width. Left and right half are mirror images: equal lenses, equal rims, equal hinges.
BOTTOM photograph: exact side view of the same open sunglass, pure 90 degree profile, the front of the frame on the LEFT and one temple running straight to the RIGHT with its curved ear tip, whole product inside the frame, 80 percent of the picture width.
Under it only one short crisp dark shadow directly beneath, touching the product. The lens colour is natural and slightly muted, never neon: a small patch of tinted light falls on the white surface below the lenses.
Light: the sun at its highest point of the day. One hard, small, very bright source from straight above and slightly in front. Everything white is almost blown out, shadows are short, black and crisp and fall straight down. Clean neutral-warm white balance, high contrast, very fine film grain, medium format, 100mm lens, no distortion. No text, no letters, no numbers, no logo, no hallmark, no engraving, no rivets shaped like a brand, no watermark, no border, no props. No people.
```

## hero-a

참조: `noon/sheet.png`

### wide

```text
Landscape 3:2 (1536x1024). Frontal portrait, like a passport photograph shot for a fashion campaign. WOMAN A: a fictional Korean woman in her late twenties, straight black hair in a blunt jaw-length bob with a centre parting tucked behind the ears, calm closed lips, no make-up look, wearing a plain black fine-knit crew-neck top. The person wears EXACTLY the sunglass of ref1.png (top photograph: front, bottom photograph: side): same shape, thickness, material and lens colour. NOON: a wide sunglass in polished solid BLACK acetate, 6 mm thick rims. Two large softly rounded rectangles with one single perfectly straight top line running across both lenses and the bridge, lower corners rounder than the upper ones. Low keyhole-free saddle bridge. Straight broad black temples 9 mm tall tapering to the tips. Lenses: clear warm AMBER (honey orange-brown, #b8691c), evenly tinted and see-through.
Framing: the person stands exactly in the centre. The complete head with a little wall above it and the shoulders down to the upper chest are in the picture. The centre of the sunglass is at exactly 50 percent of the width and 45 percent of the height, and the sunglass is 33 percent of the picture width. Left and right of the shoulders only empty white wall.
Directly behind the head a smooth white plaster wall in full sun, almost completely blown out (#f7f6f3), evenly bright from edge to edge. On the wall only a short crisp shadow just below the jaw and shoulders. Real skin with pores and small irregularities, not retouched, not resembling anyone famous. The head is exactly frontal and level, both ears equally visible, mouth closed, eyes dimly visible through the see-through lenses looking straight into the camera. The sunglass sits perfectly horizontal, both temples run symmetrically back to the ears, the bridge rests centred on the nose. No jewellery, no hands. Light: the sun at its highest point of the day. One hard, small, very bright source from straight above and slightly in front. Everything white is almost blown out, shadows are short, black and crisp and fall straight down. Clean neutral-warm white balance, high contrast, very fine film grain, medium format, 100mm lens, no distortion. No text, no letters, no numbers, no logo, no hallmark, no engraving, no rivets shaped like a brand, no watermark, no border, no props.
```

### tall

```text
Portrait 4:5 (1122x1402). The SAME moment as wide.png reframed as a vertical picture for a phone screen: same person, same face, same hair, same clothes, the same sunglass with identical shape and lens colour, same white wall, same light. The centre of the sunglass is at exactly 50 percent of the width and 48 percent of the height, and the sunglass is 58 percent of the picture width. The top of the head stays fully inside the frame with a little white wall above, below it neck and the beginning of the shoulders.
```

## hero-b

참조: `curb/sheet.png`, `hero-a/wide.png`

### wide

```text
ref2.png shows the previous picture of this series: repeat its wall, light, camera distance, head size, eye height and colour grading exactly, but with a different person and a different sunglass.
Landscape 3:2 (1536x1024). Frontal portrait, like a passport photograph shot for a fashion campaign. MAN B: a fictional Korean man in his early thirties, very short black hair, strong brows, clean shaven, wearing a plain heavy black cotton T-shirt. The person wears EXACTLY the sunglass of ref1.png (top photograph: front, bottom photograph: side): same shape, thickness, material and lens colour. CURB: a chunky sunglass in TRANSLUCENT HONEY-YELLOW acetate, rims 7 mm thick with crisp flat bevelled faces. Each lens is an upright soft square. Broad honey temples 10 mm tall, light passes through the material and glows. Lenses: see-through AMBER (#b8691c).
Framing: the person stands exactly in the centre. The complete head with a little wall above it and the shoulders down to the upper chest are in the picture. The centre of the sunglass is at exactly 50 percent of the width and 45 percent of the height, and the sunglass is 33 percent of the picture width. Left and right of the shoulders only empty white wall.
Directly behind the head a smooth white plaster wall in full sun, almost completely blown out (#f7f6f3), evenly bright from edge to edge. On the wall only a short crisp shadow just below the jaw and shoulders. Real skin with pores and small irregularities, not retouched, not resembling anyone famous. The head is exactly frontal and level, both ears equally visible, mouth closed, eyes dimly visible through the see-through lenses looking straight into the camera. The sunglass sits perfectly horizontal, both temples run symmetrically back to the ears, the bridge rests centred on the nose. No jewellery, no hands. Light: the sun at its highest point of the day. One hard, small, very bright source from straight above and slightly in front. Everything white is almost blown out, shadows are short, black and crisp and fall straight down. Clean neutral-warm white balance, high contrast, very fine film grain, medium format, 100mm lens, no distortion. No text, no letters, no numbers, no logo, no hallmark, no engraving, no rivets shaped like a brand, no watermark, no border, no props.
```

### tall

```text
Portrait 4:5 (1122x1402). The SAME moment as wide.png reframed as a vertical picture for a phone screen: same person, same face, same hair, same clothes, the same sunglass with identical shape and lens colour, same white wall, same light. The centre of the sunglass is at exactly 50 percent of the width and 48 percent of the height, and the sunglass is 58 percent of the picture width. The top of the head stays fully inside the frame with a little white wall above, below it neck and the beginning of the shoulders.
```

## hero-c

참조: `lido/sheet.png`, `hero-a/wide.png`

### wide

```text
ref2.png shows the previous picture of this series: repeat its wall, light, camera distance, head size, eye height and colour grading exactly, but with a different person and a different sunglass.
Landscape 3:2 (1536x1024). Frontal portrait, like a passport photograph shot for a fashion campaign. WOMAN C: a fictional Korean woman in her late fifties, silver-grey hair pulled back tightly, fine natural lines in her skin, composed and elegant, wearing a plain black high-neck top. The person wears EXACTLY the sunglass of ref1.png (top photograph: front, bottom photograph: side): same shape, thickness, material and lens colour. LIDO: a sunglass with two LARGE PERFECTLY ROUND lenses in thin polished BLACK acetate rims, 3 mm thick, small arched bridge, slim black temples. Lenses: see-through warm AMBER (#c07a2a).
Framing: the person stands exactly in the centre. The complete head with a little wall above it and the shoulders down to the upper chest are in the picture. The centre of the sunglass is at exactly 50 percent of the width and 45 percent of the height, and the sunglass is 33 percent of the picture width. Left and right of the shoulders only empty white wall.
Directly behind the head a smooth white plaster wall in full sun, almost completely blown out (#f7f6f3), evenly bright from edge to edge. On the wall only a short crisp shadow just below the jaw and shoulders. Real skin with pores and small irregularities, not retouched, not resembling anyone famous. The head is exactly frontal and level, both ears equally visible, mouth closed, eyes dimly visible through the see-through lenses looking straight into the camera. The sunglass sits perfectly horizontal, both temples run symmetrically back to the ears, the bridge rests centred on the nose. No jewellery, no hands. Light: the sun at its highest point of the day. One hard, small, very bright source from straight above and slightly in front. Everything white is almost blown out, shadows are short, black and crisp and fall straight down. Clean neutral-warm white balance, high contrast, very fine film grain, medium format, 100mm lens, no distortion. No text, no letters, no numbers, no logo, no hallmark, no engraving, no rivets shaped like a brand, no watermark, no border, no props.
```

### tall

```text
Portrait 4:5 (1122x1402). The SAME moment as wide.png reframed as a vertical picture for a phone screen: same person, same face, same hair, same clothes, the same sunglass with identical shape and lens colour, same white wall, same light. The centre of the sunglass is at exactly 50 percent of the width and 48 percent of the height, and the sunglass is 58 percent of the picture width. The top of the head stays fully inside the frame with a little white wall above, below it neck and the beginning of the shoulders.
```

## hero-d

참조: `glare/sheet.png`, `hero-a/wide.png`

### wide

```text
ref2.png shows the previous picture of this series: repeat its wall, light, camera distance, head size, eye height and colour grading exactly, but with a different person and a different sunglass.
Landscape 3:2 (1536x1024). Frontal portrait, like a passport photograph shot for a fashion campaign. MAN D: a fictional Korean man in his mid forties, slightly wavy dark hair brushed back with a little grey at the temples, short trimmed stubble, wearing a plain charcoal-black open-collar shirt. The person wears EXACTLY the sunglass of ref1.png (top photograph: front, bottom photograph: side): same shape, thickness, material and lens colour. GLARE: a one-piece SHIELD sunglass: one single continuous curved AMBER lens (#b8691c, see-through) spanning both eyes with a small notch for the nose, rimless, softly rounded outer corners. Slim straight matte BLACK temples joined to the lens edges by two small plain black hinge blocks.
Framing: the person stands exactly in the centre. The complete head with a little wall above it and the shoulders down to the upper chest are in the picture. The centre of the sunglass is at exactly 50 percent of the width and 45 percent of the height, and the sunglass is 33 percent of the picture width. Left and right of the shoulders only empty white wall.
Directly behind the head a smooth white plaster wall in full sun, almost completely blown out (#f7f6f3), evenly bright from edge to edge. On the wall only a short crisp shadow just below the jaw and shoulders. Real skin with pores and small irregularities, not retouched, not resembling anyone famous. The head is exactly frontal and level, both ears equally visible, mouth closed, eyes dimly visible through the see-through lenses looking straight into the camera. The sunglass sits perfectly horizontal, both temples run symmetrically back to the ears, the bridge rests centred on the nose. No jewellery, no hands. Light: the sun at its highest point of the day. One hard, small, very bright source from straight above and slightly in front. Everything white is almost blown out, shadows are short, black and crisp and fall straight down. Clean neutral-warm white balance, high contrast, very fine film grain, medium format, 100mm lens, no distortion. No text, no letters, no numbers, no logo, no hallmark, no engraving, no rivets shaped like a brand, no watermark, no border, no props.
```

### tall

```text
Portrait 4:5 (1122x1402). The SAME moment as wide.png reframed as a vertical picture for a phone screen: same person, same face, same hair, same clothes, the same sunglass with identical shape and lens colour, same white wall, same light. The centre of the sunglass is at exactly 50 percent of the width and 48 percent of the height, and the sunglass is 58 percent of the picture width. The top of the head stays fully inside the frame with a little white wall above, below it neck and the beginning of the shoulders.
```

## worn-1

참조: `awning/sheet.png`, `sill/sheet.png`, `hero-a/wide.png`, `hero-b/wide.png`

### pair

```text
Landscape 8:5 (1586x991). A diptych: two separate photographs side by side, each exactly half of the width, meeting at one perfectly vertical straight line in the exact centre, no gap, no border, each photograph composed for itself as a 4:5 portrait with its subject centred in its own half. ref1.png is the sunglass for the LEFT photograph and ref2.png the sunglass for the RIGHT photograph (front above, side below). ref3.png and ref4.png show the two people and the wall and light to repeat.
LEFT photograph: WOMAN A: a fictional Korean woman in her late twenties, straight black hair in a blunt jaw-length bob with a centre parting tucked behind the ears, calm closed lips, no make-up look, wearing a plain black fine-knit crew-neck top, the same person as in ref3.png, wears exactly the sunglass of ref1.png. AWNING: a wide low sunglass in DARK TORTOISESHELL acetate (deep brown with small caramel flecks). Each lens is a half-moon: a flat straight top edge and a full round lower edge. Medium rims 4 mm. Slim tortoise temples. Lenses: see-through warm BROWN (#7b4a26). Head turned about 30 degrees to the left, chin slightly raised into the sun.
RIGHT photograph: MAN B: a fictional Korean man in his early thirties, very short black hair, strong brows, clean shaven, wearing a plain heavy black cotton T-shirt, the same person as in ref4.png, wears exactly the sunglass of ref2.png. SILL: a NARROW LONG sunglass in matte BLACK acetate. Each lens is a slim horizontal rectangle about three times as wide as tall, with small rounded corners. Rims 4 mm. Straight flat black temples. Lenses: see-through dark SMOKE GREY (#4b4b4b). Exactly frontal, level, looking into the camera.
Head and shoulders, the sunglass large and sharp, about half of the width of each photograph, never covered by hair or hands. White sunlit plaster wall, almost blown out, with one short black shadow. Real skin, correct anatomy, both temples and the bridge correctly aligned. Light: the sun at its highest point of the day. One hard, small, very bright source from straight above and slightly in front. Everything white is almost blown out, shadows are short, black and crisp and fall straight down. Clean neutral-warm white balance, high contrast, very fine film grain, medium format, 100mm lens, no distortion. No text, no letters, no numbers, no logo, no hallmark, no engraving, no rivets shaped like a brand, no watermark, no border, no props.
```

## worn-2

참조: `meridian/sheet.png`, `blind/sheet.png`, `hero-c/wide.png`, `hero-d/wide.png`

### pair

```text
Landscape 8:5 (1586x991). A diptych: two separate photographs side by side, each exactly half of the width, meeting at one perfectly vertical straight line in the exact centre, no gap, no border, each photograph composed for itself as a 4:5 portrait with its subject centred in its own half. ref1.png is the sunglass for the LEFT photograph and ref2.png the sunglass for the RIGHT photograph (front above, side below). ref3.png and ref4.png show the two people and the wall and light to repeat.
LEFT photograph: WOMAN C: a fictional Korean woman in her late fifties, silver-grey hair pulled back tightly, fine natural lines in her skin, composed and elegant, wearing a plain black high-neck top, the same person as in ref3.png, wears exactly the sunglass of ref1.png. MERIDIAN: a small, very light WIRE sunglass in brushed SILVER metal, wire 1.2 mm thick. Each lens is a horizontal oval. One thin curved wire bridge, two small clear nose pads on fine arms, thin straight silver temples with black tips. Lenses: see-through neutral SMOKE GREY (#6a6a6a). Exactly frontal, level, looking into the camera.
RIGHT photograph: MAN D: a fictional Korean man in his mid forties, slightly wavy dark hair brushed back with a little grey at the temples, short trimmed stubble, wearing a plain charcoal-black open-collar shirt, the same person as in ref4.png, wears exactly the sunglass of ref2.png. BLIND: a light sunglass in thin matte BLACK metal, rims 1.5 mm thick. Each lens is a soft SIX-SIDED shape, wider than tall. Straight black wire bridge, two small clear nose pads, thin black metal temples. Lenses: see-through deep GREEN (#3f5a45). Pure side profile facing left, the temple runs straight and level to the ear.
Head and shoulders, the sunglass large and sharp, about half of the width of each photograph, never covered by hair or hands. White sunlit plaster wall, almost blown out, with one short black shadow. Real skin, correct anatomy, both temples and the bridge correctly aligned. Light: the sun at its highest point of the day. One hard, small, very bright source from straight above and slightly in front. Everything white is almost blown out, shadows are short, black and crisp and fall straight down. Clean neutral-warm white balance, high contrast, very fine film grain, medium format, 100mm lens, no distortion. No text, no letters, no numbers, no logo, no hallmark, no engraving, no rivets shaped like a brand, no watermark, no border, no props.
```

## worn-3

참조: `veranda/sheet.png`, `dune/sheet.png`, `hero-a/wide.png`, `hero-b/wide.png`

### pair

```text
Landscape 8:5 (1586x991). A diptych: two separate photographs side by side, each exactly half of the width, meeting at one perfectly vertical straight line in the exact centre, no gap, no border, each photograph composed for itself as a 4:5 portrait with its subject centred in its own half. ref1.png is the sunglass for the LEFT photograph and ref2.png the sunglass for the RIGHT photograph (front above, side below). ref3.png and ref4.png show the two people and the wall and light to repeat.
LEFT photograph: WOMAN A: a fictional Korean woman in her late twenties, straight black hair in a blunt jaw-length bob with a centre parting tucked behind the ears, calm closed lips, no make-up look, wearing a plain black fine-knit crew-neck top, the same person as in ref3.png, wears exactly the sunglass of ref1.png. VERANDA: a sunglass in polished BLACK acetate with a gentle upward sweep: each lens is a wide almond whose outer top corner lifts softly, no sharp points. Rims 5 mm at the top getting thinner below. Slim black temples. Lenses: AMBER gradient, deeper honey brown at the top and almost clear at the bottom. Exactly frontal, level, looking into the camera.
RIGHT photograph: MAN B: a fictional Korean man in his early thirties, very short black hair, strong brows, clean shaven, wearing a plain heavy black cotton T-shirt, the same person as in ref4.png, wears exactly the sunglass of ref2.png. DUNE: a sunglass in MILKY TRANSLUCENT SAND-BEIGE acetate (#d8c3a5). NO flat top bar. The two lenses are separate soft PEBBLE shapes, a rounded trapezoid that is wider at the top and narrows gently towards the cheeks, every corner a wide curve; the top edge of each rim arches upward on its own and dips clearly down to a slim curved bridge in the middle. Rims 5 mm. Same sand-beige temples 7 mm tall. Lenses: see-through warm BROWN (#8a5a34). Three-quarter view turned slightly to the right, chin lowered a little.
Head and shoulders, the sunglass large and sharp, about half of the width of each photograph, never covered by hair or hands. White sunlit plaster wall, almost blown out, with one short black shadow. Real skin, correct anatomy, both temples and the bridge correctly aligned. Light: the sun at its highest point of the day. One hard, small, very bright source from straight above and slightly in front. Everything white is almost blown out, shadows are short, black and crisp and fall straight down. Clean neutral-warm white balance, high contrast, very fine film grain, medium format, 100mm lens, no distortion. No text, no letters, no numbers, no logo, no hallmark, no engraving, no rivets shaped like a brand, no watermark, no border, no props.
```

## worn-4

참조: `parasol/sheet.png`, `shade/sheet.png`, `hero-c/wide.png`, `hero-d/wide.png`

### pair

```text
Landscape 8:5 (1586x991). A diptych: two separate photographs side by side, each exactly half of the width, meeting at one perfectly vertical straight line in the exact centre, no gap, no border, each photograph composed for itself as a 4:5 portrait with its subject centred in its own half. ref1.png is the sunglass for the LEFT photograph and ref2.png the sunglass for the RIGHT photograph (front above, side below). ref3.png and ref4.png show the two people and the wall and light to repeat.
LEFT photograph: WOMAN C: a fictional Korean woman in her late fifties, silver-grey hair pulled back tightly, fine natural lines in her skin, composed and elegant, wearing a plain black high-neck top, the same person as in ref3.png, wears exactly the sunglass of ref1.png. PARASOL: an oversized sunglass in glossy solid IVORY WHITE acetate (#efe8da), rims 6 mm. NO flat top bar. Each lens is a very large OVAL-ROUND shape, a little wider than tall, almost like two big upright discs, covering brow to cheekbone; the rims are two clearly separate rings joined only by a short low curved bridge. Broad ivory temples attached at mid height. Lenses: see-through SMOKE GREY (#565656). Head turned about 30 degrees to the left, chin slightly raised into the sun.
RIGHT photograph: MAN D: a fictional Korean man in his mid forties, slightly wavy dark hair brushed back with a little grey at the temples, short trimmed stubble, wearing a plain charcoal-black open-collar shirt, the same person as in ref4.png, wears exactly the sunglass of ref2.png. SHADE: a sunglass in LIGHT TORTOISESHELL acetate (caramel with brown flecks). Each lens is nearly round but slightly flattened along the top, rims 4 mm. Softly curved bridge, slim tortoise temples. Lenses: see-through GREEN (#4c6650). Exactly frontal, level, looking into the camera.
Head and shoulders, the sunglass large and sharp, about half of the width of each photograph, never covered by hair or hands. White sunlit plaster wall, almost blown out, with one short black shadow. Real skin, correct anatomy, both temples and the bridge correctly aligned. Light: the sun at its highest point of the day. One hard, small, very bright source from straight above and slightly in front. Everything white is almost blown out, shadows are short, black and crisp and fall straight down. Clean neutral-warm white balance, high contrast, very fine film grain, medium format, 100mm lens, no distortion. No text, no letters, no numbers, no logo, no hallmark, no engraving, no rivets shaped like a brand, no watermark, no border, no props.
```

## views

### sea

```text
Landscape 16:9 (1672x941). The view of a person standing at noon on a white concrete seaside promenade: a low white wall, a calm pale turquoise sea, a sharp horizon at 45 percent of the height, a cloudless light blue sky, one white parasol with a short black shadow on the right. Everything very bright, slightly overexposed, natural colours of a real photograph. Nobody in the picture. Light: the sun at its highest point of the day. One hard, small, very bright source from straight above and slightly in front. Everything white is almost blown out, shadows are short, black and crisp and fall straight down. Clean neutral-warm white balance, high contrast, very fine film grain, medium format, 100mm lens, no distortion. No text, no letters, no numbers, no logo, no hallmark, no engraving, no rivets shaped like a brand, no watermark, no border.
```

### street

```text
Landscape 16:9 (1672x941). The view of a person standing at noon in a quiet small street of plain modern Korean low-rise houses with white and pale concrete walls, a green persimmon tree over a wall, a striped awning, a light asphalt road leading straight ahead, blue sky, short black shadows straight beneath everything. Very bright, slightly overexposed, natural colours of a real photograph. No people, no vehicles, no signs, no licence plates. Light: the sun at its highest point of the day. One hard, small, very bright source from straight above and slightly in front. Everything white is almost blown out, shadows are short, black and crisp and fall straight down. Clean neutral-warm white balance, high contrast, very fine film grain, medium format, 100mm lens, no distortion. No text, no letters, no numbers, no logo, no hallmark, no engraving, no rivets shaped like a brand, no watermark, no border.
```

## still

참조: `noon/sheet.png`, `curb/sheet.png`, `lido/sheet.png`, `awning/sheet.png`

### one

```text
Landscape 8:5 (1586x991). A diptych: two separate photographs side by side, each exactly half of the width, meeting at one perfectly vertical straight line in the exact centre, no gap, no border, each photograph composed for itself as a 4:5 portrait with its subject centred in its own half. Quiet still-life photographs seen from directly above on a white plaster surface in blinding noon sun.
LEFT photograph: exactly the black sunglass with amber lenses of ref1.png, folded, lies on the white surface; its shadow is short and black and the lenses throw two glowing amber patches of light.
RIGHT photograph: exactly the translucent honey sunglass of ref2.png, open, lies upside down next to the edge of a white plaster step; the honey material throws a warm glowing coloured shadow.
Light: the sun at its highest point of the day. One hard, small, very bright source from straight above and slightly in front. Everything white is almost blown out, shadows are short, black and crisp and fall straight down. Clean neutral-warm white balance, high contrast, very fine film grain, medium format, 100mm lens, no distortion. No text, no letters, no numbers, no logo, no hallmark, no engraving, no rivets shaped like a brand, no watermark, no border, no props.
```

### two

```text
Landscape 8:5 (1586x991). A diptych: two separate photographs side by side, each exactly half of the width, meeting at one perfectly vertical straight line in the exact centre, no gap, no border, each photograph composed for itself as a 4:5 portrait with its subject centred in its own half. Quiet still-life photographs seen from directly above on a white plaster surface in blinding noon sun.
LEFT photograph: exactly the round black sunglass of ref3.png, open, stands on its lenses on a folded white cotton cloth, short black shadow with two round amber light spots.
RIGHT photograph: exactly the tortoiseshell sunglass of ref4.png, folded, lies half inside a plain soft black leather slip case without any mark, on the white plaster surface, short black shadow.
Light: the sun at its highest point of the day. One hard, small, very bright source from straight above and slightly in front. Everything white is almost blown out, shadows are short, black and crisp and fall straight down. Clean neutral-warm white balance, high contrast, very fine film grain, medium format, 100mm lens, no distortion. No text, no letters, no numbers, no logo, no hallmark, no engraving, no rivets shaped like a brand, no watermark, no border, no props.
```

## store

참조: `hero-a/wide.png`, `noon/sheet.png`

### room

```text
Landscape 3:2 (1536x1024). The small sunglass shop of the same brand at noon, photographed straight on. White plaster walls, a pale concrete floor, one long built-in white plaster shelf at eye height with ten different open sunglasses standing in one straight line with generous space (black, honey, tortoise, ivory, wire), a tall plain round mirror without frame, one simple black stool. A skylight throws one hard bright rectangle of sun on wall and floor. Calm, real, architectural photography, nobody in the picture. Light: the sun at its highest point of the day. One hard, small, very bright source from straight above and slightly in front. Everything white is almost blown out, shadows are short, black and crisp and fall straight down. Clean neutral-warm white balance, high contrast, very fine film grain, medium format, 100mm lens, no distortion. No text, no letters, no numbers, no logo, no hallmark, no engraving, no rivets shaped like a brand, no watermark, no border.
```
