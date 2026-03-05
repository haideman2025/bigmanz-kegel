import mysql from "mysql2/promise";

const lessonImages = {
  "body-kegel-basic-1": "https://d2xsxph8kpxj0f.cloudfront.net/310519663384433292/9q6sMPn4hVotLCbp8FdcTT/body-kegel-basic-1_517effd3.png",
  "body-kegel-basic-2": "https://d2xsxph8kpxj0f.cloudfront.net/310519663384433292/9q6sMPn4hVotLCbp8FdcTT/body-kegel-basic-2_d1e9babd.png",
  "body-kegel-basic-3": "https://d2xsxph8kpxj0f.cloudfront.net/310519663384433292/9q6sMPn4hVotLCbp8FdcTT/body-kegel-basic-3_c86a9045.png",
  "body-kegel-basic-4": "https://d2xsxph8kpxj0f.cloudfront.net/310519663384433292/9q6sMPn4hVotLCbp8FdcTT/body-kegel-basic-4_0569d95b.png",
  "body-kegel-basic-5": "https://d2xsxph8kpxj0f.cloudfront.net/310519663384433292/9q6sMPn4hVotLCbp8FdcTT/body-kegel-basic-5_1fc838b5.png",
  "body-kegel-basic-6": "https://d2xsxph8kpxj0f.cloudfront.net/310519663384433292/9q6sMPn4hVotLCbp8FdcTT/body-kegel-basic-6_74819405.png",
  "body-kegel-basic-7": "https://d2xsxph8kpxj0f.cloudfront.net/310519663384433292/9q6sMPn4hVotLCbp8FdcTT/body-kegel-basic-7_a551e670.png",
  "mind-eq-1": "https://d2xsxph8kpxj0f.cloudfront.net/310519663384433292/9q6sMPn4hVotLCbp8FdcTT/mind-eq-1_c9749dbf.png",
  "mind-eq-2": "https://d2xsxph8kpxj0f.cloudfront.net/310519663384433292/9q6sMPn4hVotLCbp8FdcTT/mind-eq-2_d1f90cd9.png",
  "mind-eq-3": "https://d2xsxph8kpxj0f.cloudfront.net/310519663384433292/9q6sMPn4hVotLCbp8FdcTT/mind-eq-3_6b89c6b2.png",
  "mind-eq-4": "https://d2xsxph8kpxj0f.cloudfront.net/310519663384433292/9q6sMPn4hVotLCbp8FdcTT/mind-eq-4_924b5e1f.png",
  "mind-eq-5": "https://d2xsxph8kpxj0f.cloudfront.net/310519663384433292/9q6sMPn4hVotLCbp8FdcTT/mind-eq-5_4d544583.png",
  "mind-eq-6": "https://d2xsxph8kpxj0f.cloudfront.net/310519663384433292/9q6sMPn4hVotLCbp8FdcTT/mind-eq-6_4732aec1.png",
  "mind-eq-7": "https://d2xsxph8kpxj0f.cloudfront.net/310519663384433292/9q6sMPn4hVotLCbp8FdcTT/mind-eq-7_43ec3b25.png",
  "knowledge-skills-1": "https://d2xsxph8kpxj0f.cloudfront.net/310519663384433292/9q6sMPn4hVotLCbp8FdcTT/knowledge-skills-1_fcfe5c80.png",
  "knowledge-skills-2": "https://d2xsxph8kpxj0f.cloudfront.net/310519663384433292/9q6sMPn4hVotLCbp8FdcTT/knowledge-skills-2_18ffec10.png",
  "knowledge-skills-3": "https://d2xsxph8kpxj0f.cloudfront.net/310519663384433292/9q6sMPn4hVotLCbp8FdcTT/knowledge-skills-3_d0e21967.png",
  "energy-basics-1": "https://d2xsxph8kpxj0f.cloudfront.net/310519663384433292/9q6sMPn4hVotLCbp8FdcTT/energy-basics-1_79929793.png",
  "energy-basics-2": "https://d2xsxph8kpxj0f.cloudfront.net/310519663384433292/9q6sMPn4hVotLCbp8FdcTT/energy-basics-2_84d5a94f.png",
  "energy-basics-3": "https://d2xsxph8kpxj0f.cloudfront.net/310519663384433292/9q6sMPn4hVotLCbp8FdcTT/energy-basics-3_79cfd3ac.png",
  "lifestyle-presence-1": "https://d2xsxph8kpxj0f.cloudfront.net/310519663384433292/9q6sMPn4hVotLCbp8FdcTT/lifestyle-presence-1_6a5aaf16.png",
  "lifestyle-presence-2": "https://d2xsxph8kpxj0f.cloudfront.net/310519663384433292/9q6sMPn4hVotLCbp8FdcTT/lifestyle-presence-2_8ca00b4f.png",
  "lifestyle-presence-3": "https://d2xsxph8kpxj0f.cloudfront.net/310519663384433292/9q6sMPn4hVotLCbp8FdcTT/lifestyle-presence-3_7d41de93.png",
};

async function main() {
  const conn = await mysql.createConnection(process.env.DATABASE_URL);
  
  let updated = 0;
  for (const [lessonId, imageUrl] of Object.entries(lessonImages)) {
    const [result] = await conn.execute(
      "UPDATE academy_lessons SET imageUrl = ? WHERE id = ?",
      [imageUrl, lessonId]
    );
    if (result.affectedRows > 0) {
      updated++;
      console.log(`Updated: ${lessonId}`);
    } else {
      console.log(`NOT FOUND: ${lessonId}`);
    }
  }
  
  console.log(`\nTotal updated: ${updated}/${Object.keys(lessonImages).length}`);
  await conn.end();
}

main().catch(console.error);
