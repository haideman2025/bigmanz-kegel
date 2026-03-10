import mysql from 'mysql2/promise';
const conn = await mysql.createConnection(process.env.DATABASE_URL);

// Map challenge → image URL for overview (day 0) guides
const stepImages = {
  'cold-shower-21': 'https://d2xsxph8kpxj0f.cloudfront.net/310519663384433292/9q6sMPn4hVotLCbp8FdcTT/cold-shower-steps-9KYHjXE8RDLTH7ye3wkqm3.webp',
  'meditation-21': 'https://d2xsxph8kpxj0f.cloudfront.net/310519663384433292/9q6sMPn4hVotLCbp8FdcTT/meditation-steps-3hFz3VbLKhxinjFzfsBf2A.webp',
  'exercise-21': 'https://d2xsxph8kpxj0f.cloudfront.net/310519663384433292/9q6sMPn4hVotLCbp8FdcTT/exercise-steps-keD97dPUvWMGHeUcsMhiSn.webp',
  'nofap-21': 'https://d2xsxph8kpxj0f.cloudfront.net/310519663384433292/9q6sMPn4hVotLCbp8FdcTT/nofap-urge-surfing-VjTQwBmb23XvTE9saXe47p.webp',
  'reading-21': 'https://d2xsxph8kpxj0f.cloudfront.net/310519663384433292/9q6sMPn4hVotLCbp8FdcTT/reading-method-NvZ8vqMmSdTehvfo5ixUXB.webp',
  'gratitude-21': 'https://d2xsxph8kpxj0f.cloudfront.net/310519663384433292/9q6sMPn4hVotLCbp8FdcTT/gratitude-journal-5G75SpSyrF33CvVVkLxPow.webp',
  'early-rise-21': 'https://d2xsxph8kpxj0f.cloudfront.net/310519663384433292/9q6sMPn4hVotLCbp8FdcTT/morning-routine-Yo8NoF9yDJChe4ckjxosqm.webp',
  'no-sugar-21': 'https://d2xsxph8kpxj0f.cloudfront.net/310519663384433292/9q6sMPn4hVotLCbp8FdcTT/no-sugar-alternatives-SHf74EBazhgn5ExeGqpdwv.webp',
  'social-21': 'https://d2xsxph8kpxj0f.cloudfront.net/310519663384433292/9q6sMPn4hVotLCbp8FdcTT/social-skills-5DKDRmnH8M7mb6hSn298Y7.webp',
  'digital-detox-21': 'https://d2xsxph8kpxj0f.cloudfront.net/310519663384433292/9q6sMPn4hVotLCbp8FdcTT/digital-detox-plan-bGavkbr49dCubVMv9eX9Hn.webp',
};

// Additional images for specific days
const dayImages = {
  'meditation-21': { 3: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663384433292/9q6sMPn4hVotLCbp8FdcTT/breathing-4-7-8-P7oWeksmtJxjQNBp7AoXHx.webp' },
  'early-rise-21': { 3: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663384433292/9q6sMPn4hVotLCbp8FdcTT/early-rise-sleep-hygiene-YjaViNuYkVM9iDsfwiKovh.webp' },
};

// Update overview guides (day 0) with step images
for (const [cid, url] of Object.entries(stepImages)) {
  const [result] = await conn.query(
    `UPDATE challenge_guides SET imageUrl = ? WHERE challengeId = ? AND dayNumber = 0`,
    [url, cid]
  );
  console.log(`Updated ${cid} overview: ${result.affectedRows} rows`);
}

// Update specific day images
for (const [cid, days] of Object.entries(dayImages)) {
  for (const [day, url] of Object.entries(days)) {
    const [result] = await conn.query(
      `UPDATE challenge_guides SET imageUrl = ? WHERE challengeId = ? AND dayNumber = ?`,
      [url, cid, parseInt(day)]
    );
    console.log(`Updated ${cid} day ${day}: ${result.affectedRows} rows`);
  }
}

// Also update key milestone days (day 1, 7, 14, 21) with the challenge cover image
const [challenges] = await conn.query(`SELECT id, imageUrl FROM challenges WHERE imageUrl IS NOT NULL AND imageUrl != ''`);
for (const ch of challenges) {
  for (const day of [1, 7, 14, 21]) {
    await conn.query(
      `UPDATE challenge_guides SET imageUrl = COALESCE(NULLIF(imageUrl, ''), ?) WHERE challengeId = ? AND dayNumber = ? AND (imageUrl IS NULL OR imageUrl = '')`,
      [ch.imageUrl, ch.id, day]
    );
  }
  console.log(`Updated ${ch.id} milestone days with cover image`);
}

await conn.end();
console.log('Step images seeded!');
