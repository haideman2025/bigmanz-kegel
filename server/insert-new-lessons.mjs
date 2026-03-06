import 'dotenv/config';
import mysql from 'mysql2/promise';
import fs from 'fs';

const conn = await mysql.createConnection(process.env.DATABASE_URL);

// Read the generated lesson content
const data = JSON.parse(fs.readFileSync('/home/ubuntu/generate_lesson_content.json', 'utf-8'));
const lessons = data.results;

console.log(`Total lessons to insert: ${lessons.length}`);

let inserted = 0;
let skipped = 0;
let errors = 0;

for (const item of lessons) {
  const o = item.output;
  if (!o || !o.course_id || !o.day_number || !o.content_vi) {
    console.log(`⚠️ Skipping invalid entry: ${item.input?.substring(0, 80)}`);
    skipped++;
    continue;
  }

  const lessonId = `${o.course_id}-${o.day_number}`;
  const titleVi = o.title_vi || '';
  const titleEn = o.title_en || '';
  const contentVi = o.content_vi || '';
  const exerciseType = ['read', 'practice', 'reflect', 'challenge'].includes(o.exercise_type) 
    ? o.exercise_type : 'read';
  const readTime = o.read_time_minutes || 5;
  const practiceInstructions = o.practice_instructions || null;
  const xpReward = exerciseType === 'practice' ? 75 : exerciseType === 'challenge' ? 100 : 50;

  try {
    // Check if lesson already exists
    const [existing] = await conn.execute(
      'SELECT id FROM academy_lessons WHERE id = ?',
      [lessonId]
    );

    if (existing.length > 0) {
      console.log(`⏭️ Already exists: ${lessonId} (${titleVi})`);
      skipped++;
      continue;
    }

    await conn.execute(
      `INSERT INTO academy_lessons (id, courseId, dayNumber, titleVi, titleEn, contentVi, readTimeMinutes, xpReward, exerciseType, practiceInstructions)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [lessonId, o.course_id, o.day_number, titleVi, titleEn, contentVi, readTime, xpReward, exerciseType, practiceInstructions]
    );

    inserted++;
    console.log(`✅ Inserted: ${lessonId} (${titleVi})`);
  } catch (err) {
    console.log(`❌ Error inserting ${lessonId}: ${err.message}`);
    errors++;
  }
}

console.log(`\n=== Summary ===`);
console.log(`Inserted: ${inserted}`);
console.log(`Skipped: ${skipped}`);
console.log(`Errors: ${errors}`);

await conn.end();
