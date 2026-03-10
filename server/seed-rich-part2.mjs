import mysql from 'mysql2/promise';
const conn = await mysql.createConnection(process.env.DATABASE_URL);

async function u(cid, day, content, steps, benefits, motivation) {
  const sets = ['contentVi = ?'];
  const vals = [content];
  if (steps) { sets.push('practiceSteps = ?'); vals.push(JSON.stringify(steps)); }
  if (benefits) { sets.push('benefitsVi = ?'); vals.push(benefits); }
  if (motivation) { sets.push('motivationVi = ?'); vals.push(motivation); }
  vals.push(cid, day);
  await conn.query(`UPDATE challenge_guides SET ${sets.join(', ')} WHERE challengeId = ? AND dayNumber = ?`, vals);
}

// === READING-21 ===
console.log('Updating reading-21...');
const readingDays = {
  1: "## Ngày 1: Bắt Đầu Với 10 Trang\n\nMục tiêu: đọc 10 trang sách. Không hơn, không kém. Xây dựng thói quen trước khi tăng lượng.\n\n### Cách chọn sách đầu tiên:\n- Chọn sách bạn THẬT SỰ muốn đọc (không phải 'nên' đọc)\n- Sách phát triển bản thân dễ bắt đầu: Atomic Habits, Đắc Nhân Tâm, Tư Duy Nhanh Và Chậm\n- Sách giấy > ebook (ít distraction)\n- Đọc vào cùng 1 khung giờ mỗi ngày\n\n### Tại sao 10 trang?\nJames Clear: 'Make it so easy you can't say no.' 10 trang = 15-20 phút. 10 trang/ngày = 3,650 trang/năm = ~12 cuốn sách.",
  2: "## Ngày 2: Tạo Không Gian Đọc\n\nMôi trường quyết định hành vi.\n\n### Setup:\n- Chọn 1 góc cố định để đọc\n- Đèn đủ sáng, ghế thoải mái\n- Không điện thoại trong tầm tay\n- Đặt sách ở nơi dễ thấy (trên gối, bàn làm việc)\n- Pha trà/cà phê — tạo ritual\n\n### Trigger stacking:\nSau [thói quen cũ] → đọc 10 trang. VD: Sau ăn sáng → đọc.",
  3: "## Ngày 3: Đọc Chủ Động\n\nĐọc chủ động vs thụ động: highlight, ghi chú, đặt câu hỏi.\n\n### Kỹ thuật SQ3R:\n- **S**urvey: Lướt qua mục lục, heading\n- **Q**uestion: Đặt câu hỏi trước khi đọc\n- **R**ead: Đọc tìm câu trả lời\n- **R**ecite: Tóm tắt bằng lời\n- **R**eview: Ôn lại sau 24h",
  4: "## Ngày 4: Tăng Lên 15 Trang\n\nNâng dần: 15 trang hôm nay. Bạn đã có momentum.\n\n### Tips đọc nhanh hơn:\n- Dùng ngón tay dẫn mắt\n- Không đọc thầm (subvocalization)\n- Đọc cụm từ, không đọc từng từ\n- Không quay lại đọc lại (regression)",
  5: "## Ngày 5: Ghi Chú Thông Minh\n\nGhi chú = encode thông tin vào não sâu hơn.\n\n### Phương pháp Zettelkasten:\n- Ghi 1 ý tưởng / 1 note\n- Dùng ngôn ngữ của bạn (không copy)\n- Liên kết với kiến thức đã biết\n- App: Notion, Obsidian, hoặc sổ tay giấy",
  6: "## Ngày 6: Đọc Đa Dạng\n\nĐừng chỉ đọc 1 thể loại.\n\n### 4 thể loại nên đọc:\n1. **Self-help**: Atomic Habits, 7 Habits\n2. **Tâm lý**: Thinking Fast & Slow, Sapiens\n3. **Tiểu thuyết**: Nhà Giả Kim, 1984\n4. **Chuyên môn**: Sách về lĩnh vực bạn làm\n\nĐọc 2-3 cuốn song song, tùy mood.",
  7: "## Ngày 7: Tuần 1 — Review & Share 📚\n\n7 ngày, ~80 trang. Hôm nay review.\n\n### Bài tập:\n- Tóm tắt sách đang đọc trong 3 câu\n- Chia sẻ 1 insight lên social media\n- Gợi ý sách cho 1 người bạn\n- Tự thưởng: mua 1 cuốn sách mới",
  8: "## Ngày 8: Đọc Sáng Sớm\n\nĐọc 20 phút đầu tiên trong ngày — trước khi check phone.\n\n### Morning reading ritual:\n- Dậy → nước → đọc 20 phút → bắt đầu ngày\n- Não fresh nhất buổi sáng\n- Thông tin tích cực đầu ngày = mindset tốt",
  9: "## Ngày 9: Tăng Lên 20 Trang\n\n20 trang/ngày = 7,300 trang/năm = ~24 cuốn sách. Bạn đọc nhiều hơn 95% dân số.\n\n### Kỹ thuật Pomodoro cho đọc:\n- 25 phút đọc + 5 phút nghỉ\n- 2 rounds = ~20 trang\n- Ghi chú trong 5 phút nghỉ",
  10: "## Ngày 10: Milestone — Đọc Về Đọc\n\nĐọc 1 bài về lợi ích đọc sách.\n\n### Khoa học:\n- Đọc 30 phút/ngày giảm stress 68% (University of Sussex)\n- Đọc sách tăng tuổi thọ 2 năm (Yale)\n- Đọc fiction tăng empathy (Science journal)\n- CEO đọc trung bình 60 cuốn/năm",
  11: "## Ngày 11: Speed Reading\n\nTập đọc nhanh hơn mà vẫn hiểu.\n\n### Bài tập:\n- Đọc 1 trang trong 1 phút (bình thường 2 phút)\n- Dùng bút/ngón tay dẫn mắt\n- Mở rộng peripheral vision\n- Đọc 3-5 từ cùng lúc",
  12: "## Ngày 12: Đọc Sách Khó\n\nThử đọc 1 cuốn ngoài vùng thoải mái.\n\n### Tips đọc sách khó:\n- Đọc lướt overview trước\n- Không cần hiểu 100% lần đầu\n- Ghi chú những gì không hiểu\n- Google/YouTube giải thích\n- Đọc lại sau 1 tuần",
  13: "## Ngày 13: Audiobook\n\nKết hợp audiobook khi di chuyển, tập gym.\n\n### Tips:\n- Tốc độ 1.25-1.5x\n- Audible, Fonos (tiếng Việt)\n- Nghe khi commute, tập gym, nấu ăn\n- Audiobook + sách giấy cùng lúc = hiểu sâu hơn",
  14: "## Ngày 14: 2 Tuần — Book Club\n\nTạo mini book club.\n\n### Cách làm:\n- Rủ 2-3 người bạn cùng đọc 1 cuốn\n- Mỗi tuần discuss 1 chương\n- Chia sẻ highlight, insight\n- Accountability + fun",
  15: "## Ngày 15: Tăng Lên 25 Trang\n\n25 trang/ngày = 30+ cuốn/năm. Đọc nhiều hơn 99% người Việt.\n\n### Đọc trước ngủ:\n- Thay screen time bằng reading time\n- 30 phút đọc trước ngủ\n- Giảm blue light = ngủ ngon hơn\n- Sách giấy, đèn warm",
  16: "## Ngày 16: Viết Book Review\n\nViết review 200 từ cho cuốn đang đọc.\n\n### Template:\n- 1 câu tóm tắt\n- 3 ý chính\n- 1 quote yêu thích\n- Ai nên đọc cuốn này?\n- Điểm: /10",
  17: "## Ngày 17: Đọc Về Lĩnh Vực Mới\n\nĐọc 1 bài/chương về lĩnh vực hoàn toàn mới: thiên văn, triết học, kinh tế, sinh học.\n\n### Tại sao?\n- Cross-pollination of ideas\n- Steve Jobs: calligraphy class → Mac fonts\n- Kiến thức đa dạng = sáng tạo",
  18: "## Ngày 18: Teach What You Read\n\nGiải thích 1 concept từ sách cho người khác.\n\n### Feynman Technique:\n1. Chọn 1 concept\n2. Giải thích như cho trẻ 12 tuổi\n3. Tìm chỗ bạn giải thích không rõ\n4. Quay lại sách, đọc lại\n5. Giải thích lại đơn giản hơn",
  19: "## Ngày 19: Đọc Cổ Điển\n\nĐọc 1 đoạn từ sách cổ điển: Marcus Aurelius (Meditations), Seneca (Letters), Epictetus.\n\n### Stoicism cho nam giới:\n- 'Bạn không kiểm soát được sự kiện, chỉ kiểm soát phản ứng'\n- 'Khó khăn là cơ hội rèn luyện'\n- Đọc 1 trang Stoic mỗi sáng",
  20: "## Ngày 20: Chuẩn Bị Reading List\n\nLập danh sách 10 cuốn tiếp theo.\n\n### Nguồn gợi ý:\n- Bill Gates' book list\n- Ryan Holiday's reading list\n- Goodreads recommendations\n- Hỏi người bạn ngưỡng mộ\n- BIG MANZ Academy reading list",
  21: "## Ngày 21: HOÀN THÀNH! 📚🏆\n\n21 ngày đọc sách — thói quen thay đổi cuộc đời.\n\n### Đạt được:\n- ✅ Đọc ~300+ trang trong 21 ngày\n- ✅ Kỹ thuật đọc chủ động (SQ3R, Zettelkasten)\n- ✅ Speed reading cơ bản\n- ✅ Morning reading ritual\n- ✅ Nền tảng cho 30+ cuốn/năm"
};
for (const [day, content] of Object.entries(readingDays)) {
  await u('reading-21', parseInt(day), content);
}
console.log('  reading-21 done ✓');

// === EXERCISE-21 ===
console.log('Updating exercise-21...');
const exerciseDays = {
  1: "## Ngày 1: Bodyweight Assessment\n\nĐánh giá thể lực hiện tại — không cần dụng cụ.\n\n### Bài test (ghi lại số liệu):\n- Push-up: tối đa bao nhiêu rep?\n- Squat: tối đa bao nhiêu rep?\n- Plank: giữ được bao lâu?\n- Burpee: 1 phút được bao nhiêu?\n\n### Warm-up trước test:\n- Xoay cổ 10 vòng mỗi chiều\n- Xoay vai 10 vòng\n- Hip circle 10 vòng\n- 20 jumping jacks\n- 10 leg swings mỗi chân",
  2: "## Ngày 2: Push Day\n\nNgực + Vai + Tay sau.\n\n### Workout (3 rounds):\n1. **Push-up**: 10 reps (quỳ gối nếu cần)\n2. **Diamond push-up**: 8 reps\n3. **Pike push-up**: 8 reps (vai)\n4. **Tricep dip** (ghế): 10 reps\n5. **Plank**: 30 giây\n\nNghỉ 60 giây giữa mỗi bài, 90 giây giữa mỗi round.",
  3: "## Ngày 3: Pull Day\n\nLưng + Tay trước.\n\n### Workout (3 rounds):\n1. **Superman hold**: 15 reps × 3 giây\n2. **Reverse snow angel**: 10 reps\n3. **Doorway row**: 10 reps mỗi tay\n4. **Bicep curl** (chai nước 1.5L): 12 reps\n5. **Towel curl** (isometric): 3 × 10 giây\n\nKhông có xà? Dùng bàn để body row.",
  4: "## Ngày 4: Leg Day\n\nChân + Mông — nhóm cơ lớn nhất, đốt nhiều calories nhất.\n\n### Workout (3 rounds):\n1. **Squat**: 15 reps\n2. **Lunge**: 10 mỗi chân\n3. **Glute bridge**: 15 reps (giữ 2 giây trên)\n4. **Calf raise**: 20 reps\n5. **Wall sit**: 30 giây\n\nTập chân tăng testosterone tự nhiên!",
  5: "## Ngày 5: Core Day\n\nBụng + Core — nền tảng mọi chuyển động.\n\n### Workout (3 rounds):\n1. **Crunch**: 15 reps\n2. **Bicycle crunch**: 20 reps (10 mỗi bên)\n3. **Leg raise**: 10 reps\n4. **Plank**: 45 giây\n5. **Mountain climber**: 20 reps\n6. **Russian twist**: 20 reps\n\nCore mạnh = lưng khỏe + tư thế đẹp.",
  6: "## Ngày 6: Active Recovery\n\nNghỉ chủ động — cơ thể phục hồi và phát triển khi nghỉ.\n\n### Bài tập nhẹ:\n- Đi bộ 30 phút\n- Stretching 15 phút (dùng Giãn cơ trên app)\n- Foam rolling nếu có\n- Yoga nhẹ: cat-cow, child's pose, downward dog\n\nĐừng bỏ qua recovery — đây là lúc cơ phát triển.",
  7: "## Ngày 7: Full Body HIIT 🔥\n\nTuần 1 kết thúc bằng HIIT — đốt mỡ tối đa.\n\n### HIIT Circuit (4 rounds):\n- 30 giây burpee\n- 30 giây mountain climber\n- 30 giây squat jump\n- 30 giây push-up\n- 30 giây rest\n\nTổng: 10 phút. EPOC effect đốt calories 24-48h sau tập.",
  8: "## Ngày 8: Progressive Overload\n\nTuần 2: tăng độ khó.\n\n### Push Day Nâng Cấp (3 rounds):\n1. **Decline push-up** (chân trên ghế): 10 reps\n2. **Wide push-up**: 12 reps\n3. **Pike push-up**: 10 reps\n4. **Tricep dip**: 12 reps\n5. **Plank shoulder tap**: 20 reps\n\nTăng 2 reps so với tuần 1.",
  9: "## Ngày 9: Pull Day Nâng Cấp\n\n### Workout (3 rounds):\n1. **Table row**: 12 reps\n2. **Superman hold**: 20 reps × 3 giây\n3. **Towel row** (cửa): 10 reps mỗi tay\n4. **Backpack curl** (sách trong balo): 12 reps\n5. **Dead hang** (nếu có xà): max hold",
  10: "## Ngày 10: Leg Day Nâng Cấp\n\n### Workout (4 rounds):\n1. **Jump squat**: 10 reps\n2. **Bulgarian split squat** (chân sau trên ghế): 8 mỗi chân\n3. **Single leg glute bridge**: 10 mỗi chân\n4. **Calf raise** (1 chân): 15 mỗi chân\n5. **Pistol squat** (bám ghế): 5 mỗi chân",
  11: "## Ngày 11: Core Nâng Cấp\n\n### Workout (3 rounds):\n1. **V-up**: 10 reps\n2. **Plank**: 60 giây\n3. **Side plank**: 30 giây mỗi bên\n4. **Leg raise** (chậm 3 giây): 10 reps\n5. **Dead bug**: 10 mỗi bên\n6. **Ab wheel** (khăn trên sàn trơn): 10 reps",
  12: "## Ngày 12: Cardio Day\n\nCardio cho tim mạch và endurance.\n\n### Chọn 1:\n- Chạy 2km (hoặc đi bộ nhanh 3km)\n- Jump rope 10 phút\n- Đạp xe 20 phút\n- Bơi 15 phút\n\nTarget heart rate: 120-150 BPM.",
  13: "## Ngày 13: Flexibility + Mobility\n\nLinh hoạt = hiệu suất + phòng chấn thương.\n\n### Routine (20 phút):\n- Forward fold: 30 giây\n- Pigeon pose: 30 giây mỗi bên\n- Frog stretch: 30 giây\n- Shoulder dislocates (gậy/khăn): 10 reps\n- Deep squat hold: 60 giây\n- Thoracic rotation: 10 mỗi bên",
  14: "## Ngày 14: HIIT Nâng Cấp 🔥🔥\n\n### Tabata (8 rounds × 2 exercises):\n**Set A** (4 phút):\n- 20 giây burpee → 10 giây rest × 8\n\n**Set B** (4 phút):\n- 20 giây squat jump → 10 giây rest × 8\n\n**Set C** (4 phút):\n- 20 giây mountain climber → 10 giây rest × 8\n\nTổng: 12 phút. Cường độ MAX.",
  15: "## Ngày 15: Tuần 3 — Test Lại\n\nSo sánh với ngày 1.\n\n### Re-test:\n- Push-up max: ___ (so với ngày 1: ___)\n- Squat max: ___ (so với ngày 1: ___)\n- Plank max: ___ (so với ngày 1: ___)\n- Burpee/phút: ___ (so với ngày 1: ___)\n\nBạn sẽ ngạc nhiên với tiến bộ!",
  16: "## Ngày 16: Push Day Advanced\n\n### Workout (4 rounds):\n1. **Archer push-up**: 6 mỗi bên\n2. **Decline diamond push-up**: 8 reps\n3. **Handstand hold** (tường): 20 giây\n4. **Dip**: 12 reps\n5. **Push-up hold** (giữa): 15 giây",
  17: "## Ngày 17: Pull Day Advanced\n\n### Workout (4 rounds):\n1. **Chin-up/Pull-up** (hoặc negative): 5 reps\n2. **Inverted row** (bàn): 12 reps\n3. **Face pull** (band/khăn): 15 reps\n4. **Bicep curl** (balo nặng): 12 reps\n5. **Dead hang**: max hold",
  18: "## Ngày 18: Leg Day Advanced\n\n### Workout (4 rounds):\n1. **Pistol squat**: 5 mỗi chân\n2. **Jump lunge**: 10 mỗi chân\n3. **Single leg deadlift**: 10 mỗi chân\n4. **Box jump** (ghế thấp): 10 reps\n5. **Wall sit**: 60 giây",
  19: "## Ngày 19: Core + Cardio Combo\n\n### Circuit (4 rounds, no rest between exercises):\n1. Burpee × 5\n2. V-up × 10\n3. Mountain climber × 20\n4. Plank × 30 giây\n5. Jump squat × 10\n- Rest 90 giây between rounds",
  20: "## Ngày 20: Active Recovery + Stretching\n\n### Full body stretch (30 phút):\n- Mỗi stretch giữ 45-60 giây\n- Tập trung vào vùng tight nhất\n- Dùng Giãn cơ trên app BIG MANZ\n- Foam rolling nếu có\n- Kết thúc bằng 5 phút thiền",
  21: "## Ngày 21: FINAL TEST 🏆\n\n### Ultimate Test:\n1. Push-up max: ___\n2. Squat max: ___\n3. Plank max: ___\n4. Burpee/phút: ___\n5. 1km run time: ___\n\n### Đạt được:\n- ✅ 21 ngày tập liên tục\n- ✅ Push/Pull/Leg/Core split\n- ✅ HIIT và Tabata\n- ✅ Progressive overload\n- ✅ Thể lực tăng 30-50%"
};
for (const [day, content] of Object.entries(exerciseDays)) {
  await u('exercise-21', parseInt(day), content);
}
console.log('  exercise-21 done ✓');

// === GRATITUDE-21 ===
console.log('Updating gratitude-21...');
const gratitudeDays = {
  1: "## Ngày 1: 3 Điều Biết Ơn\n\nBắt đầu đơn giản: viết 3 điều biết ơn hôm nay.\n\n### Tại sao gratitude?\n- UC Berkeley: gratitude tăng happiness 25%\n- Giảm cortisol (stress hormone) 23%\n- Cải thiện giấc ngủ\n- Tăng resilience\n\n### Quy tắc:\n- Viết tay (không gõ)\n- Cụ thể: 'Biết ơn bạn A đã giúp mình việc X' > 'Biết ơn bạn bè'\n- Cảm nhận cảm xúc khi viết",
  2: "## Ngày 2: Gratitude Letter\n\nViết thư cảm ơn cho 1 người quan trọng.\n\n### Hướng dẫn:\n- Chọn 1 người đã ảnh hưởng tích cực đến bạn\n- Viết 200+ từ\n- Cụ thể: họ đã làm gì, bạn cảm thấy thế nào\n- Gửi cho họ (hoặc giữ cho mình)\n\nMartin Seligman: gratitude letter = bài tập hạnh phúc hiệu quả nhất.",
  3: "## Ngày 3: Gratitude Walk\n\nĐi bộ 15 phút, chú ý 5 điều đẹp xung quanh.\n\n### Bài tập:\n- Đi bộ chậm, không tai nghe\n- Chú ý: ánh sáng, cây xanh, gió, âm thanh, mùi hương\n- Mỗi khi thấy điều đẹp → thầm nói 'cảm ơn'\n- Ghi lại 5 điều sau khi về",
  4: "## Ngày 4: Gratitude Cho Cơ Thể\n\nCảm ơn cơ thể — thứ bạn thường quên.\n\n### Bài tập:\n- Viết 5 điều biết ơn về cơ thể:\n  - Đôi chân đưa bạn đi khắp nơi\n  - Trái tim đập 100,000 lần/ngày\n  - Phổi thở tự động\n  - Tay tạo ra mọi thứ\n  - Mắt nhìn thấy thế giới",
  5: "## Ngày 5: Gratitude Cho Khó Khăn\n\nBiết ơn cả thử thách — chúng giúp bạn mạnh hơn.\n\n### Bài tập:\n- Viết 3 khó khăn đã trải qua\n- Mỗi khó khăn: bạn đã học được gì?\n- 'Nhờ [khó khăn], tôi đã [bài học]'\n- Stoicism: 'The obstacle is the way'",
  6: "## Ngày 6: Gratitude Jar\n\nTạo lọ biết ơn.\n\n### Cách làm:\n- Lấy 1 lọ/hộp\n- Mỗi ngày viết 1 điều biết ơn lên giấy nhỏ\n- Bỏ vào lọ\n- Cuối tháng/năm: mở ra đọc\n- Nhìn thấy cuộc sống tốt đẹp hơn bạn nghĩ",
  7: "## Ngày 7: Tuần 1 — Gratitude Meditation 🙏\n\n### Thiền biết ơn 10 phút:\n- 3 phút ổn định hơi thở\n- 2 phút: biết ơn bản thân\n- 2 phút: biết ơn người thân\n- 2 phút: biết ơn cuộc sống\n- 1 phút: nụ cười + mở mắt",
  8: "## Ngày 8: Thank You Challenge\n\nNói 'cảm ơn' chân thành cho 5 người hôm nay.\n\n### Bài tập:\n- Cảm ơn barista pha cà phê\n- Cảm ơn đồng nghiệp giúp đỡ\n- Cảm ơn bố/mẹ\n- Cảm ơn bạn bè\n- Cảm ơn bản thân",
  9: "## Ngày 9: Gratitude Photo\n\nChụp 3 bức ảnh về điều bạn biết ơn.\n\n### Ý tưởng:\n- Bữa ăn ngon\n- Góc làm việc\n- Người bạn yêu thương\n- Cảnh đẹp trên đường\n- Cuốn sách đang đọc",
  10: "## Ngày 10: Milestone — Gratitude Review\n\n10 ngày! Đọc lại tất cả gratitude entries.\n\n### Reflection:\n- Chủ đề nào xuất hiện nhiều nhất?\n- Bạn cảm thấy thế nào khi đọc lại?\n- Mood có thay đổi so với ngày 1?\n- Viết 5 điều biết ơn đặc biệt nhất",
  11: "## Ngày 11: Gratitude Reframe\n\nBiến phàn nàn thành biết ơn.\n\n### Bài tập:\n- 'Phải đi làm' → 'Được có công việc'\n- 'Kẹt xe' → 'Có xe để đi'\n- 'Mệt sau tập' → 'Cơ thể đủ khỏe để tập'\n- Viết 5 reframe của riêng bạn",
  12: "## Ngày 12: Gratitude Cho Thất Bại\n\nMỗi thất bại là bài học.\n\n### Bài tập:\n- Viết 3 thất bại lớn nhất\n- Mỗi thất bại: 'Nếu không có thất bại này, tôi sẽ không...'\n- Nhận ra: thất bại là stepping stones",
  13: "## Ngày 13: Pay It Forward\n\nLàm 3 việc tốt cho người khác.\n\n### Ý tưởng:\n- Mua cà phê cho người sau\n- Giúp đồng nghiệp 1 việc\n- Nhắn tin động viên 1 người\n- Donate cho charity\n- Dọn rác nơi công cộng",
  14: "## Ngày 14: Gratitude Journaling Nâng Cao\n\n### Template mới:\n- 3 điều biết ơn (cụ thể)\n- 1 người biết ơn (tại sao?)\n- 1 khó khăn biết ơn (bài học?)\n- 1 điều đang mong đợi\n- 1 điều tốt đẹp bạn đã làm hôm nay",
  15: "## Ngày 15: Gratitude Cho Giác Quan\n\n### Bài tập 5 giác quan:\n- **Thấy**: 3 điều đẹp bạn nhìn thấy\n- **Nghe**: 3 âm thanh bạn yêu thích\n- **Chạm**: 3 cảm giác dễ chịu\n- **Ngửi**: 3 mùi hương bạn thích\n- **Nếm**: 3 vị ngon bạn biết ơn",
  16: "## Ngày 16: Gratitude Cho Thời Gian\n\nBiết ơn thời gian — tài sản quý nhất.\n\n### Reflection:\n- 24 giờ = 1,440 phút. Bạn dùng thế nào?\n- Biết ơn mỗi phút được sống\n- Viết: 'Nếu chỉ còn 1 năm, tôi sẽ...'\n- Sống hôm nay như ngày cuối",
  17: "## Ngày 17: Gratitude Cho Tương Lai\n\nViết thư cảm ơn cho bản thân tương lai.\n\n### Bài tập:\n- 'Dear future me (1 năm sau)...'\n- Cảm ơn bản thân đã kiên trì\n- Mô tả cuộc sống bạn muốn\n- Seal và mở sau 1 năm",
  18: "## Ngày 18: Gratitude Meditation Nâng Cao\n\n### 15 phút:\n- 3 phút: ổn định\n- 3 phút: biết ơn quá khứ (bài học)\n- 3 phút: biết ơn hiện tại (đang có)\n- 3 phút: biết ơn tương lai (sẽ đạt)\n- 3 phút: metta cho tất cả",
  19: "## Ngày 19: Gratitude Cho Relationships\n\nViết về 5 mối quan hệ quan trọng nhất.\n\n### Mỗi người:\n- Họ đã cho bạn điều gì?\n- Bạn đã cho họ điều gì?\n- Bạn muốn nói gì với họ?\n- Nhắn tin/gọi cho ít nhất 1 người",
  20: "## Ngày 20: Gratitude Ritual\n\nTạo ritual biết ơn cố định.\n\n### Morning gratitude (2 phút):\n- Khi mở mắt: 'Cảm ơn ngày mới'\n- 3 điều biết ơn\n\n### Evening gratitude (3 phút):\n- 3 điều tốt đẹp hôm nay\n- 1 bài học\n- 'Cảm ơn ngày hôm nay'",
  21: "## Ngày 21: HOÀN THÀNH! 🙏🏆\n\n21 ngày gratitude — não bạn đã rewire.\n\n### Đạt được:\n- ✅ 63+ điều biết ơn đã viết\n- ✅ Gratitude letter, walk, meditation\n- ✅ Reframe negative → positive\n- ✅ Pay it forward\n- ✅ Ritual sáng/tối cố định\n- ✅ Happiness tăng 25% (UC Berkeley)"
};
for (const [day, content] of Object.entries(gratitudeDays)) {
  await u('gratitude-21', parseInt(day), content);
}
console.log('  gratitude-21 done ✓');

await conn.end();
console.log('Part 2 complete!');
