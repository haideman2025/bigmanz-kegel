import 'dotenv/config';
import mysql from 'mysql2/promise';
import fs from 'fs';

// Load CDN URL mapping from new-inline-cdn-urls.txt
const urlLines = fs.readFileSync('/home/ubuntu/new-inline-cdn-urls.txt', 'utf-8').trim().split('\n');
const urlMap = new Map();
for (const line of urlLines) {
  const [filename, url] = line.split('|');
  // filename format: lesson-id_hero.png or lesson-id_section.png
  urlMap.set(filename, url);
}
console.log(`Loaded ${urlMap.size} CDN URLs`);

// Connect to database
const conn = await mysql.createConnection(process.env.DATABASE_URL);

// Get all lessons that DON'T already have images (the new ones)
const [lessons] = await conn.execute(
  'SELECT id, contentVi, imageUrl FROM academy_lessons'
);
console.log(`Found ${lessons.length} total lessons`);

let heroUpdated = 0;
let inlineUpdated = 0;

for (const lesson of lessons) {
  const lessonId = lesson.id;
  let content = lesson.contentVi || '';
  
  // Find hero image for this lesson
  const heroKey = `${lessonId}_hero.png`;
  const heroUrl = urlMap.get(heroKey);
  
  // Find section image for this lesson
  const sectionKey = `${lessonId}_section.png`;
  const sectionUrl = urlMap.get(sectionKey);
  
  let needsUpdate = false;
  
  // Update hero image if exists and lesson doesn't have one
  if (heroUrl && !lesson.imageUrl) {
    await conn.execute(
      'UPDATE academy_lessons SET imageUrl = ? WHERE id = ?',
      [heroUrl, lessonId]
    );
    heroUpdated++;
    console.log(`  ${lessonId}: hero image set`);
  }
  
  // Embed section image inline if exists and content doesn't already have inline images
  if (sectionUrl && !content.includes('![')) {
    // Insert image after the first ## heading's first paragraph
    const parts = content.split(/(##\s+[^\n]+)/);
    
    if (parts.length > 1) {
      // Has ## headings - insert image after first heading's first paragraph
      let newContent = '';
      let imageInserted = false;
      
      for (let i = 0; i < parts.length; i++) {
        const part = parts[i];
        
        if (part.match(/^##\s+/) && !imageInserted) {
          newContent += part;
          
          // Get the content after this heading
          const nextPart = parts[i + 1] || '';
          const paragraphs = nextPart.split(/\n\n/);
          
          if (paragraphs.length > 0) {
            // Insert image after first paragraph
            newContent += '\n\n' + paragraphs[0];
            newContent += `\n\n![${lessonId}](${sectionUrl})\n\n`;
            newContent += paragraphs.slice(1).join('\n\n');
            i++; // Skip next part
          }
          imageInserted = true;
        } else {
          newContent += part;
        }
      }
      
      content = newContent;
    } else {
      // No ## headings - split by paragraphs and insert after first substantial one
      const paragraphs = content.split(/\n\n+/).filter(p => p.trim());
      if (paragraphs.length > 1) {
        content = paragraphs[0] + '\n\n' + 
                  `![${lessonId}](${sectionUrl})\n\n` + 
                  paragraphs.slice(1).join('\n\n');
      } else {
        content = content + `\n\n![${lessonId}](${sectionUrl})\n\n`;
      }
    }
    
    // Update content in database
    await conn.execute(
      'UPDATE academy_lessons SET contentVi = ? WHERE id = ?',
      [content, lessonId]
    );
    inlineUpdated++;
    console.log(`  ${lessonId}: inline image embedded`);
    needsUpdate = true;
  }
}

console.log(`\nResults:`);
console.log(`  Hero images set: ${heroUpdated}`);
console.log(`  Inline images embedded: ${inlineUpdated}`);
await conn.end();
