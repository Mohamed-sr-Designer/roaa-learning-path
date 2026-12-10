# Graphico Studio — Roaa Mohamed's Learning Path

A copy of the Osolutions learning-path site, cut down to two pages and re-skinned in the
Graphico Studio brand (the SOIC pitch look):

- **Roaa's path**: junior to mid-level in four months across 3D, UI/UX, Photoshop design and
  creative direction. 17 stages, 29 free courses, about 157 hours (around 9 hours a week).
- **Library**: the two-question course finder plus all the free videos, with filters.

Every course also has an **Arabic option** (`AR_OPTIONS` in `data.js`): 85 videos from Egyptian and Arab
creators, switched on with the English / بالعربي toggle. The library includes them too.

The 3D part starts with **Badr Diab's "Blender Unlocked"** (Arabic, 10 episodes) and then his
physics episodes from "VFX & CGI Like a Pro" (episodes 18 to 22). Both are also in the library.

## Run it

```bash
npx -y serve -l 4710 roaa-learning-path
```

## Edit

All content is in `assets/js/data.js`:
- Roaa's stages: `HEROES[0].path` (each stage lists course ids, in order)
- Badr Diab courses: `RD_MISSIONS`
- Start date: `PROGRAM.startDate`

Progress is saved in the browser (`localStorage`, key `graphico-roaa-progress-v1`).
Brand: night `#0A0A14`, lime `#D8FF3E`, pink `#FF3D8B`, purple `#7B2FF7`; Archivo condensed
for headings, Alexandria for the Arabic lines.
