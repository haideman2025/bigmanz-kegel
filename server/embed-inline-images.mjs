import 'dotenv/config';
import mysql from 'mysql2/promise';
import fs from 'fs';

// Load CDN URL mapping
const urlLines = fs.readFileSync('/home/ubuntu/inline-cdn-urls.txt', 'utf-8').trim().split('\n');
const urlMap = new Map();
for (const line of urlLines) {
  const [imgId, url] = line.split('|');
  urlMap.set(imgId, url);
}
console.log(`Loaded ${urlMap.size} CDN URLs`);

// Connect to database
const conn = await mysql.createConnection(process.env.DATABASE_URL);

// Get all lessons
const [lessons] = await conn.execute('SELECT id, contentVi FROM academy_lessons');
console.log(`Found ${lessons.length} lessons`);

let updatedCount = 0;

for (const lesson of lessons) {
  const lessonId = lesson.id;
  let content = lesson.contentVi || '';
  
  // Find all section images for this lesson
  const sectionImages = [];
  for (const [imgId, url] of urlMap) {
    if (imgId.startsWith(lessonId + '_sec')) {
      const secIndex = parseInt(imgId.split('_sec')[1]);
      sectionImages.push({ secIndex, url, imgId });
    }
  }
  
  if (sectionImages.length === 0) {
    console.log(`  ${lessonId}: no images found, skipping`);
    continue;
  }
  
  // Sort by section index
  sectionImages.sort((a, b) => a.secIndex - b.secIndex);
  console.log(`  ${lessonId}: ${sectionImages.length} images`);
  
  // Strategy: Insert images after ## headings or after major paragraphs
  // Split content by ## headings
  const parts = content.split(/(##\s+[^\n]+)/);
  
  if (parts.length > 1) {
    // Has ## headings - insert image after each heading's first paragraph
    let newContent = '';
    let headingIndex = 0;
    
    for (let i = 0; i < parts.length; i++) {
      const part = parts[i];
      
      if (part.match(/^##\s+/)) {
        // This is a heading
        newContent += part;
        
        // Check if we have an image for this section
        if (headingIndex < sectionImages.length) {
          const img = sectionImages[headingIndex];
          // Add image markdown after the heading (before the content)
          // We'll add it after the next content block's first paragraph
          const nextPart = parts[i + 1] || '';
          const paragraphs = nextPart.split(/\n\n/);
          
          if (paragraphs.length > 0) {
            // Insert image after first paragraph of this section
            newContent += '\n\n' + paragraphs[0];
            newContent += `\n\n![${img.imgId}](${img.url})\n\n`;
            newContent += paragraphs.slice(1).join('\n\n');
            i++; // Skip the next part since we already processed it
          }
          headingIndex++;
        }
      } else {
        newContent += part;
      }
    }
    
    // If there are remaining images (more images than headings), add first one at top
    if (headingIndex === 0 && sectionImages.length > 0) {
      // No headings matched, add first image at the top
      const img = sectionImages[0];
      newContent = `![${img.imgId}](${img.url})\n\n` + newContent;
    }
    
    content = newContent;
  } else {
    // No ## headings - split by double newlines and insert images between paragraphs
    const paragraphs = content.split(/\n\n+/).filter(p => p.trim());
    let newContent = '';
    const step = Math.max(1, Math.floor(paragraphs.length / (sectionImages.length + 1)));
    let imgIdx = 0;
    
    for (let i = 0; i < paragraphs.length; i++) {
      newContent += paragraphs[i] + '\n\n';
      
      // Insert image after every `step` paragraphs
      if ((i + 1) % step === 0 && imgIdx < sectionImages.length && i < paragraphs.length - 1) {
        const img = sectionImages[imgIdx];
        newContent += `![${img.imgId}](${img.url})\n\n`;
        imgIdx++;
      }
    }
    
    content = newContent;
  }
  
  // Update the database
  await conn.execute(
    'UPDATE academy_lessons SET contentVi = ? WHERE id = ?',
    [content, lessonId]
  );
  updatedCount++;
}

console.log(`\nUpdated ${updatedCount} lessons with inline images`);
await conn.end();
