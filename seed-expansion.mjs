import mysql from 'mysql2/promise';
import dotenv from 'dotenv';
dotenv.config();

const conn = await mysql.createConnection(process.env.DATABASE_URL);

// ========== MEDITATION PROGRAMS ==========
console.log('Seeding meditation programs...');

const meditationPrograms = [
  {
    id: 'med-calm-mind',
    nameVi: 'Tĩnh Tâm Mỗi Ngày',
    nameEn: 'Daily Calm Mind',
    description: 'Chương trình thiền 28 ngày giúp bạn làm chủ tâm trí, giảm stress và tăng sự tập trung. Bắt đầu từ 5 phút/ngày, tăng dần lên 15 phút.',
    category: 'meditation',
    durationDays: 28,
    difficulty: 'beginner',
    sortOrder: 1
  },
  {
    id: 'med-breathwork',
    nameVi: 'Kỹ Thuật Thở Nâng Cao',
    nameEn: 'Advanced Breathwork',
    description: 'Học các kỹ thuật thở mạnh mẽ: Box Breathing, Wim Hof, 4-7-8. Tăng năng lượng, giảm lo âu, cải thiện giấc ngủ.',
    category: 'breathwork',
    durationDays: 28,
    difficulty: 'intermediate',
    sortOrder: 2
  },
  {
    id: 'med-sleep-better',
    nameVi: 'Ngủ Ngon Hơn',
    nameEn: 'Better Sleep',
    description: 'Thiền hướng dẫn trước khi ngủ, kỹ thuật thư giãn cơ thể, và body scan giúp bạn ngủ sâu và phục hồi tốt hơn.',
    category: 'sleep',
    durationDays: 28,
    difficulty: 'beginner',
    sortOrder: 3
  },
  {
    id: 'med-warrior-focus',
    nameVi: 'Tập Trung Chiến Binh',
    nameEn: 'Warrior Focus',
    description: 'Thiền tập trung dành cho nam giới bận rộn. Tăng cường khả năng tập trung, ra quyết định và kiểm soát cảm xúc trong 10 phút/ngày.',
    category: 'focus',
    durationDays: 28,
    difficulty: 'intermediate',
    sortOrder: 4
  },
  {
    id: 'med-stress-master',
    nameVi: 'Làm Chủ Stress',
    nameEn: 'Stress Mastery',
    description: 'Chương trình toàn diện giúp bạn hiểu, quản lý và biến stress thành động lực. Kết hợp thiền, thở và nhận thức cơ thể.',
    category: 'stress',
    durationDays: 28,
    difficulty: 'advanced',
    sortOrder: 5
  }
];

for (const p of meditationPrograms) {
  await conn.execute(
    `INSERT INTO meditation_programs (id, nameVi, nameEn, description, category, durationDays, difficulty, sortOrder)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)
     ON DUPLICATE KEY UPDATE nameVi=VALUES(nameVi)`,
    [p.id, p.nameVi, p.nameEn, p.description, p.category, p.durationDays, p.difficulty, p.sortOrder]
  );
}
console.log(`  ✓ ${meditationPrograms.length} programs`);

// ========== MEDITATION SESSIONS (7 per program for week 1) ==========
console.log('Seeding meditation sessions...');

const sessionTemplates = {
  'med-calm-mind': [
    { day: 1, titleVi: 'Bắt Đầu Hành Trình', titleEn: 'Begin the Journey', duration: 300, technique: 'basic_awareness', guidance: 'Ngồi thoải mái, nhắm mắt. Tập trung vào hơi thở tự nhiên. Khi tâm trí lang thang, nhẹ nhàng đưa sự chú ý về hơi thở. Không phán xét, chỉ quan sát. Đây là bước đầu tiên để làm chủ tâm trí.' },
    { day: 2, titleVi: 'Hơi Thở Có Ý Thức', titleEn: 'Conscious Breathing', duration: 300, technique: 'counting_breath', guidance: 'Hít vào đếm 4, thở ra đếm 6. Lặp lại 10 lần. Mỗi hơi thở là một cơ hội để trở về hiện tại. Cảm nhận không khí đi vào phổi, bụng phồng lên, rồi xẹp xuống.' },
    { day: 3, titleVi: 'Quét Cơ Thể', titleEn: 'Body Scan', duration: 420, technique: 'body_scan', guidance: 'Bắt đầu từ đỉnh đầu, di chuyển sự chú ý xuống dần: trán, mắt, hàm, cổ, vai, cánh tay, ngực, bụng, hông, đùi, bắp chân, bàn chân. Ở mỗi vùng, nhận biết cảm giác mà không phán xét.' },
    { day: 4, titleVi: 'Thiền Biết Ơn', titleEn: 'Gratitude Meditation', duration: 300, technique: 'gratitude', guidance: 'Nhắm mắt, nghĩ về 3 điều bạn biết ơn hôm nay. Có thể là sức khỏe, gia đình, cơ hội, hay đơn giản là một bữa ăn ngon. Cảm nhận sự ấm áp lan tỏa trong lồng ngực.' },
    { day: 5, titleVi: 'Quan Sát Suy Nghĩ', titleEn: 'Thought Observation', duration: 420, technique: 'thought_watching', guidance: 'Hãy tưởng tượng suy nghĩ như những đám mây trôi qua bầu trời. Bạn là bầu trời — rộng lớn và tĩnh lặng. Suy nghĩ đến rồi đi, bạn chỉ quan sát mà không bám víu.' },
    { day: 6, titleVi: 'Thiền Tập Trung', titleEn: 'Focus Meditation', duration: 480, technique: 'single_point', guidance: 'Chọn một điểm tập trung: hơi thở ở mũi, hoặc âm thanh xung quanh. Giữ sự chú ý ở đó. Khi tâm trí lang thang (và nó sẽ lang thang), nhẹ nhàng đưa về. Mỗi lần đưa về là một lần tập cơ tập trung.' },
    { day: 7, titleVi: 'Tổng Kết Tuần 1', titleEn: 'Week 1 Review', duration: 600, technique: 'open_awareness', guidance: 'Hôm nay kết hợp tất cả kỹ thuật đã học. Bắt đầu bằng đếm hơi thở (2 phút), quét cơ thể (3 phút), quan sát suy nghĩ (3 phút), kết thúc bằng biết ơn (2 phút). Bạn đã hoàn thành tuần đầu tiên!' },
    { day: 8, titleVi: 'Thiền Buổi Sáng', titleEn: 'Morning Meditation', duration: 480, technique: 'morning_energy', guidance: 'Ngồi thẳng lưng, hít sâu 3 lần. Hình dung năng lượng mặt trời tràn vào cơ thể qua đỉnh đầu. Đặt ý định cho ngày mới: "Hôm nay tôi sẽ..." Cảm nhận sự sẵn sàng và quyết tâm.' },
    { day: 9, titleVi: 'Thiền Đi Bộ', titleEn: 'Walking Meditation', duration: 600, technique: 'walking', guidance: 'Đi chậm rãi, cảm nhận mỗi bước chân chạm đất. Gót chân, lòng bàn chân, ngón chân. Phối hợp bước chân với hơi thở. Hít vào 3 bước, thở ra 3 bước. Thiền không chỉ là ngồi yên.' },
    { day: 10, titleVi: 'Thở Hộp (Box Breathing)', titleEn: 'Box Breathing', duration: 480, technique: 'box_breathing', guidance: 'Hít vào 4 giây → Giữ 4 giây → Thở ra 4 giây → Giữ 4 giây. Đây là kỹ thuật Navy SEALs sử dụng. Lặp lại 8-10 vòng. Cảm nhận sự bình tĩnh lan tỏa.' },
    { day: 11, titleVi: 'Thiền Từ Bi', titleEn: 'Loving-Kindness', duration: 480, technique: 'metta', guidance: 'Gửi lời chúc tốt đẹp: "Mong tôi được bình an. Mong tôi được hạnh phúc." Mở rộng đến người thân, bạn bè, rồi tất cả mọi người. Từ bi không phải yếu đuối — đó là sức mạnh.' },
    { day: 12, titleVi: 'Thiền Với Âm Thanh', titleEn: 'Sound Meditation', duration: 480, technique: 'sound_awareness', guidance: 'Nhắm mắt, lắng nghe mọi âm thanh xung quanh mà không phán xét. Tiếng xe, tiếng gió, tiếng chim. Để âm thanh đến và đi tự nhiên. Bạn chỉ là người lắng nghe.' },
    { day: 13, titleVi: 'Thiền Cảm Xúc', titleEn: 'Emotion Meditation', duration: 600, technique: 'emotion_awareness', guidance: 'Nhận biết cảm xúc hiện tại. Đặt tên cho nó: lo lắng, vui, buồn, tức giận. Không cố thay đổi, chỉ quan sát. Cảm xúc ở đâu trong cơ thể? Ngực, bụng, vai? Thở vào vùng đó.' },
    { day: 14, titleVi: 'Tổng Kết Tuần 2', titleEn: 'Week 2 Review', duration: 600, technique: 'open_awareness', guidance: 'Kết hợp tự do các kỹ thuật đã học. Bạn đã có 2 tuần kinh nghiệm. Hãy chọn kỹ thuật phù hợp nhất với bạn hôm nay. Tin tưởng trực giác của mình. Bạn đang trở thành người làm chủ tâm trí.' },
    { day: 15, titleVi: 'Thiền Tĩnh Lặng', titleEn: 'Silent Meditation', duration: 600, technique: 'silence', guidance: 'Không hướng dẫn, không kỹ thuật. Chỉ ngồi yên trong 10 phút. Đây là bài test thực sự. Nếu bạn có thể ngồi yên 10 phút, bạn đã tiến bộ rất nhiều.' },
    { day: 16, titleVi: 'Hình Dung Mục Tiêu', titleEn: 'Goal Visualization', duration: 600, technique: 'visualization', guidance: 'Nhắm mắt, hình dung rõ ràng mục tiêu của bạn. Bạn trông như thế nào khi đạt được? Cảm giác ra sao? Ai ở bên cạnh? Càng chi tiết càng tốt. Não bộ không phân biệt tưởng tượng và thực tế.' },
    { day: 17, titleVi: 'Thở 4-7-8', titleEn: '4-7-8 Breathing', duration: 480, technique: '478_breathing', guidance: 'Hít vào 4 giây → Giữ 7 giây → Thở ra 8 giây. Kỹ thuật của Dr. Andrew Weil. Đặc biệt hiệu quả trước khi ngủ hoặc khi căng thẳng. Lặp lại 6-8 vòng.' },
    { day: 18, titleVi: 'Thiền Năng Lượng', titleEn: 'Energy Meditation', duration: 480, technique: 'energy_flow', guidance: 'Hình dung luồng năng lượng chảy từ đỉnh đầu xuống bàn chân. Mỗi hơi thở vào mang năng lượng mới. Mỗi hơi thở ra thải bỏ mệt mỏi. Cảm nhận cơ thể nhẹ nhàng và tràn đầy sức sống.' },
    { day: 19, titleVi: 'Thiền Kiên Nhẫn', titleEn: 'Patience Meditation', duration: 600, technique: 'patience', guidance: 'Ngồi yên và chấp nhận mọi thứ đang xảy ra. Ngứa? Quan sát. Chán? Quan sát. Muốn dừng? Quan sát. Kiên nhẫn là siêu năng lực. Mỗi giây bạn ngồi yên là một chiến thắng.' },
    { day: 20, titleVi: 'Thiền Tự Tin', titleEn: 'Confidence Meditation', duration: 480, technique: 'confidence', guidance: 'Ngồi thẳng lưng, vai mở rộng. Hít sâu. Nhớ lại 3 thành tựu bạn tự hào. Cảm nhận sức mạnh bên trong. Lặp lại: "Tôi đủ giỏi. Tôi đủ mạnh. Tôi sẵn sàng."' },
    { day: 21, titleVi: 'Tổng Kết Tuần 3', titleEn: 'Week 3 Review', duration: 720, technique: 'open_awareness', guidance: '3 tuần! Bạn đã xây dựng thói quen thiền vững chắc. Hôm nay, thiền 12 phút — dài nhất từ trước đến giờ. Bạn đã sẵn sàng. Chọn kỹ thuật yêu thích và đắm mình trong đó.' },
    { day: 22, titleVi: 'Thiền Buông Bỏ', titleEn: 'Letting Go', duration: 600, technique: 'letting_go', guidance: 'Nghĩ về điều đang làm bạn nặng lòng. Hít vào, nhận biết nó. Thở ra, buông bỏ. Bạn không thể kiểm soát mọi thứ, nhưng bạn có thể chọn cách phản ứng.' },
    { day: 23, titleVi: 'Thiền Kỷ Luật', titleEn: 'Discipline Meditation', duration: 600, technique: 'discipline', guidance: 'Kỷ luật không phải trừng phạt — đó là tự do. Thiền về cam kết với bản thân. Mỗi ngày bạn ngồi thiền là một lời hứa được giữ. Bạn đang xây dựng phiên bản tốt nhất.' },
    { day: 24, titleVi: 'Thở Wim Hof', titleEn: 'Wim Hof Breathing', duration: 600, technique: 'wim_hof', guidance: '30 hơi thở sâu nhanh → Thở ra hết → Giữ không thở 30-60 giây → Hít sâu giữ 15 giây. Lặp lại 3 vòng. Cảm nhận sự tỉnh táo và năng lượng tràn đầy. Cẩn thận: chỉ tập khi ngồi/nằm.' },
    { day: 25, titleVi: 'Thiền Bản Ngã', titleEn: 'Self Meditation', duration: 600, technique: 'self_inquiry', guidance: 'Hỏi bản thân: "Tôi là ai?" Không cần câu trả lời logic. Chỉ ngồi với câu hỏi. Bạn không phải suy nghĩ, không phải cảm xúc, không phải cơ thể. Bạn là ý thức đang quan sát tất cả.' },
    { day: 26, titleVi: 'Thiền Phục Hồi', titleEn: 'Recovery Meditation', duration: 600, technique: 'healing', guidance: 'Hình dung ánh sáng vàng ấm áp bao phủ cơ thể. Bắt đầu từ vùng đau hoặc căng thẳng. Ánh sáng chữa lành, thư giãn, phục hồi. Cơ thể bạn có khả năng tự chữa lành kỳ diệu.' },
    { day: 27, titleVi: 'Thiền Cam Kết', titleEn: 'Commitment Meditation', duration: 600, technique: 'commitment', guidance: 'Ngày mai là ngày cuối cùng. Nhưng hành trình thiền không kết thúc. Thiền về cam kết tiếp tục. Viết trong tâm trí 3 điều bạn sẽ duy trì sau chương trình này.' },
    { day: 28, titleVi: 'Tốt Nghiệp — Tâm Trí Tự Do', titleEn: 'Graduation — Free Mind', duration: 720, technique: 'open_awareness', guidance: 'Chúc mừng! 28 ngày. Bạn đã chứng minh rằng bạn có thể làm chủ tâm trí. Hôm nay, thiền tự do 12 phút. Không hướng dẫn, không kỹ thuật. Chỉ có bạn và sự tĩnh lặng. Bạn đã sẵn sàng.' }
  ],
  'med-breathwork': [
    { day: 1, titleVi: 'Giới Thiệu Hơi Thở', titleEn: 'Intro to Breath', duration: 300, technique: 'diaphragmatic', guidance: 'Đặt tay lên bụng. Hít vào bằng mũi — bụng phồng lên. Thở ra bằng miệng — bụng xẹp xuống. Đây là thở bụng (diaphragmatic) — nền tảng của mọi kỹ thuật thở.' },
    { day: 2, titleVi: 'Box Breathing Cơ Bản', titleEn: 'Basic Box Breathing', duration: 360, technique: 'box_breathing', guidance: 'Hít vào 4s → Giữ 4s → Thở ra 4s → Giữ 4s. Kỹ thuật Navy SEALs. Bắt đầu 6 vòng, tăng dần. Giữ nhịp đều, không gắng sức.' },
    { day: 3, titleVi: 'Thở 4-7-8 Thư Giãn', titleEn: '4-7-8 Relaxation', duration: 360, technique: '478_breathing', guidance: 'Hít vào 4s → Giữ 7s → Thở ra 8s. Kích hoạt hệ thần kinh phó giao cảm. Đặc biệt tốt trước khi ngủ. 4-6 vòng là đủ.' },
    { day: 4, titleVi: 'Thở Năng Lượng', titleEn: 'Energizing Breath', duration: 360, technique: 'kapalabhati', guidance: 'Thở ra mạnh bằng mũi, bụng co lại. Hít vào tự nhiên. Tốc độ: 1 hơi/giây. Bắt đầu 20 hơi, nghỉ, lặp lại 3 vòng. Tăng năng lượng tức thì.' },
    { day: 5, titleVi: 'Thở Luân Phiên', titleEn: 'Alternate Nostril', duration: 420, technique: 'nadi_shodhana', guidance: 'Dùng ngón cái bịt lỗ mũi phải, hít vào lỗ trái 4s. Bịt cả hai, giữ 4s. Mở phải, thở ra 4s. Hít vào phải 4s. Bịt, giữ 4s. Mở trái, thở ra. Đó là 1 vòng. Làm 8 vòng.' },
    { day: 6, titleVi: 'Wim Hof Nhập Môn', titleEn: 'Wim Hof Intro', duration: 480, technique: 'wim_hof', guidance: '30 hơi thở sâu: hít mạnh bằng mũi, thở ra nhẹ bằng miệng. Sau hơi thứ 30: thở ra hết, giữ không thở 30s. Hít sâu, giữ 15s. Nghỉ 1 phút. Lặp lại 2 vòng.' },
    { day: 7, titleVi: 'Tổng Hợp Tuần 1', titleEn: 'Week 1 Synthesis', duration: 600, technique: 'combined', guidance: 'Kết hợp: Box Breathing 3 vòng → 4-7-8 3 vòng → Luân phiên 4 vòng → Thở bụng tự do 2 phút. Bạn đã có bộ công cụ thở cơ bản!' },
    { day: 8, titleVi: 'Box Breathing Nâng Cao', titleEn: 'Advanced Box', duration: 480, technique: 'box_breathing', guidance: 'Tăng lên 5-5-5-5, rồi 6-6-6-6. Mỗi mức giữ 3 vòng. Thử thách: 8-8-8-8 nếu bạn sẵn sàng. Kiểm soát hơi thở = kiểm soát tâm trí.' },
    { day: 9, titleVi: 'Thở Tactical', titleEn: 'Tactical Breathing', duration: 420, technique: 'tactical', guidance: 'Kỹ thuật quân đội: Hít 4s → Giữ 4s → Thở 4s → Giữ 4s. Nhưng lần này, hình dung bạn đang trong tình huống căng thẳng. Giữ bình tĩnh qua hơi thở.' },
    { day: 10, titleVi: 'Thở Sức Mạnh', titleEn: 'Power Breathing', duration: 480, technique: 'power', guidance: 'Hít sâu 4s → Giữ 7s → Thở ra mạnh bằng miệng 8s (phát âm "Hà"). Lặp lại 10 lần. Cảm nhận sức mạnh bên trong bùng nổ.' },
    { day: 11, titleVi: 'Thở Phục Hồi', titleEn: 'Recovery Breath', duration: 480, technique: 'recovery', guidance: 'Hít vào 4s → Thở ra 8s. Tỷ lệ 1:2. Kích hoạt phó giao cảm tối đa. Dùng sau tập luyện hoặc khi mệt mỏi. 10 vòng.' },
    { day: 12, titleVi: 'Wim Hof Nâng Cao', titleEn: 'Advanced Wim Hof', duration: 600, technique: 'wim_hof', guidance: '30 hơi thở sâu → Giữ không thở 45-60s → Hít giữ 15s. 3 vòng. Mỗi vòng cố gắng giữ lâu hơn. Ghi lại thời gian giữ hơi.' },
    { day: 13, titleVi: 'Thở Coherent', titleEn: 'Coherent Breathing', duration: 480, technique: 'coherent', guidance: 'Hít vào 5.5s → Thở ra 5.5s. Tổng 11s/vòng ≈ 5.5 hơi/phút. Đây là nhịp thở tối ưu cho HRV (Heart Rate Variability). Duy trì 8 phút.' },
    { day: 14, titleVi: 'Tổng Kết Tuần 2', titleEn: 'Week 2 Review', duration: 600, technique: 'combined', guidance: 'Bạn đã thành thạo 8+ kỹ thuật thở. Hôm nay tự do kết hợp. Mục tiêu: 10 phút thở có ý thức. Bạn chọn kỹ thuật, bạn chọn nhịp.' },
    { day: 15, titleVi: 'Thở Tummo', titleEn: 'Tummo Breathing', duration: 600, technique: 'tummo', guidance: 'Kỹ thuật Tây Tạng tạo nhiệt nội: Hít sâu, co cơ bụng dưới, giữ hơi 10s, thở ra chậm. 10 vòng. Cảm nhận nhiệt lan tỏa từ bụng.' },
    { day: 16, titleVi: 'Thở Stress Emergency', titleEn: 'Stress Emergency', duration: 300, technique: 'physiological_sigh', guidance: 'Kỹ thuật Dr. Andrew Huberman: Hít vào bằng mũi → Hít thêm 1 hơi ngắn nữa → Thở ra dài bằng miệng. Chỉ 1-3 lần là đủ giảm stress tức thì.' },
    { day: 17, titleVi: 'Thở Pranayama', titleEn: 'Pranayama Flow', duration: 600, technique: 'pranayama', guidance: 'Kết hợp: Kapalabhati 20 hơi → Nadi Shodhana 5 vòng → Ujjayi (thở có âm thanh) 5 phút. Dòng chảy năng lượng hoàn chỉnh.' },
    { day: 18, titleVi: 'Thở Lạnh', titleEn: 'Cold Exposure Prep', duration: 480, technique: 'cold_prep', guidance: 'Chuẩn bị cho tắm lạnh: 3 vòng Wim Hof → Tắm nước lạnh 30s → Box Breathing trong khi tắm. Nếu chưa sẵn sàng tắm lạnh, chỉ tập thở.' },
    { day: 19, titleVi: 'Thở Hiệu Suất', titleEn: 'Performance Breath', duration: 480, technique: 'performance', guidance: 'Trước cuộc họp/thi đấu: 5 hơi thở sâu → Box Breathing 4 vòng → 3 hơi thở năng lượng → Sẵn sàng. Tổng 3 phút chuẩn bị tinh thần.' },
    { day: 20, titleVi: 'Thở Thiền Kết Hợp', titleEn: 'Breath + Meditation', duration: 600, technique: 'breath_meditation', guidance: 'Thở bụng 2 phút → Box Breathing 3 phút → Chuyển sang quan sát hơi thở tự nhiên 5 phút. Cầu nối giữa breathwork và meditation.' },
    { day: 21, titleVi: 'Tổng Kết Tuần 3', titleEn: 'Week 3 Review', duration: 720, technique: 'combined', guidance: '3 tuần! Bạn đã là chuyên gia hơi thở. Hôm nay: 12 phút tự do. Thử thách: giữ hơi sau Wim Hof trên 60 giây.' },
    { day: 22, titleVi: 'Thở Sáng Tạo', titleEn: 'Creative Breathing', duration: 480, technique: 'creative', guidance: 'Thở chậm 5 phút → Để tâm trí tự do lang thang → Ghi nhận ý tưởng xuất hiện. Nghiên cứu cho thấy thở chậm kích hoạt mạng lưới sáng tạo trong não.' },
    { day: 23, titleVi: 'Thở Cặp Đôi', titleEn: 'Partner Breathing', duration: 480, technique: 'partner', guidance: 'Nếu có partner: ngồi đối diện, đồng bộ hơi thở. Nếu một mình: hình dung đồng bộ với người quan trọng. Kết nối qua hơi thở.' },
    { day: 24, titleVi: 'Thở Marathon', titleEn: 'Breathing Marathon', duration: 900, technique: 'endurance', guidance: 'Thử thách 15 phút liên tục: Box 5 vòng → 4-7-8 5 vòng → Coherent 5 phút → Wim Hof 2 vòng. Bạn có thể làm được!' },
    { day: 25, titleVi: 'Thở Trước Ngủ', titleEn: 'Pre-Sleep Protocol', duration: 600, technique: 'sleep_prep', guidance: 'Protocol ngủ ngon: 4-7-8 6 vòng → Body scan + thở chậm 5 phút → Đếm ngược từ 100, mỗi số 1 hơi thở. Hầu hết sẽ ngủ trước khi đến 0.' },
    { day: 26, titleVi: 'Thở Tỉnh Thức', titleEn: 'Mindful Breathing', duration: 600, technique: 'mindful', guidance: 'Không kỹ thuật, không đếm. Chỉ thở và quan sát. Hơi thở vào — biết. Hơi thở ra — biết. Đơn giản nhưng sâu sắc nhất.' },
    { day: 27, titleVi: 'Thở Cam Kết', titleEn: 'Commitment Breath', duration: 600, technique: 'commitment', guidance: 'Mỗi hơi thở vào: "Tôi cam kết với sức khỏe". Mỗi hơi thở ra: "Tôi buông bỏ điều không cần thiết". 10 phút cam kết với bản thân.' },
    { day: 28, titleVi: 'Tốt Nghiệp Breathwork', titleEn: 'Breathwork Graduation', duration: 720, technique: 'mastery', guidance: 'Bạn đã thành thạo 15+ kỹ thuật thở. Hôm nay: tự thiết kế protocol thở 12 phút của riêng bạn. Đây là kỹ năng suốt đời. Chúc mừng!' }
  ]
};

// Generate sessions for remaining programs using variations
const sleepSessions = sessionTemplates['med-calm-mind'].map((s, i) => ({
  ...s,
  titleVi: ['Thư Giãn Trước Ngủ', 'Body Scan Buổi Tối', 'Thở 4-7-8 Ngủ Ngon', 'Nhạc Thiền Giấc Ngủ', 'Buông Bỏ Ngày Dài', 'Thiền Mơ Màng', 'Tổng Kết Tuần'][i % 7] || s.titleVi,
  titleEn: ['Pre-Sleep Relaxation', 'Evening Body Scan', '4-7-8 Sleep Breath', 'Sleep Sound Bath', 'Release the Day', 'Dream Meditation', 'Week Summary'][i % 7] || s.titleEn,
  technique: ['progressive_relaxation', 'body_scan', '478_breathing', 'sound_bath', 'letting_go', 'yoga_nidra', 'open_awareness'][i % 7] || s.technique
}));

const focusSessions = sessionTemplates['med-calm-mind'].map((s, i) => ({
  ...s,
  titleVi: ['Tập Trung Laser', 'Một Điểm Duy Nhất', 'Đếm Ngược Tập Trung', 'Thiền Công Việc', 'Flow State', 'Tập Trung Sâu', 'Tổng Kết Tuần'][i % 7] || s.titleVi,
  titleEn: ['Laser Focus', 'Single Point', 'Focus Countdown', 'Work Meditation', 'Flow State', 'Deep Focus', 'Week Summary'][i % 7] || s.titleEn,
  technique: ['single_point', 'trataka', 'countdown', 'work_focus', 'flow', 'deep_focus', 'open_awareness'][i % 7] || s.technique
}));

const stressSessions = sessionTemplates['med-calm-mind'].map((s, i) => ({
  ...s,
  titleVi: ['Nhận Biết Stress', 'Thở Giảm Stress', 'Cơ Thể & Stress', 'Tâm Trí Bình Tĩnh', 'Buông Bỏ Lo Âu', 'Stress Thành Động Lực', 'Tổng Kết Tuần'][i % 7] || s.titleVi,
  titleEn: ['Stress Awareness', 'Stress Relief Breath', 'Body & Stress', 'Calm Mind', 'Release Anxiety', 'Stress to Fuel', 'Week Summary'][i % 7] || s.titleEn,
  technique: ['stress_awareness', 'physiological_sigh', 'progressive_relaxation', 'calm_mind', 'anxiety_release', 'reframe', 'open_awareness'][i % 7] || s.technique
}));

sessionTemplates['med-sleep-better'] = sleepSessions;
sessionTemplates['med-warrior-focus'] = focusSessions;
sessionTemplates['med-stress-master'] = stressSessions;

let sessionCount = 0;
for (const [programId, sessions] of Object.entries(sessionTemplates)) {
  for (const s of sessions) {
    await conn.execute(
      `INSERT INTO meditation_sessions (programId, dayNumber, titleVi, titleEn, durationSeconds, guidanceVi, technique)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [programId, s.day, s.titleVi, s.titleEn, s.duration, s.guidance, s.technique]
    );
    sessionCount++;
  }
}
console.log(`  ✓ ${sessionCount} meditation sessions`);

// ========== ROUTINE TEMPLATES ==========
console.log('Seeding routine templates...');

const routines = [
  {
    id: 'routine-5am-warrior',
    nameVi: 'Chiến Binh 5 Giờ Sáng',
    nameEn: 'The 5AM Warrior',
    description: 'Routine buổi sáng dành cho người muốn bắt đầu ngày mạnh mẽ. Kết hợp thiền, tập thể dục và journaling.',
    category: 'morning',
    targetAgeMin: 18, targetAgeMax: 45,
    durationMinutes: 30,
    activities: JSON.stringify([
      { name: 'Uống nước', duration: 60, icon: 'droplets', description: 'Uống 500ml nước ấm ngay khi thức dậy' },
      { name: 'Thiền 5 phút', duration: 300, icon: 'brain', description: 'Box Breathing hoặc thiền tĩnh lặng' },
      { name: 'Stretching', duration: 300, icon: 'activity', description: '5 phút kéo giãn cơ bản' },
      { name: 'Kegel Training', duration: 300, icon: 'zap', description: 'Bài tập Kegel theo level hiện tại' },
      { name: 'Journaling', duration: 300, icon: 'book-open', description: '3 điều biết ơn + mục tiêu hôm nay' },
      { name: 'Tắm lạnh 30s', duration: 60, icon: 'snowflake', description: '30 giây nước lạnh cuối buổi tắm' }
    ]),
    sortOrder: 1
  },
  {
    id: 'routine-stoic-morning',
    nameVi: 'Buổi Sáng Khắc Kỷ',
    nameEn: 'Stoic Morning',
    description: 'Lấy cảm hứng từ triết học Khắc Kỷ. Tập trung vào nhận thức, kiểm soát và chấp nhận.',
    category: 'morning',
    targetAgeMin: 25, targetAgeMax: 60,
    durationMinutes: 20,
    activities: JSON.stringify([
      { name: 'Memento Mori', duration: 120, icon: 'clock', description: 'Nhắc nhở bản thân về sự hữu hạn — sống trọn vẹn hôm nay' },
      { name: 'Thiền Khắc Kỷ', duration: 300, icon: 'brain', description: 'Hình dung ngày tồi tệ nhất có thể xảy ra — và chấp nhận nó' },
      { name: 'Journaling', duration: 300, icon: 'book-open', description: 'Viết: Điều gì trong tầm kiểm soát? Điều gì không?' },
      { name: 'Đọc sách 10 phút', duration: 600, icon: 'book', description: 'Đọc Marcus Aurelius, Seneca, hoặc sách phát triển bản thân' }
    ]),
    sortOrder: 2
  },
  {
    id: 'routine-quick-start',
    nameVi: 'Khởi Động Nhanh',
    nameEn: 'Quick Start',
    description: 'Routine 10 phút cho người bận rộn. Đủ để khởi động ngày hiệu quả.',
    category: 'morning',
    targetAgeMin: 18, targetAgeMax: 60,
    durationMinutes: 10,
    activities: JSON.stringify([
      { name: 'Uống nước', duration: 30, icon: 'droplets', description: 'Uống 1 ly nước' },
      { name: 'Thở Box 3 vòng', duration: 120, icon: 'wind', description: 'Hít 4s-Giữ 4s-Thở 4s-Giữ 4s' },
      { name: 'Stretching nhanh', duration: 180, icon: 'activity', description: '3 phút kéo giãn cơ bản' },
      { name: 'Đặt mục tiêu', duration: 60, icon: 'target', description: '1 mục tiêu quan trọng nhất hôm nay' },
      { name: 'Affirmation', duration: 60, icon: 'star', description: 'Lặp lại 3 lần câu khẳng định tích cực' }
    ]),
    sortOrder: 3
  },
  {
    id: 'routine-evening-wind',
    nameVi: 'Thư Giãn Buổi Tối',
    nameEn: 'Evening Wind-Down',
    description: 'Routine buổi tối giúp thư giãn, phản tư và chuẩn bị giấc ngủ chất lượng.',
    category: 'evening',
    targetAgeMin: 18, targetAgeMax: 60,
    durationMinutes: 20,
    activities: JSON.stringify([
      { name: 'Stretching nhẹ', duration: 300, icon: 'activity', description: '5 phút kéo giãn nhẹ nhàng' },
      { name: 'Journaling tối', duration: 300, icon: 'book-open', description: 'Điều tốt nhất hôm nay + Bài học + Cải thiện' },
      { name: 'Thở 4-7-8', duration: 180, icon: 'wind', description: '4 vòng thở thư giãn' },
      { name: 'Thiền ngủ', duration: 300, icon: 'moon', description: 'Body scan hoặc thiền thư giãn' },
      { name: 'Tắt màn hình', duration: 60, icon: 'smartphone-off', description: 'Đặt điện thoại xa giường' }
    ]),
    sortOrder: 4
  },
  {
    id: 'routine-prime-balance',
    nameVi: 'Cân Bằng Đỉnh Cao',
    nameEn: 'Prime Balance',
    description: 'Dành cho nam 35-45. Tập trung vào phục hồi, cân bằng stress và duy trì sức khỏe.',
    category: 'morning',
    targetAgeMin: 35, targetAgeMax: 50,
    durationMinutes: 25,
    activities: JSON.stringify([
      { name: 'Uống nước chanh', duration: 60, icon: 'droplets', description: 'Nước ấm + chanh giúp tiêu hóa' },
      { name: 'Stretching nhẹ', duration: 420, icon: 'activity', description: '7 phút kéo giãn tập trung lưng và vai' },
      { name: 'Thiền biết ơn', duration: 300, icon: 'heart', description: '5 phút thiền về gia đình và sức khỏe' },
      { name: 'Kegel Training', duration: 300, icon: 'zap', description: 'Duy trì sức khỏe sàn chậu' },
      { name: 'Kế hoạch ngày', duration: 180, icon: 'calendar', description: 'Top 3 ưu tiên hôm nay' }
    ]),
    sortOrder: 5
  },
  {
    id: 'routine-legacy-gentle',
    nameVi: 'Khởi Đầu Nhẹ Nhàng',
    nameEn: 'Gentle Start',
    description: 'Dành cho nam 45+. Nhẹ nhàng, tập trung vào duy trì sức khỏe và sự bình an.',
    category: 'morning',
    targetAgeMin: 45, targetAgeMax: 70,
    durationMinutes: 20,
    activities: JSON.stringify([
      { name: 'Uống trà ấm', duration: 120, icon: 'coffee', description: 'Trà xanh hoặc trà gừng' },
      { name: 'Stretching nhẹ', duration: 300, icon: 'activity', description: '5 phút kéo giãn nhẹ nhàng' },
      { name: 'Thiền tĩnh lặng', duration: 300, icon: 'brain', description: '5 phút ngồi yên, quan sát hơi thở' },
      { name: 'Đi bộ nhẹ', duration: 300, icon: 'footprints', description: '5 phút đi bộ quanh nhà hoặc vườn' },
      { name: 'Biết ơn', duration: 120, icon: 'heart', description: 'Nghĩ về 3 điều biết ơn' }
    ]),
    sortOrder: 6
  }
];

for (const r of routines) {
  await conn.execute(
    `INSERT INTO routine_templates (id, nameVi, nameEn, description, category, targetAgeMin, targetAgeMax, durationMinutes, activities, sortOrder)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
     ON DUPLICATE KEY UPDATE nameVi=VALUES(nameVi)`,
    [r.id, r.nameVi, r.nameEn, r.description, r.category, r.targetAgeMin, r.targetAgeMax, r.durationMinutes, r.activities, r.sortOrder]
  );
}
console.log(`  ✓ ${routines.length} routine templates`);

// ========== 21-DAY CHALLENGES ==========
console.log('Seeding 21-day challenges...');

const challengeList = [
  {
    id: 'challenge-cold-shower',
    nameVi: 'Tắm Lạnh 21 Ngày',
    nameEn: '21-Day Cold Shower',
    description: 'Kết thúc mỗi buổi tắm bằng 30 giây nước lạnh. Tăng dần lên 1-2 phút. Xây dựng ý chí và tăng cường miễn dịch.',
    category: 'discipline',
    durationDays: 21,
    difficulty: 'hard',
    dailyTask: 'Tắm nước lạnh ít nhất 30 giây. Ghi lại thời gian và cảm nhận.',
    rules: 'Phải tắm lạnh mỗi ngày. Bỏ 1 ngày = reset streak. Tắm lạnh = nước dưới 20°C.'
  },
  {
    id: 'challenge-no-phone-morning',
    nameVi: 'Không Điện Thoại Buổi Sáng',
    nameEn: 'No Phone Before 8AM',
    description: 'Không chạm điện thoại trong 1 giờ đầu sau khi thức dậy. Thay bằng thiền, tập thể dục, hoặc đọc sách.',
    category: 'discipline',
    durationDays: 21,
    difficulty: 'medium',
    dailyTask: 'Không mở điện thoại trước 8h sáng (hoặc 1 giờ sau khi thức). Dùng thời gian đó cho routine sáng.',
    rules: 'Alarm clock OK. Nhưng không mở app, không check tin nhắn, không scroll.'
  },
  {
    id: 'challenge-read-30min',
    nameVi: 'Đọc Sách 30 Phút/Ngày',
    nameEn: 'Read 30 Minutes Daily',
    description: 'Đọc ít nhất 30 phút mỗi ngày. Sách phát triển bản thân, kinh doanh, hoặc bất kỳ sách nào có giá trị.',
    category: 'mindset',
    durationDays: 21,
    difficulty: 'easy',
    dailyTask: 'Đọc ít nhất 30 phút. Ghi lại tên sách và số trang đã đọc.',
    rules: 'Audiobook tính. Podcast không tính. Phải là sách/ebook thực sự.'
  },
  {
    id: 'challenge-kegel-streak',
    nameVi: 'Kegel Mỗi Ngày',
    nameEn: 'Daily Kegel Streak',
    description: 'Tập Kegel mỗi ngày trong 21 ngày liên tiếp. Xây dựng nền tảng sức khỏe sàn chậu vững chắc.',
    category: 'fitness',
    durationDays: 21,
    difficulty: 'easy',
    dailyTask: 'Hoàn thành ít nhất 1 chương trình Kegel trong app. Bất kỳ level nào.',
    rules: 'Phải hoàn thành đầy đủ 1 session. Không được bỏ dở.'
  },
  {
    id: 'challenge-stretch-daily',
    nameVi: 'Stretching Mỗi Ngày',
    nameEn: 'Daily Stretch',
    description: 'Kéo giãn cơ thể mỗi ngày trong 21 ngày. Cải thiện linh hoạt và giảm đau mỏi.',
    category: 'fitness',
    durationDays: 21,
    difficulty: 'easy',
    dailyTask: 'Hoàn thành 1 buổi stretching trong app (ít nhất 10 phút).',
    rules: 'Phải hoàn thành đầy đủ session ngày hôm đó trong chương trình stretching.'
  },
  {
    id: 'challenge-meditation-21',
    nameVi: 'Thiền 21 Ngày',
    nameEn: '21-Day Meditation',
    description: 'Thiền mỗi ngày trong 21 ngày. Bắt đầu từ 5 phút, kết thúc ở 15 phút. Xây dựng thói quen tĩnh tâm.',
    category: 'mindset',
    durationDays: 21,
    difficulty: 'medium',
    dailyTask: 'Hoàn thành 1 session thiền trong app. Tối thiểu 5 phút.',
    rules: 'Phải ngồi yên và thực hành. Nghe nhạc thư giãn không tính.'
  },
  {
    id: 'challenge-journal-21',
    nameVi: 'Nhật Ký 21 Ngày',
    nameEn: '21-Day Journal',
    description: 'Viết nhật ký mỗi ngày — sáng hoặc tối. Tăng nhận thức bản thân và theo dõi sự phát triển.',
    category: 'mindset',
    durationDays: 21,
    difficulty: 'easy',
    dailyTask: 'Viết ít nhất 1 entry nhật ký (sáng hoặc tối) trong app.',
    rules: 'Phải điền đủ các trường bắt buộc. Không được để trống.'
  },
  {
    id: 'challenge-no-sugar',
    nameVi: 'Không Đường 21 Ngày',
    nameEn: '21-Day No Sugar',
    description: 'Cắt đường tinh luyện trong 21 ngày. Trái cây OK. Nước ngọt, bánh kẹo, trà sữa — KHÔNG.',
    category: 'health',
    durationDays: 21,
    difficulty: 'hard',
    dailyTask: 'Không ăn/uống đồ có đường tinh luyện. Ghi lại bữa ăn hôm nay.',
    rules: 'Đường tự nhiên trong trái cây OK. Mật ong OK (lượng nhỏ). Nước ngọt, bánh kẹo, trà sữa = FAIL.'
  },
  {
    id: 'challenge-gratitude',
    nameVi: 'Biết Ơn 21 Ngày',
    nameEn: '21-Day Gratitude',
    description: 'Mỗi ngày viết 3 điều biết ơn. Thay đổi góc nhìn, tăng hạnh phúc và giảm stress.',
    category: 'mindset',
    durationDays: 21,
    difficulty: 'easy',
    dailyTask: 'Viết 3 điều biết ơn hôm nay. Phải khác nhau mỗi ngày.',
    rules: 'Không được lặp lại. Mỗi ngày phải tìm 3 điều MỚI để biết ơn.'
  },
  {
    id: 'challenge-early-riser',
    nameVi: 'Dậy Sớm 5h Sáng',
    nameEn: '5AM Early Riser',
    description: 'Thức dậy lúc 5h sáng mỗi ngày trong 21 ngày. Sở hữu buổi sáng = sở hữu cuộc đời.',
    category: 'discipline',
    durationDays: 21,
    difficulty: 'extreme',
    dailyTask: 'Thức dậy trước 5:15 sáng. Chụp ảnh đồng hồ làm bằng chứng.',
    rules: 'Phải thức dậy trước 5:15. Ngủ lại = FAIL. Cuối tuần cũng tính.'
  }
];

for (const c of challengeList) {
  await conn.execute(
    `INSERT INTO challenges (id, nameVi, nameEn, description, category, durationDays, difficulty, dailyTask, rules, sortOrder)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
     ON DUPLICATE KEY UPDATE nameVi=VALUES(nameVi)`,
    [c.id, c.nameVi, c.nameEn, c.description, c.category, c.durationDays, c.difficulty, c.dailyTask, c.rules, challengeList.indexOf(c)]
  );
}
console.log(`  ✓ ${challengeList.length} challenges`);

// ========== SUBSCRIPTION TIERS ==========
console.log('Seeding subscription tiers...');

const tiers = [
  {
    id: 'starter',
    nameVi: 'STARTER',
    nameEn: 'STARTER',
    description: 'Xây nền tảng — Dành cho 18-24 tuổi. Kegel + Stretching + Academy + Basic Meditation.',
    targetAgeMin: 18, targetAgeMax: 24,
    priceWeekly: 49000, priceMonthly: 149000, priceQuarterly: 349000, priceYearly: 999000,
    features: JSON.stringify(['kegel_all_levels', 'stretching_full', 'academy_full', 'meditation_basic', 'journal_basic', 'habits_5']),
    color: '#14b8a6', sortOrder: 1
  },
  {
    id: 'growth',
    nameVi: 'GROWTH',
    nameEn: 'GROWTH',
    description: 'Tăng tốc phát triển — Dành cho 25-34 tuổi. Tất cả STARTER + Routines + Challenges + AI Coach basic.',
    targetAgeMin: 25, targetAgeMax: 34,
    priceWeekly: 79000, priceMonthly: 249000, priceQuarterly: 599000, priceYearly: 1699000,
    features: JSON.stringify(['kegel_all_levels', 'stretching_full', 'academy_full', 'meditation_unlimited', 'journal_full', 'habits_unlimited', 'routines_full', 'challenges_unlimited', 'ai_coach_basic', 'breathwork_full', 'analytics']),
    color: '#3b82f6', sortOrder: 2
  },
  {
    id: 'prime',
    nameVi: 'PRIME',
    nameEn: 'PRIME',
    description: 'Đỉnh cao cân bằng — Dành cho 35-44 tuổi. Tất cả GROWTH + AI Coach advanced + Stress Management + Sleep.',
    targetAgeMin: 35, targetAgeMax: 44,
    priceWeekly: 99000, priceMonthly: 349000, priceQuarterly: 799000, priceYearly: 2399000,
    features: JSON.stringify(['kegel_all_levels', 'stretching_full', 'academy_full', 'meditation_unlimited', 'journal_full', 'habits_unlimited', 'routines_full', 'challenges_unlimited', 'ai_coach_advanced', 'breathwork_full', 'analytics', 'stress_management', 'sleep_optimization', 'priority_support', 'exclusive_content']),
    color: '#8b5cf6', sortOrder: 3
  },
  {
    id: 'legacy',
    nameVi: 'LEGACY',
    nameEn: 'LEGACY',
    description: 'Duy trì & truyền cảm hứng — Dành cho 45+ tuổi. Tất cả PRIME + Gentle Programs + Health Advisor + Community Elder.',
    targetAgeMin: 45, targetAgeMax: 99,
    priceWeekly: 129000, priceMonthly: 449000, priceQuarterly: 999000, priceYearly: 2999000,
    features: JSON.stringify(['kegel_all_levels', 'stretching_full', 'academy_full', 'meditation_unlimited', 'journal_full', 'habits_unlimited', 'routines_full', 'challenges_unlimited', 'ai_coach_advanced', 'breathwork_full', 'analytics', 'stress_management', 'sleep_optimization', 'priority_support', 'exclusive_content', 'gentle_programs', 'health_advisor', 'community_elder', 'wisdom_library']),
    color: '#f59e0b', sortOrder: 4
  }
];

for (const t of tiers) {
  await conn.execute(
    `INSERT INTO subscription_tiers (id, nameVi, nameEn, description, targetAgeMin, targetAgeMax, priceWeekly, priceMonthly, priceQuarterly, priceYearly, features, color, sortOrder)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
     ON DUPLICATE KEY UPDATE nameVi=VALUES(nameVi)`,
    [t.id, t.nameVi, t.nameEn, t.description, t.targetAgeMin, t.targetAgeMax, t.priceWeekly, t.priceMonthly, t.priceQuarterly, t.priceYearly, t.features, t.color, t.sortOrder]
  );
}
console.log(`  ✓ ${tiers.length} subscription tiers`);

console.log('\n✅ All seed data complete!');
await conn.end();
