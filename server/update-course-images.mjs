/**
 * Update course cover images in database
 * Run: node server/update-course-images.mjs
 */
import 'dotenv/config';
import { drizzle } from 'drizzle-orm/mysql2';
import { sql } from 'drizzle-orm';

const db = drizzle(process.env.DATABASE_URL);

const courseImages = {
  'body-kegel-basic': 'https://d2xsxph8kpxj0f.cloudfront.net/310519663384433292/9q6sMPn4hVotLCbp8FdcTT/0_zTJuaQAEr9erdxZm8bH8vM_1772704886416_na1fn_L2hvbWUvdWJ1bnR1L2JvZHkta2VnZWwtYmFzaWM_07a4a6e8.png',
  'body-kegel-advanced': 'https://d2xsxph8kpxj0f.cloudfront.net/310519663384433292/9q6sMPn4hVotLCbp8FdcTT/1_oAK6kYDpWIknjMu9UptbCB_1772704874557_na1fn_L2hvbWUvdWJ1bnR1L2JvZHkta2VnZWwtYWR2YW5jZWQ_1cfeeda4.png',
  'body-fitness': 'https://d2xsxph8kpxj0f.cloudfront.net/310519663384433292/9q6sMPn4hVotLCbp8FdcTT/2_mm1C9Juvz3Zw8SUqHXZUe7_1772704879093_na1fn_L2hvbWUvdWJ1bnR1L2JvZHlfc2V4dWFsX2ZpdG5lc3M_9fb46e81.png',
  'mind-eq': 'https://d2xsxph8kpxj0f.cloudfront.net/310519663384433292/9q6sMPn4hVotLCbp8FdcTT/3_2DBZR4CMvU9fzTRWqt8MJ7_1772704880466_na1fn_L2hvbWUvdWJ1bnR1L21pbmQtZW1vdGlvbmFsLWludGVsbGlnZW5jZQ_ff424b1d.png',
  'mind-sexual-psychology': 'https://d2xsxph8kpxj0f.cloudfront.net/310519663384433292/9q6sMPn4hVotLCbp8FdcTT/4_QggO4l0LyZZHxtHLHVPssm_1772704907921_na1fn_L2hvbWUvdWJ1bnR1L3NleHVhbF9wc3ljaG9sb2d5X2NvdmVy_69600211.png',
  'mind-connection': 'https://d2xsxph8kpxj0f.cloudfront.net/310519663384433292/9q6sMPn4hVotLCbp8FdcTT/5_ssxxvODaEE9aZLt1jFzqE6_1772704928775_na1fn_L2hvbWUvdWJ1bnR1L2tldC1ub2ktc2F1_4891fedf.png',
  'knowledge-anatomy': 'https://d2xsxph8kpxj0f.cloudfront.net/310519663384433292/9q6sMPn4hVotLCbp8FdcTT/6_9dSKlV6ZFgbam057T4F90K_1772704880459_na1fn_L2hvbWUvdWJ1bnR1L2dpYWktcGhhdS1zaW5oLWx5LW5hbQ_ddf34367.png',
  'knowledge-skills': 'https://d2xsxph8kpxj0f.cloudfront.net/310519663384433292/9q6sMPn4hVotLCbp8FdcTT/7_d8eUh47YLcq5vY3WqzNelX_1772704915419_na1fn_L2hvbWUvdWJ1bnR1L2tub3dsZWRnZS1pbnRpbWF0ZS1za2lsbHM_87e1c0fc.png',
  'knowledge-reproductive': 'https://d2xsxph8kpxj0f.cloudfront.net/310519663384433292/9q6sMPn4hVotLCbp8FdcTT/8_H3MRsAlh0PGCnpmGBXOcyu_1772704876998_na1fn_L2hvbWUvdWJ1bnR1L2tub3dsZWRnZS1yZXByb2R1Y3RpdmUtaGVhbHRo_428dc71c.png',
  'energy-basics': 'https://d2xsxph8kpxj0f.cloudfront.net/310519663384433292/9q6sMPn4hVotLCbp8FdcTT/9_5PyM6cNJGQ5CZ7QnLv7dpj_1772704900468_na1fn_L2hvbWUvdWJ1bnR1L3NleHVhbF9lbmVyZ3lfMTAx_61ba09e5.png',
  'energy-retention': 'https://d2xsxph8kpxj0f.cloudfront.net/310519663384433292/9q6sMPn4hVotLCbp8FdcTT/10_n2Vhr5uyPGsPrwm8H8Jjy0_1772704916043_na1fn_L2hvbWUvdWJ1bnR1L2tpZW0tc29hdC14dWF0LXRpbmg_a3bd26dd.png',
  'energy-meditation': 'https://d2xsxph8kpxj0f.cloudfront.net/310519663384433292/9q6sMPn4hVotLCbp8FdcTT/11_zHVYTtx1zhSoQw89IovBHg_1772704881102_na1fn_L2hvbWUvdWJ1bnR1L2VuZXJneS1zZXh1YWwtbWVkaXRhdGlvbg_613ee99f.png',
  'lifestyle-presence': 'https://d2xsxph8kpxj0f.cloudfront.net/310519663384433292/9q6sMPn4hVotLCbp8FdcTT/12_3arJCCF9xmZprVveEnnjT3_1772704883187_na1fn_L2hvbWUvdWJ1bnR1L3Bob25nX3RoYWlfZGFuX29uZ19jb3Zlcg_bba11592.png',
  'lifestyle-attraction': 'https://d2xsxph8kpxj0f.cloudfront.net/310519663384433292/9q6sMPn4hVotLCbp8FdcTT/13_xKJzTwkPL8F8pZ9Bxt6LEM_1772704878770_na1fn_L2hvbWUvdWJ1bnR1L2xpZmVzdHlsZS1hcnQtb2YtYXR0cmFjdGlvbg_a03494db.png',
  'lifestyle-optimize': 'https://d2xsxph8kpxj0f.cloudfront.net/310519663384433292/9q6sMPn4hVotLCbp8FdcTT/14_CqePTz6vJ7HgHPghOJQlQA_1772704898740_na1fn_L2hvbWUvdWJ1bnR1L2xpZmVzdHlsZS1vcHRpbWl6ZWQtbGlmZXN0eWxl_81397b51.png',
};

async function updateImages() {
  console.log('🖼️ Updating course cover images...');
  for (const [courseId, imageUrl] of Object.entries(courseImages)) {
    await db.execute(sql`UPDATE academy_courses SET imageUrl = ${imageUrl} WHERE id = ${courseId}`);
    console.log(`✅ ${courseId}`);
  }
  console.log('🎉 All 15 course images updated!');
  process.exit(0);
}

updateImages().catch(e => { console.error(e); process.exit(1); });
