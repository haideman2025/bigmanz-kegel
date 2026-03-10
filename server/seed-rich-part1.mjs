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

// === NOFAP-21 ===
console.log('Updating nofap-21...');
await u('nofap-21', 1, "## Ngày 1: Thiết Lập Nền Tảng\n\nHôm nay là ngày đầu tiên — ngày quan trọng nhất. Não bộ đã quen với dopamine dễ dãi từ PMO. Hôm nay bắt đầu 'reset' hệ thống phần thưởng.\n\n### Khoa học đằng sau:\nKhi xem nội dung kích thích, não tiết dopamine gấp 2-3 lần bình thường. Theo thời gian, não cần liều cao hơn → giảm nhạy cảm với niềm vui tự nhiên.\n\n### Hôm nay cần làm:\n- Xóa toàn bộ nội dung 18+ trên thiết bị\n- Cài app chặn (BlockSite, Cold Turkey)\n- Viết 3 lý do muốn thay đổi\n- Tập 20 phút thể dục",
  [{step:1,instruction:"Xóa toàn bộ bookmark, history, app 18+",duration:"10 phút",tip:"Đừng 'xem lần cuối' — xóa ngay"},{step:2,instruction:"Cài BlockSite hoặc Cold Turkey trên tất cả thiết bị",duration:"5 phút",tip:"Chặn cả Reddit NSFW, Twitter media"},{step:3,instruction:"Viết 3 lý do muốn thay đổi vào nhật ký",duration:"5 phút",tip:"Đọc lại mỗi khi muốn bỏ cuộc"},{step:4,instruction:"Tập thể dục 20 phút: 10 push-up + 10 squat × 4 set",duration:"20 phút",tip:"Khi urge lên → tập ngay"},{step:5,instruction:"Tắm nước mát trước khi ngủ",duration:"3 phút",tip:"Giảm kích thích, ngủ ngon hơn"}],
  "Bắt đầu reset dopamine receptor. Tăng ý chí bằng hành động cụ thể.", "Kẻ mạnh không phải người không bao giờ ngã, mà là người luôn đứng dậy.");

await u('nofap-21', 2, "## Ngày 2: Nhận Diện Trigger\n\nHôm nay tập trung vào **trigger** — tình huống khiến bạn muốn quay lại thói quen cũ.\n\n### 5 Trigger phổ biến:\n1. **Buồn chán** — Không có gì làm → tìm kích thích\n2. **Stress** — Áp lực → tìm giải tỏa nhanh\n3. **Cô đơn** — Thiếu kết nối → tìm kết nối giả\n4. **Mệt mỏi** — Ý chí yếu → dễ sa ngã\n5. **Trước khi ngủ** — Nằm một mình + điện thoại\n\n### Kỹ thuật HALT:\nKhi urge xuất hiện, hỏi: **H**ungry, **A**ngry, **L**onely, hay **T**ired? Giải quyết nhu cầu thật.",
  [{step:1,instruction:"Liệt kê 5 tình huống bạn hay sa ngã nhất",duration:"5 phút",tip:"Thành thật với bản thân"},{step:2,instruction:"Viết kế hoạch thay thế cho mỗi trigger",duration:"10 phút",tip:"VD: Buồn chán → đọc sách"},{step:3,instruction:"Thực hành kỹ thuật HALT khi urge xuất hiện",duration:"Cả ngày",tip:"Dán giấy nhắc HALT lên bàn"},{step:4,instruction:"Tập Kegel 3 set × 10 reps trên app",duration:"5 phút",tip:"Tăng kiểm soát cơ sàn chậu"},{step:5,instruction:"Thiền 5 phút trước khi ngủ",duration:"5 phút",tip:"Quan sát suy nghĩ, không phán xét"}]);

await u('nofap-21', 3, "## Ngày 3: Chuyển Hóa Năng Lượng\n\nNgày 3 thường khó nhất. Testosterone tăng, năng lượng dồn nén. Bí quyết: **chuyển hóa** thay vì **kìm nén**.\n\n### Kỹ thuật chuyển hóa:\n- **Thể dục cường độ cao**: 50 burpees hoặc sprint 5 phút\n- **Tắm lạnh**: 30 giây giảm kích thích ngay\n- **Hít thở 4-7-8**: Hít 4s, giữ 7s, thở 8s\n- **Sáng tạo**: Vẽ, viết, chơi nhạc",
  [{step:1,instruction:"Sáng: 50 burpees hoặc 5 phút jump rope",duration:"10 phút",tip:"Đổ mồ hôi = giải phóng năng lượng"},{step:2,instruction:"Khi urge: Thở 4-7-8 × 5 lần",duration:"3 phút",tip:"Hít mũi 4s, giữ 7s, thở miệng 8s"},{step:3,instruction:"Chiều: Tắm nước mát 1 phút",duration:"1 phút",tip:"Tập trung vào cảm giác tỉnh táo"},{step:4,instruction:"Tối: Viết nhật ký — hôm nay khó ở đâu?",duration:"5 phút",tip:"Viết ra giúp xử lý cảm xúc"},{step:5,instruction:"Đặt điện thoại xa giường khi ngủ",duration:"30 giây",tip:"Loại bỏ trigger lớn nhất"}]);

await u('nofap-21', 4, "## Ngày 4: Xây Dựng Routine Mới\n\nBộ não ghét khoảng trống. Khi bỏ thói quen cũ, PHẢI thay bằng thói quen mới.\n\n### Morning Routine (30 phút):\n1. Dậy ngay khi chuông kêu\n2. Uống 500ml nước\n3. 10 phút tập thể dục\n4. 5 phút thiền\n5. 5 phút đọc sách\n\n### Evening Routine (20 phút):\n1. Tắt điện thoại 1 tiếng trước ngủ\n2. Đọc sách giấy 15 phút\n3. Viết 3 điều biết ơn\n4. Kegel 3 set trước ngủ",
  [{step:1,instruction:"Viết Morning Routine 30 phút của bạn",duration:"5 phút",tip:"Bắt đầu đơn giản"},{step:2,instruction:"Thực hành Morning Routine ngay sáng nay",duration:"30 phút",tip:"Không cần hoàn hảo"},{step:3,instruction:"Viết Evening Routine 20 phút",duration:"5 phút",tip:"Tập trung giảm kích thích"},{step:4,instruction:"Tập Kegel trên app",duration:"5 phút",tip:"Kegel giúp kiểm soát sinh lý"},{step:5,instruction:"Đặt alarm cho routine sáng mai",duration:"1 phút",tip:"Chuẩn bị từ tối"}]);

await u('nofap-21', 5, "## Ngày 5: Hiểu Về Flatline\n\nMột số người trải qua 'flatline' — cảm thấy trống rỗng, mất hứng thú. Đây là DẤU HIỆU TỐT — não đang reset.\n\n### Flatline là gì?\n- Não điều chỉnh lại receptor dopamine\n- Cảm xúc tạm thời 'phẳng'\n- Kéo dài vài ngày đến vài tuần\n- HOÀN TOÀN BÌNH THƯỜNG\n\n### Cách vượt qua:\n- Tiếp tục routine\n- Tập thể dục (tăng endorphin)\n- Kết nối với người thật\n- Nhắc: 'Đây là quá trình chữa lành'",
  [{step:1,instruction:"Đọc về flatline — hiểu đây là bình thường",duration:"5 phút",tip:"Kiến thức giúp không hoảng"},{step:2,instruction:"Tập thể dục 20 phút",duration:"20 phút",tip:"Endorphin thay thế dopamine giả"},{step:3,instruction:"Gọi điện cho 1 người bạn thật",duration:"10 phút",tip:"Kết nối thật > kết nối ảo"},{step:4,instruction:"Thiền 10 phút trên app BIG MANZ",duration:"10 phút",tip:"Chọn 'Tĩnh lặng nội tâm'"},{step:5,instruction:"Viết nhật ký: cảm xúc hôm nay?",duration:"5 phút",tip:"Ghi nhận, không phán xét"}]);

await u('nofap-21', 6, "## Ngày 6: Kết Nối Xã Hội\n\nNăng lượng tình dục khi chuyển hóa biến thành sức hút xã hội. Hôm nay kết nối thật.\n\n### Bài tập:\n- Nói chuyện với 3 người lạ\n- Gọi điện 1 người bạn lâu không liên lạc\n- Tập eye contact 3 giây\n- Tập Kegel 3 set trên app",
  [{step:1,instruction:"Nói chuyện với 3 người lạ trong ngày",duration:"Cả ngày",tip:"Bắt đầu bằng câu hỏi đơn giản"},{step:2,instruction:"Gọi điện 1 người bạn cũ",duration:"10 phút",tip:"Kết nối thật > ảo"},{step:3,instruction:"Tập eye contact 3 giây",duration:"Cả ngày",tip:"Tự tin nhìn vào mắt"},{step:4,instruction:"Tập Kegel 3 set × 10 reps",duration:"5 phút",tip:"Duy trì routine"},{step:5,instruction:"Ghi nhật ký: cảm giác khi kết nối thật",duration:"5 phút",tip:"So sánh với kết nối ảo"}]);

await u('nofap-21', 7, "## Ngày 7: Tuần 1 Hoàn Thành! 🎉\n\nChúc mừng! Tuần đầu — tuần khó nhất — đã qua. Testosterone tăng **45.7%** sau 7 ngày (Journal of Zhejiang University).\n\n### Thay đổi cảm nhận:\n- Năng lượng tăng rõ rệt\n- Giọng nói trầm hơn\n- Tự tin hơn trong giao tiếp\n- Ngủ sâu hơn\n- Tập trung tốt hơn",
  [{step:1,instruction:"Tự thưởng: làm điều bạn thích (ăn ngon, xem phim hay)",duration:"Tùy",tip:"Thưởng lành mạnh"},{step:2,instruction:"Ghi lại 3 thay đổi tích cực sau 7 ngày",duration:"5 phút",tip:"So sánh với ngày 1"},{step:3,instruction:"HIIT 15 phút",duration:"15 phút",tip:"Đốt năng lượng dư"},{step:4,instruction:"Chia sẻ thành tích với 1 người tin tưởng",duration:"5 phút",tip:"Accountability partner"},{step:5,instruction:"Lập kế hoạch tuần 2",duration:"10 phút",tip:"Viết ra, dán lên tường"}],
  "Testosterone peak 45.7%. Dopamine receptor bắt đầu phục hồi.", "7 ngày. Bạn đã chứng minh mình mạnh hơn bản năng.");

for (const [day, content] of Object.entries({
  8: "## Ngày 8: Tập Trung Sâu\n\nSau 1 tuần, khả năng tập trung cải thiện. Thử deep work session.\n\n### Deep Work Protocol:\n- Chọn 1 task quan trọng\n- Tắt mọi notification\n- Pomodoro: 25 phút focus + 5 phút nghỉ × 4 rounds\n- Không check phone giữa các round",
  9: "## Ngày 9: Dinh Dưỡng Cho Testosterone\n\nChế độ ăn ảnh hưởng trực tiếp đến testosterone.\n\n### Thực phẩm tăng T:\n- **Trứng** — cholesterol tốt → nguyên liệu tạo T\n- **Cá hồi** — omega-3 giảm viêm\n- **Rau xanh đậm** — magnesium\n- **Hạt bí** — zinc = khoáng chất #1 cho T\n- **Tỏi** — allicin giảm cortisol",
  10: "## Ngày 10: Milestone — 10 Ngày!\n\nGần nửa đường. Hôm nay reflect và củng cố.\n\n### 10 ngày thay đổi:\n- Giấc ngủ sâu hơn\n- Mắt sáng, da đẹp hơn\n- Giọng nói tự tin\n- Năng lượng ổn định\n- Ít anxiety hơn\n\nChụp selfie so sánh với ngày 1!",
  11: "## Ngày 11: Quản Lý Stress\n\nStress là trigger #1 cho relapse.\n\n### 5 kỹ thuật anti-stress:\n1. **Box breathing**: 4-4-4-4\n2. **Progressive muscle relaxation**: Căng 5s rồi thả\n3. **Grounding 5-4-3-2-1**: 5 thấy, 4 chạm, 3 nghe, 2 ngửi, 1 nếm\n4. **Journaling**: Viết ra stress\n5. **Movement**: Đi bộ 10 phút ngoài trời",
  12: "## Ngày 12: Năng Lượng Sáng Tạo\n\nNapoleon Hill gọi đây là 'sexual transmutation' — chuyển hóa năng lượng tình dục thành sáng tạo.\n\n### Bài tập:\n- Viết 500 từ về bất kỳ chủ đề nào\n- Vẽ/sketch 15 phút\n- Brainstorm 20 ý tưởng kinh doanh\n- Học 1 kỹ năng mới 30 phút",
  13: "## Ngày 13: Kết Nối Sâu\n\nNếu có partner: kết nối cảm xúc thay vì thể xác. Nếu single: tập giao tiếp sâu.\n\n### Bài tập:\n- Nói chuyện 30 phút không điện thoại\n- Chia sẻ 1 điều chưa từng nói\n- Lắng nghe active: không ngắt lời\n- Ghi nhật ký về kết nối hôm nay",
  14: "## Ngày 14: 2 Tuần — Não Bộ Đang Reset\n\nDopamine receptor phục hồi 30-40%. Bạn cảm nhận niềm vui từ những điều đơn giản.\n\n### Thay đổi sinh học:\n- Dopamine sensitivity tăng 30-40%\n- Prefrontal cortex mạnh hơn\n- Amygdala bớt chi phối\n- Testosterone ổn định cao\n\nTập semen retention meditation — tập trung đan điền.",
  15: "## Ngày 15: Giữa Đường — Đánh Giá\n\n71% hành trình. Self-assessment:\n- Năng lượng: 1-10?\n- Tự tin: 1-10?\n- Tập trung: 1-10?\n- Chất lượng giấc ngủ: 1-10?\n- Kiểm soát urge: 1-10?\n\nSo sánh với ngày 1.",
  16: "## Ngày 16: Mindfulness Nâng Cao\n\nBody scan meditation — quét từng phần cơ thể.\n\n### Cách thực hiện:\nNằm ngửa, mắt nhắm. Quét từ đỉnh đầu xuống ngón chân. Chú ý mọi cảm giác: nóng, lạnh, ngứa, đau, thoải mái. Không phán xét, chỉ quan sát. 15 phút.",
  17: "## Ngày 17: Accountability\n\nCó accountability partner tăng tỷ lệ thành công 65%.\n\n### Bài tập:\n- Chia sẻ hành trình với 1 người tin tưởng\n- Tham gia cộng đồng self-improvement online\n- Check-in trên app BIG MANZ\n- Viết cam kết cho 4 ngày còn lại",
  18: "## Ngày 18: Visualization\n\nHình dung bản thân sau 21 ngày, 90 ngày, 1 năm.\n\n### Bài tập:\n- Nhắm mắt 10 phút\n- Hình dung bản thân tự tin, khỏe mạnh, thành công\n- Cảm nhận cảm xúc như đang sống trong hình ảnh đó\n- Viết 5 mục tiêu cụ thể cho 90 ngày tới",
  19: "## Ngày 19: Giấc Ngủ Tối Ưu\n\nGiấc ngủ ảnh hưởng trực tiếp đến testosterone và ý chí.\n\n### Sleep hygiene:\n- Ngủ cùng giờ mỗi ngày (±30 phút)\n- Phòng tối hoàn toàn\n- Nhiệt độ 18-22°C\n- Không screen 1 giờ trước ngủ\n- Không caffeine sau 2PM",
  20: "## Ngày 20: Ngày Cuối Trước Đích\n\nChỉ còn 1 ngày! Duy trì routine và chuẩn bị.\n\n### Reflection:\n- Bạn đã thay đổi thế nào trong 20 ngày?\n- Điều gì khó nhất? Vượt qua thế nào?\n- Bạn muốn tiếp tục sau 21 ngày không?\n- Viết reflection dài, chuẩn bị celebration",
  21: "## Ngày 21: HOÀN THÀNH! 🏆\n\n21 ngày — thói quen mới hình thành! Nghiên cứu Dr. Maxwell Maltz: 21 ngày = thời gian tối thiểu.\n\n### Bạn đã đạt:\n- ✅ Reset dopamine receptor\n- ✅ Tăng testosterone và năng lượng\n- ✅ Xây dựng ý chí thép\n- ✅ Routine sáng/tối lành mạnh\n- ✅ Kỹ năng kiểm soát bản năng\n\nMục tiêu tiếp: 90 ngày (full reboot)."
})) {
  await u('nofap-21', parseInt(day), content);
}
console.log('  nofap-21 done ✓');

// === MEDITATION-21 ===
console.log('Updating meditation-21...');
for (const [day, content] of Object.entries({
  1: "## Ngày 1: Hơi Thở Đầu Tiên\n\nThiền không phải ngồi yên không nghĩ gì. Thiền là **quan sát** suy nghĩ mà không bị cuốn theo. Hôm nay chỉ 5 phút.\n\n### Kỹ thuật cơ bản:\n- Ngồi thoải mái, lưng thẳng\n- Nhắm mắt hoặc nhìn xuống 45°\n- Tập trung vào hơi thở: không khí vào mũi, bụng phồng, không khí ra\n- Khi tâm trí lang thang → nhẹ nhàng đưa về hơi thở\n- Không phán xét khi mất tập trung",
  2: "## Ngày 2: Đếm Hơi Thở\n\nĐếm hơi thở từ 1-10, rồi lặp lại. Mỗi lần mất đếm = bình thường.\n\n### Tại sao đếm?\nĐếm cho tâm trí 'nhiệm vụ nhỏ', giảm suy nghĩ lan man. Harvard: tâm trí lang thang 47% thời gian thức — đếm giảm con số này.",
  3: "## Ngày 3: Body Scan Cơ Bản\n\nQuét qua từng phần cơ thể, chú ý cảm giác.\n\n### Cách thực hiện:\nĐỉnh đầu → trán → mắt → hàm → cổ → vai → cánh tay → bàn tay → ngực → bụng → hông → đùi → đầu gối → bắp chân → bàn chân. Mỗi vùng 15-20 giây.",
  4: "## Ngày 4: Thiền Với Âm Thanh\n\nThiền với ambient sound. Mở app BIG MANZ → chọn scene (ocean/rain/forest). Tập trung vào âm thanh thay vì hơi thở. 7 phút.",
  5: "## Ngày 5: Thiền Đi Bộ\n\nWalking meditation — đi chậm, chú ý từng bước: gót chạm → bàn chân lăn → ngón chân đẩy. Đếm bước 1-10, lặp lại. 10 phút.",
  6: "## Ngày 6: Thiền Với Mantra\n\nMantra đơn giản: 'Tôi bình an' (hít vào 'Tôi', thở ra 'bình an'). Hoặc 'Om'. Lặp thầm trong đầu, 7 phút.",
  7: "## Ngày 7: Tuần 1 — Nâng Lên 10 Phút 🧘\n\nYale: 1 tuần thiền đều đặn → Default Mode Network giảm hoạt động.\n\n### Kết hợp:\n- 3 phút đếm hơi thở\n- 4 phút body scan\n- 3 phút open awareness",
  8: "## Ngày 8: Thiền Buổi Sáng\n\nThiền ngay khi thức dậy — trước khi check phone. Não ở alpha state, rất dễ đi vào thiền.\n\n### Protocol:\n- Ngồi dậy, không check phone\n- 10 phút thiền đếm hơi thở\n- Sau đó mới bắt đầu ngày",
  9: "## Ngày 9: Thiền Với Nến (Trataka)\n\nĐặt nến ngang tầm mắt, cách 50cm. Nhìn ngọn lửa không chớp mắt. Khi mắt mỏi → nhắm mắt, quan sát hình ảnh sau võng mạc. 10 phút.",
  10: "## Ngày 10: Milestone — Thiền Gratitude\n\n10 ngày! Kết hợp thiền + gratitude.\n\n- 3 phút ổn định hơi thở\n- 7 phút: nghĩ 5 điều biết ơn, cảm nhận từng điều\n- Cảm nhận warmth trong ngực\n- Kết thúc với nụ cười nhẹ",
  11: "## Ngày 11: Thiền Với Cảm Xúc (RAIN)\n\nKhi cảm xúc mạnh xuất hiện, ngồi với nó.\n\n### Kỹ thuật RAIN:\n- **R**ecognize: Nhận ra cảm xúc\n- **A**llow: Cho phép tồn tại\n- **I**nvestigate: Cảm giác ở đâu trong cơ thể?\n- **N**on-identify: 'Mình không phải cơn giận'",
  12: "## Ngày 12: Thiền Visualization\n\nHình dung nơi an toàn, bình yên. Thêm chi tiết: màu sắc, âm thanh, mùi hương, cảm giác. Ở đó 10 phút. Đây là 'safe space' bạn quay lại bất cứ lúc nào.",
  13: "## Ngày 13: Thiền Với Nhạc\n\nBinaural beats 432Hz/528Hz, singing bowl Tây Tạng, hoặc nature sounds trên app BIG MANZ. Để nhạc dẫn dắt, 10 phút.",
  14: "## Ngày 14: Metta Meditation (Loving-Kindness)\n\n### Protocol:\n1. Gửi đến bản thân: 'Mong tôi được hạnh phúc, khỏe mạnh, bình an'\n2. Gửi đến người thân\n3. Gửi đến người trung lập\n4. Gửi đến người khó chịu\n5. Gửi đến tất cả chúng sinh\n15 phút.",
  15: "## Ngày 15: Nâng Lên 15 Phút\n\nKết hợp nhiều kỹ thuật:\n- 3 phút đếm hơi thở\n- 5 phút body scan\n- 4 phút open awareness\n- 3 phút metta",
  16: "## Ngày 16: Mindfulness Trong Hoạt Động\n\nThiền không chỉ trên cushion.\n\n### Mindful activities:\n- Ăn mindful: nhai chậm, cảm nhận vị\n- Rửa bát mindful: cảm nhận nước, xà phòng\n- Đi bộ mindful: cảm nhận từng bước\n- Nói chuyện mindful: lắng nghe 100%",
  17: "## Ngày 17: Yoga Nidra\n\n'Giấc ngủ có ý thức' — thư giãn sâu.\n\n### Protocol:\n- Nằm ngửa, tay xuôi\n- Body scan chậm từ chân lên đầu\n- Đếm ngược từ 27 xuống 1\n- Thường ngủ trước khi đếm xong",
  18: "## Ngày 18: Self-Inquiry Meditation\n\nHỏi 'Tôi là ai?' và ngồi với câu hỏi.\n\n- Ngồi yên, ổn định 3 phút\n- Hỏi thầm: 'Tôi là ai?'\n- Không tìm câu trả lời logic\n- Quan sát những gì xuất hiện\n- 15 phút",
  19: "## Ngày 19: Compassion Nâng Cao\n\nMở rộng Metta — gửi từ bi đến cả người bạn không thích.\n\n- 5 phút: metta cho bản thân\n- 5 phút: metta cho người thân\n- 5 phút: metta cho người có conflict\n- 'Mong họ được hạnh phúc, dù chúng tôi khác biệt'",
  20: "## Ngày 20: Chuẩn Bị Ngày Cuối\n\nThiền với ý định: 'Thiền sẽ là phần không thể thiếu trong cuộc sống.'\n\n- 5 phút ổn định\n- 10 phút: nhìn lại 20 ngày\n- 5 phút: đặt ý định cho tương lai\n- Gratitude cho bản thân đã kiên trì",
  21: "## Ngày 21: HOÀN THÀNH! 🏆\n\n21 ngày thiền — thói quen thay đổi cuộc đời. Harvard Medical School: 8 tuần thiền thay đổi cấu trúc não.\n\n### Đạt được:\n- ✅ 21 ngày thiền liên tục\n- ✅ Nhiều kỹ thuật: đếm, body scan, metta, mantra, visualization\n- ✅ Từ 5 phút → 15-20 phút\n- ✅ Tâm trí tĩnh lặng, tập trung hơn"
})) {
  await u('meditation-21', parseInt(day), content);
}
console.log('  meditation-21 done ✓');

await conn.end();
console.log('Part 1 complete!');
