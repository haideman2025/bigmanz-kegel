import mysql from 'mysql2/promise';
const conn = await mysql.createConnection(process.env.DATABASE_URL);

async function u(cid, day, content) {
  await conn.query(`UPDATE challenge_guides SET contentVi = ? WHERE challengeId = ? AND dayNumber = ?`, [content, cid, day]);
}

// === EARLY-RISE-21 ===
console.log('Updating early-rise-21...');
const earlyDays = {
  1: "## Ngày 1: Sớm Hơn 15 Phút\n\nKhông cần dậy 5AM ngay. Hôm nay chỉ sớm hơn 15 phút so với bình thường.\n\n### Protocol:\n- Đặt alarm sớm hơn 15 phút\n- Đặt xa giường (phải đứng dậy tắt)\n- Ngay khi dậy: uống 500ml nước\n- Mở cửa sổ/ra ngoài 5 phút (ánh sáng reset circadian rhythm)\n- KHÔNG check phone 10 phút đầu\n\n### Tại sao dậy sớm?\n- Tim Cook (Apple): 3:45AM\n- Dwayne Johnson: 4:00AM\n- Jocko Willink: 4:30AM\n- Thời gian yên tĩnh = productive nhất",
  2: "## Ngày 2: Sớm Hơn 30 Phút\n\nTăng thêm 15 phút. Tổng: sớm hơn 30 phút.\n\n### Morning routine 30 phút:\n- 5 phút: Nước + ánh sáng\n- 10 phút: Tập thể dục nhẹ\n- 10 phút: Đọc sách\n- 5 phút: Plan ngày\n\n### Tips ngủ sớm hơn:\n- Tắt screen 1 giờ trước ngủ\n- Phòng tối + mát (18-22°C)\n- Không caffeine sau 2PM\n- Magnesium trước ngủ",
  3: "## Ngày 3: Evening Routine\n\nRoutine tối quyết định chất lượng sáng.\n\n### Evening protocol:\n- 9PM: Tắt mọi screen\n- 9:15: Chuẩn bị quần áo ngày mai\n- 9:30: Đọc sách 20 phút\n- 9:50: Viết 3 điều biết ơn\n- 10PM: Ngủ\n\nConsistency > intensity. Ngủ/dậy cùng giờ mỗi ngày.",
  4: "## Ngày 4: Morning Sunlight\n\nÁnh sáng mặt trời buổi sáng reset đồng hồ sinh học.\n\n### Protocol:\n- Ra ngoài 10 phút ngay khi dậy\n- Không đeo kính râm (để ánh sáng vào mắt)\n- Đi bộ hoặc stretching ngoài trời\n- Andrew Huberman: '10 phút morning sunlight = melatonin tối tốt hơn'\n\n### Khoa học:\n- Ánh sáng 10,000 lux → suppress melatonin\n- Set circadian clock cho 16 giờ tới\n- Tăng cortisol buổi sáng (tốt!) = tỉnh táo",
  5: "## Ngày 5: Sớm Hơn 45 Phút\n\nTăng dần — hôm nay sớm hơn 45 phút.\n\n### Morning routine 45 phút:\n- 5 phút: Nước + ánh sáng\n- 10 phút: Tập thể dục\n- 10 phút: Thiền\n- 15 phút: Đọc sách\n- 5 phút: Plan ngày\n\nBạn đã có 45 phút bonus mỗi ngày = 273 giờ/năm = 11 ngày extra!",
  6: "## Ngày 6: Weekend Early Rise\n\nThử thách thật sự: dậy sớm vào cuối tuần.\n\n### Tips:\n- Giữ cùng giờ dậy (±30 phút)\n- Thưởng bản thân: bữa sáng ngon\n- Dùng thời gian bonus cho hobby\n- Không 'ngủ bù' — phá routine\n\nNgủ bù cuối tuần = social jet lag → mệt hơn.",
  7: "## Ngày 7: Tuần 1 — Reflect ⏰\n\n7 ngày dậy sớm! Ghi nhận:\n- Năng lượng sáng: 1-10?\n- Productivity: tăng bao nhiêu %?\n- Mood: tốt hơn?\n- Giấc ngủ: sâu hơn?\n\nTự thưởng: bữa sáng yêu thích.",
  8: "## Ngày 8: Caffeine Strategy\n\nDùng caffeine đúng cách để hỗ trợ dậy sớm.\n\n### Protocol:\n- Không uống cà phê ngay khi dậy (đợi 90 phút)\n- Cortisol tự nhiên cao nhất 6-8AM → không cần caffeine\n- Uống cà phê 9-10AM\n- Cắt caffeine sau 2PM\n- Caffeine half-life = 5-6 giờ",
  9: "## Ngày 9: Sớm Hơn 1 Tiếng\n\nMilestone: 1 tiếng sớm hơn!\n\n### Morning routine 60 phút:\n- 10 phút: Nước + ánh sáng + stretching\n- 15 phút: Tập thể dục\n- 10 phút: Thiền\n- 15 phút: Đọc/học\n- 10 phút: Plan + journal\n\n1 tiếng/ngày = 365 giờ/năm = 15 ngày extra!",
  10: "## Ngày 10: Milestone — Nap Strategy\n\nDậy sớm + nap đúng cách = tối ưu.\n\n### Power nap protocol:\n- 20 phút (không hơn!)\n- 1-3PM (circadian dip tự nhiên)\n- Uống cà phê trước nap (caffeine nap)\n- Đặt alarm\n- Tối hoàn toàn + yên tĩnh",
  11: "## Ngày 11: Temperature Hack\n\nNhiệt độ cơ thể ảnh hưởng đến giấc ngủ.\n\n### Tips:\n- Tắm nước ấm 1-2 giờ trước ngủ (body cooling effect)\n- Phòng ngủ 18-20°C\n- Tất chân nếu lạnh (giãn mạch = ngủ nhanh)\n- Sáng: tắm mát để tỉnh táo",
  12: "## Ngày 12: Digital Sunset\n\nTắt mọi screen 2 giờ trước ngủ.\n\n### Thay thế:\n- Đọc sách giấy\n- Nói chuyện với gia đình\n- Stretching/yoga\n- Journaling\n- Board game\n\nBlue light suppress melatonin 50% (Harvard Medical School).",
  13: "## Ngày 13: Meal Timing\n\nĂn đúng giờ hỗ trợ circadian rhythm.\n\n### Protocol:\n- Ăn sáng trong 1 giờ đầu sau dậy\n- Ăn tối trước 7PM\n- Không ăn 3 giờ trước ngủ\n- Intermittent fasting 16:8 nếu phù hợp",
  14: "## Ngày 14: 2 Tuần — Sleep Score\n\nĐánh giá chất lượng giấc ngủ:\n- Thời gian ngủ: ___ giờ\n- Thời gian để ngủ: ___ phút\n- Số lần thức giấc: ___\n- Cảm giác khi dậy: 1-10\n- So sánh với trước thử thách",
  15: "## Ngày 15: Accountability Partner\n\nRủ 1 người cùng dậy sớm.\n\n### Cách làm:\n- Nhắn tin cho nhau khi dậy\n- Chia sẻ morning routine\n- Cùng tập thể dục online\n- Accountability tăng success rate 65%",
  16: "## Ngày 16: Optimize Bedroom\n\nPhòng ngủ = sanctuary.\n\n### Checklist:\n- Tối hoàn toàn (rèm blackout)\n- Yên tĩnh (earplug nếu cần)\n- Mát (18-20°C)\n- Sạch sẽ, gọn gàng\n- Không TV, không bàn làm việc\n- Mùi hương nhẹ (lavender)",
  17: "## Ngày 17: Miracle Morning\n\nHal Elrod's SAVERS:\n- **S**ilence (thiền): 5 phút\n- **A**ffirmations: 5 phút\n- **V**isualization: 5 phút\n- **E**xercise: 10 phút\n- **R**eading: 10 phút\n- **S**cribing (viết): 5 phút\n\nTổng: 40 phút. Thử hôm nay!",
  18: "## Ngày 18: Supplement Stack\n\nHỗ trợ giấc ngủ tự nhiên:\n- **Magnesium glycinate**: 200-400mg trước ngủ\n- **L-theanine**: 200mg (thư giãn không buồn ngủ)\n- **Melatonin**: 0.3-0.5mg (liều thấp!) nếu cần\n- **Tart cherry juice**: melatonin tự nhiên\n\nTham khảo bác sĩ trước khi dùng.",
  19: "## Ngày 19: Journaling Buổi Sáng\n\nViết journal ngay khi dậy — tâm trí fresh nhất.\n\n### Morning pages (Julia Cameron):\n- Viết 3 trang A4 liên tục\n- Không cần logic, không cần đẹp\n- Stream of consciousness\n- Giải phóng suy nghĩ → tâm trí clear",
  20: "## Ngày 20: Chuẩn Bị Cho Ngày Cuối\n\nReflect:\n- Giờ dậy trước thử thách: ___\n- Giờ dậy hiện tại: ___\n- Chênh lệch: ___ phút\n- Bạn sẽ tiếp tục sau 21 ngày?\n- Viết cam kết cho tương lai",
  21: "## Ngày 21: HOÀN THÀNH! ⏰🏆\n\n21 ngày dậy sớm — thói quen thay đổi cuộc đời.\n\n### Đạt được:\n- ✅ Dậy sớm hơn 1+ tiếng\n- ✅ Morning routine hoàn chỉnh\n- ✅ Evening routine hỗ trợ\n- ✅ Sleep hygiene tối ưu\n- ✅ 365+ giờ bonus mỗi năm"
};
for (const [day, content] of Object.entries(earlyDays)) {
  await u('early-rise-21', parseInt(day), content);
}
console.log('  early-rise-21 done ✓');

// === NO-SUGAR-21 ===
console.log('Updating no-sugar-21...');
const sugarDays = {
  1: "## Ngày 1: Sugar Audit\n\nHôm nay không cắt gì cả — chỉ GHI LẠI mọi thứ có đường bạn ăn/uống.\n\n### Bài tập:\n- Ghi lại MỌI thứ ăn/uống có đường\n- Đọc nhãn: tìm 'đường', 'syrup', 'fructose', 'sucrose'\n- Tính tổng gram đường\n- WHO khuyến nghị: <25g/ngày (6 muỗng cà phê)\n\n### Đường ẩn:\n- Nước mắm, tương ớt\n- Bánh mì trắng\n- Sữa chua có vị\n- Nước ép trái cây\n- Granola, ngũ cốc",
  2: "## Ngày 2: Cắt Đồ Uống Có Đường\n\nBước đầu tiên: cắt nước ngọt, trà sữa, nước ép đóng chai.\n\n### Thay thế:\n- Trà sữa → trà đen/xanh không đường\n- Nước ngọt → sparkling water + chanh\n- Nước ép → ăn trái cây nguyên quả\n- Cà phê đường → cà phê đen\n\n1 ly trà sữa = 50-70g đường = 2-3 ngày quota!",
  3: "## Ngày 3: Đọc Nhãn Thực Phẩm\n\nHọc cách đọc nhãn — đường có 56 tên khác nhau.\n\n### Tên gọi đường:\n- Sucrose, glucose, fructose\n- High fructose corn syrup\n- Dextrose, maltose\n- Agave nectar, honey\n- Cane juice, molasses\n\nQuy tắc: nếu kết thúc bằng '-ose' = đường.",
  4: "## Ngày 4: Cắt Snack Ngọt\n\nKhông bánh kẹo, chocolate, kem.\n\n### Snack thay thế:\n- Hạt (hạnh nhân, óc chó, macadamia)\n- Trái cây tươi (ít đường: berries, bưởi)\n- Rau cắt + hummus\n- Trứng luộc\n- Dark chocolate 85%+ (2-3 miếng nhỏ)\n- Phô mai",
  5: "## Ngày 5: Meal Prep\n\nNấu ăn tại nhà = kiểm soát đường.\n\n### Bữa ăn không đường:\n- **Sáng**: Trứng + avocado + rau\n- **Trưa**: Cơm gạo lứt + thịt/cá + rau xanh\n- **Tối**: Salad + protein\n\nNấu nhiều, chia phần, để tủ lạnh 3-4 ngày.",
  6: "## Ngày 6: Cravings Management\n\nNgày 4-7 thường khó nhất — cravings mạnh.\n\n### Khi thèm ngọt:\n- Uống nước (thường nhầm khát → thèm)\n- Ăn trái cây tươi\n- Đánh răng (vị bạc hà giảm thèm)\n- Đi bộ 10 phút\n- L-glutamine 500mg (giảm cravings)\n\nCravings chỉ kéo dài 15-20 phút. Chờ qua.",
  7: "## Ngày 7: Tuần 1 — Detox Symptoms 🍬\n\nTuần đầu có thể: đau đầu, mệt, irritable. BÌNH THƯỜNG.\n\n### Đây là detox:\n- Đường kích hoạt cùng vùng não với cocaine\n- Não đang adjust lại dopamine\n- Symptoms giảm sau 7-10 ngày\n- Uống nhiều nước, ngủ đủ\n\nBạn đang cai nghiện thành công!",
  8: "## Ngày 8: Natural Sweeteners\n\nThay đường bằng:\n- **Stevia**: 0 calories, từ cây\n- **Monk fruit**: 0 calories\n- **Erythritol**: sugar alcohol, ít calories\n- **Cinnamon**: ngọt tự nhiên, ổn định đường huyết\n\nTránh: aspartame, sucralose (controversial).",
  9: "## Ngày 9: Blood Sugar Balance\n\nĂn đúng cách giữ đường huyết ổn định.\n\n### Protocol:\n- Ăn protein + fat trước carb\n- Ăn rau trước cơm\n- Đi bộ 10 phút sau ăn\n- Không ăn carb đơn lẻ\n- Giấm táo 1 muỗng trước bữa ăn",
  10: "## Ngày 10: Milestone — Taste Reset\n\nSau 10 ngày, vị giác bắt đầu reset.\n\n### Thử nghiệm:\n- Ăn 1 quả dâu tây — ngọt hơn trước?\n- Uống 1 ngụm nước cam — vị khác?\n- Nếm 1 miếng dark chocolate 85%\n\nVị giác nhạy hơn = cần ít đường hơn để thỏa mãn.",
  11: "## Ngày 11: Gut Health\n\nĐường nuôi vi khuẩn xấu trong ruột.\n\n### Hỗ trợ gut:\n- Probiotic: kimchi, sauerkraut, yogurt không đường\n- Prebiotic: tỏi, hành, chuối xanh\n- Fiber: rau xanh, hạt chia\n- Bone broth\n- Tránh: processed food, đường",
  12: "## Ngày 12: Social Situations\n\nĂn ngoài, đi tiệc — cách handle.\n\n### Tips:\n- Ăn nhẹ trước khi đi (không đói = không thèm)\n- Order: protein + rau + nước lọc\n- Nói: 'Mình đang thử 21 ngày không đường'\n- Không cần giải thích nhiều\n- Mang snack healthy theo",
  13: "## Ngày 13: Emotional Eating\n\nĂn vì cảm xúc vs ăn vì đói.\n\n### Phân biệt:\n- Đói thật: tăng dần, bất kỳ thức ăn nào OK\n- Đói cảm xúc: đột ngột, thèm cụ thể (ngọt)\n\n### Khi emotional eating:\n- Dừng lại, hỏi: 'Mình đói hay buồn/stress?'\n- Nếu cảm xúc: journal, đi bộ, gọi bạn\n- Kỹ thuật HALT: Hungry/Angry/Lonely/Tired?",
  14: "## Ngày 14: 2 Tuần — Body Changes\n\nSau 2 tuần không đường:\n- Da sáng hơn, ít mụn\n- Năng lượng ổn định (không crash)\n- Giảm 1-2kg (water weight)\n- Ngủ ngon hơn\n- Tập trung tốt hơn\n\nChụp ảnh so sánh với ngày 1!",
  15: "## Ngày 15: Advanced Meal Planning\n\n### Meal plan 1 tuần:\n- Prep Sunday: nấu protein, cắt rau, chia phần\n- Sáng: eggs + veggies (5 phút)\n- Trưa: meal prep box\n- Tối: simple cook (protein + rau + healthy fat)\n- Snack: nuts + fruit",
  16: "## Ngày 16: Hormone Benefits\n\nKhông đường → hormone cân bằng.\n\n### Testosterone:\n- Đường giảm T 25% trong 2 giờ sau ăn\n- Insulin resistance → giảm T\n- Cắt đường = T tăng tự nhiên\n\n### Insulin:\n- Ổn định → ít mỡ bụng\n- Ít inflammation\n- Năng lượng đều",
  17: "## Ngày 17: Cooking Skills\n\nNấu 1 bữa ăn hoàn chỉnh không đường.\n\n### Recipe: Salmon Bowl\n- Cá hồi áp chảo (muối, tiêu, tỏi)\n- Cơm gạo lứt\n- Avocado\n- Rau rocket/spinach\n- Dressing: olive oil + chanh + muối",
  18: "## Ngày 18: Mindful Eating\n\nĂn chậm, cảm nhận.\n\n### Protocol:\n- Không phone khi ăn\n- Nhai 20-30 lần mỗi miếng\n- Đặt đũa xuống giữa các miếng\n- Cảm nhận vị, texture\n- Dừng khi 80% no",
  19: "## Ngày 19: Long-term Strategy\n\nSau 21 ngày, bạn sẽ ăn đường thế nào?\n\n### 80/20 Rule:\n- 80% thời gian: clean eating\n- 20%: linh hoạt (tiệc, đặc biệt)\n- Không 'cheat day' → 'treat meal'\n- Đường tự nhiên (trái cây) OK\n- Added sugar: minimize",
  20: "## Ngày 20: Chuẩn Bị Ngày Cuối\n\nReflection:\n- Cân nặng thay đổi: ___kg\n- Da: tốt hơn?\n- Năng lượng: 1-10?\n- Cravings: còn không?\n- Bạn sẽ tiếp tục?\n\nViết kế hoạch dinh dưỡng dài hạn.",
  21: "## Ngày 21: HOÀN THÀNH! 🍬🏆\n\n21 ngày không đường — cơ thể đã reset.\n\n### Đạt được:\n- ✅ Taste buds reset\n- ✅ Đường huyết ổn định\n- ✅ Da sáng, năng lượng cao\n- ✅ Giảm 1-3kg\n- ✅ Testosterone tăng\n- ✅ Kỹ năng đọc nhãn + nấu ăn healthy"
};
for (const [day, content] of Object.entries(sugarDays)) {
  await u('no-sugar-21', parseInt(day), content);
}
console.log('  no-sugar-21 done ✓');

// === SOCIAL-21 ===
console.log('Updating social-21...');
const socialDays = {
  1: "## Ngày 1: Chào Hỏi 3 Người Lạ\n\nBắt đầu đơn giản: chào hỏi 3 người lạ trong ngày.\n\n### Cách làm:\n- Nhìn vào mắt + mỉm cười + 'Xin chào'\n- Barista, bảo vệ, người đi thang máy\n- Không cần conversation dài\n- Mục tiêu: phá rào cản tâm lý\n\n### Tại sao khó?\n- Amygdala (não bò sát) coi người lạ = nguy hiểm\n- Thực tế: 99% phản hồi tích cực\n- Mỗi lần chào = train não 'an toàn'",
  2: "## Ngày 2: Small Talk\n\nNâng cấp: không chỉ chào, mà nói chuyện ngắn.\n\n### Công thức FORD:\n- **F**amily: Gia đình thế nào?\n- **O**ccupation: Làm gì?\n- **R**ecreation: Sở thích gì?\n- **D**reams: Mơ ước gì?\n\nBắt đầu bằng observation: 'Cà phê ở đây ngon nhỉ!'",
  3: "## Ngày 3: Eye Contact\n\nTập eye contact — nền tảng giao tiếp.\n\n### Bài tập:\n- Khi nói chuyện: nhìn vào mắt 3-5 giây → nhìn đi → quay lại\n- Triangle technique: mắt trái → mắt phải → mũi\n- Với người lạ: eye contact + nụ cười + gật đầu\n- Mục tiêu: 10 eye contacts trong ngày",
  4: "## Ngày 4: Compliment Challenge\n\nKhen 5 người hôm nay — khen CHÂN THÀNH.\n\n### Tips khen đúng:\n- Khen hành động > ngoại hình: 'Bạn present tốt quá' > 'Bạn đẹp'\n- Cụ thể: 'Cách bạn giải thích concept đó rất rõ ràng'\n- Khen ngay khi nghĩ đến, đừng đợi\n- Khen cả nam giới (họ ít được khen)",
  5: "## Ngày 5: Active Listening\n\nLắng nghe > nói.\n\n### Kỹ thuật:\n- Không ngắt lời\n- Gật đầu, 'ừ', 'rồi sao?'\n- Paraphrase: 'Ý bạn là...?'\n- Hỏi follow-up questions\n- Đặt phone úp xuống\n\nDale Carnegie: 'Bạn có thể kết bạn nhiều hơn trong 2 tháng bằng cách quan tâm người khác, hơn 2 năm cố gắng khiến người khác quan tâm bạn.'",
  6: "## Ngày 6: Nói Chuyện Với Nhóm\n\nTham gia conversation nhóm.\n\n### Tips:\n- Đứng/ngồi trong vòng tròn (không đứng ngoài)\n- Lắng nghe trước, tìm điểm đóng góp\n- Đồng ý + thêm: 'Đúng rồi, và mình thấy...'\n- Hỏi ý kiến người ít nói: 'Bạn A nghĩ sao?'\n- Body language: mở, không khoanh tay",
  7: "## Ngày 7: Tuần 1 — Social Event 🤝\n\nĐi 1 sự kiện xã hội: meetup, workshop, café networking.\n\n### Mục tiêu:\n- Nói chuyện với ít nhất 3 người mới\n- Trao đổi contact 1 người\n- Thực hành FORD + active listening\n- Reflect: cảm giác thế nào?",
  8: "## Ngày 8: Storytelling\n\nKể chuyện hay = kết nối sâu.\n\n### Cấu trúc STAR:\n- **S**ituation: Bối cảnh\n- **T**ask: Thử thách\n- **A**ction: Bạn đã làm gì\n- **R**esult: Kết quả\n\nKể 1 câu chuyện cá nhân cho bạn bè hôm nay.",
  9: "## Ngày 9: Vulnerability\n\nChia sẻ điều chưa hoàn hảo — tạo kết nối thật.\n\n### Brené Brown:\n'Vulnerability is not weakness. It's our greatest measure of courage.'\n\n### Bài tập:\n- Chia sẻ 1 điều bạn đang struggle\n- Với người tin tưởng\n- Không cần giải pháp, chỉ cần được nghe",
  10: "## Ngày 10: Milestone — Networking\n\nLinkedIn/social media networking.\n\n### Bài tập:\n- Kết nối 5 người mới trên LinkedIn\n- Viết message cá nhân (không generic)\n- Comment có giá trị trên 3 bài post\n- Chia sẻ 1 insight của bạn",
  11: "## Ngày 11: Conflict Resolution\n\nGiao tiếp trong conflict.\n\n### Kỹ thuật I-statement:\n- 'Tôi cảm thấy [cảm xúc] khi [hành vi] vì [lý do]'\n- Không: 'Bạn luôn...' 'Bạn không bao giờ...'\n- Lắng nghe phía bên kia\n- Tìm win-win",
  12: "## Ngày 12: Public Speaking Mini\n\nNói trước nhóm nhỏ (3-5 người).\n\n### Bài tập:\n- Kể 1 câu chuyện 2 phút\n- Đứng thẳng, eye contact\n- Nói chậm, pause có chủ đích\n- Record và xem lại\n- Hoặc: tham gia Toastmasters",
  13: "## Ngày 13: Deep Conversation\n\nVượt qua small talk → meaningful conversation.\n\n### 36 Questions (Arthur Aron):\n- 'Nếu có thể ăn tối với bất kỳ ai, bạn chọn ai?'\n- 'Điều gì bạn biết ơn nhất?'\n- 'Kỷ niệm quý giá nhất?'\n- 'Nếu biết mình sẽ chết trong 1 năm, bạn thay đổi gì?'",
  14: "## Ngày 14: 2 Tuần — Social Circle Audit\n\nJim Rohn: 'Bạn là trung bình của 5 người bạn dành thời gian nhiều nhất.'\n\n### Bài tập:\n- Liệt kê 5 người bạn gặp nhiều nhất\n- Họ inspire hay drain bạn?\n- Bạn muốn thêm ai vào circle?\n- Bạn muốn giảm thời gian với ai?",
  15: "## Ngày 15: Mentorship\n\nTìm 1 mentor hoặc trở thành mentor.\n\n### Cách tìm mentor:\n- Xác định lĩnh vực muốn phát triển\n- Tìm người đi trước 5-10 năm\n- Offer value trước (giúp họ điều gì đó)\n- Hỏi: 'Anh/chị có thể cho em 15 phút trao đổi?'",
  16: "## Ngày 16: Body Language\n\nNgôn ngữ cơ thể = 55% giao tiếp.\n\n### Power poses:\n- Đứng thẳng, vai mở\n- Tay không khoanh\n- Chân rộng bằng vai\n- Gật đầu khi nghe\n- Nghiêng nhẹ về phía người nói",
  17: "## Ngày 17: Humor\n\nHài hước = social lubricant.\n\n### Tips:\n- Self-deprecating humor (nhẹ nhàng)\n- Observation humor: nhận xét điều funny xung quanh\n- Timing > content\n- Không humor trên chi phí người khác\n- Cười cùng, không cười vào",
  18: "## Ngày 18: Networking Event\n\nĐi 1 networking event hoặc meetup.\n\n### Strategy:\n- Đến sớm (ít người = dễ nói chuyện)\n- Mục tiêu: 5 conversations, 2 contacts\n- Follow up trong 24 giờ\n- 'Rất vui được gặp bạn hôm qua tại [event]'",
  19: "## Ngày 19: Digital Communication\n\nGiao tiếp online hiệu quả.\n\n### Tips:\n- Voice message > text (ấm áp hơn)\n- Video call > phone call\n- Reply nhanh (trong 24 giờ)\n- Emoji phù hợp (không quá nhiều)\n- Tránh passive-aggressive",
  20: "## Ngày 20: Gratitude in Relationships\n\nCảm ơn 5 người quan trọng.\n\n### Bài tập:\n- Viết message cảm ơn chân thành\n- Cụ thể: 'Cảm ơn bạn đã [hành động cụ thể]'\n- Gửi đi (đừng chỉ nghĩ)\n- Hoặc: viết thư tay",
  21: "## Ngày 21: HOÀN THÀNH! 🤝🏆\n\n21 ngày social skills — bạn đã thay đổi.\n\n### Đạt được:\n- ✅ Phá rào cản chào hỏi người lạ\n- ✅ FORD, active listening, storytelling\n- ✅ Eye contact + body language\n- ✅ Deep conversation skills\n- ✅ Networking + mentorship\n- ✅ Social circle nâng cấp"
};
for (const [day, content] of Object.entries(socialDays)) {
  await u('social-21', parseInt(day), content);
}
console.log('  social-21 done ✓');

// === DIGITAL-DETOX-21 ===
console.log('Updating digital-detox-21...');
const detoxDays = {
  1: "## Ngày 1: Screen Time Audit\n\nHôm nay chỉ đo lường — không cắt gì.\n\n### Bài tập:\n- Bật Screen Time (iOS) hoặc Digital Wellbeing (Android)\n- Ghi lại: tổng giờ, top 5 app, số lần mở khóa\n- Trung bình người Việt: 6.5 giờ/ngày phone\n- Mục tiêu 21 ngày: giảm 50%\n\n### Tính toán:\n6.5 giờ/ngày × 365 = 2,372 giờ = 99 ngày/năm nhìn phone!",
  2: "## Ngày 2: Notification Detox\n\nTắt 90% notifications.\n\n### Giữ lại:\n- Cuộc gọi\n- Tin nhắn từ người thân\n- Calendar reminders\n\n### Tắt:\n- Social media (ALL)\n- News\n- Email (check 2 lần/ngày)\n- Shopping apps\n- Game\n\nMỗi notification = context switch = 23 phút để focus lại (UC Irvine).",
  3: "## Ngày 3: Phone-Free Morning\n\nKhông phone 1 giờ đầu sau dậy.\n\n### Thay thế:\n- Uống nước + ánh sáng\n- Tập thể dục\n- Thiền\n- Đọc sách\n- Ăn sáng mindful\n\nCheck phone đầu tiên = reactive mode. Morning routine = proactive mode.",
  4: "## Ngày 4: Social Media Limit\n\nGiới hạn social media: 30 phút/ngày.\n\n### Cách làm:\n- Đặt app timer (30 phút tổng)\n- Chỉ check 2 lần: 12PM và 6PM\n- Unfollow accounts không inspire\n- Mute stories\n- Xóa app khỏi home screen",
  5: "## Ngày 5: Grayscale Mode\n\nChuyển phone sang đen trắng.\n\n### Tại sao?\n- Màu sắc = dopamine trigger\n- Đen trắng = phone boring hơn = dùng ít hơn\n- iOS: Settings → Accessibility → Display → Color Filters → Grayscale\n- Android: Settings → Digital Wellbeing → Bedtime mode",
  6: "## Ngày 6: Phone-Free Meals\n\nKhông phone khi ăn — mọi bữa.\n\n### Protocol:\n- Phone úp xuống hoặc để xa\n- Ăn mindful: nhai chậm, cảm nhận vị\n- Nói chuyện với người cùng bàn\n- Nếu ăn 1 mình: đọc sách hoặc nghe podcast",
  7: "## Ngày 7: Tuần 1 — Digital Sabbath 📵\n\nKhông phone 4 giờ liên tục.\n\n### Bài tập:\n- Chọn 4 giờ (VD: 2-6PM Chủ nhật)\n- Tắt phone hoặc để nhà\n- Đi ra ngoài: công viên, café, đi bộ\n- Ghi lại cảm giác\n\nBạn sẽ thấy: lo lắng 30 phút đầu → bình yên sau đó.",
  8: "## Ngày 8: Email Batching\n\nCheck email 2 lần/ngày: 10AM và 4PM.\n\n### Protocol:\n- Tắt email notification\n- 10AM: reply urgent, flag important\n- 4PM: clear inbox\n- Inbox Zero method: delete/delegate/do/defer\n- Auto-responder: 'Tôi check email 2 lần/ngày'",
  9: "## Ngày 9: App Purge\n\nXóa app không cần thiết.\n\n### Quy tắc:\n- Không dùng 30 ngày qua → xóa\n- Game → xóa (hoặc giới hạn 15 phút/ngày)\n- Shopping → xóa (mua trên laptop khi cần)\n- News → xóa (đọc 1 nguồn tin 15 phút/ngày)\n- Giữ: tools, communication, health",
  10: "## Ngày 10: Milestone — Analog Activities\n\nThay screen time bằng analog activities.\n\n### Danh sách:\n- Đọc sách giấy\n- Viết tay (journal, letter)\n- Vẽ/sketch\n- Nấu ăn\n- Chơi nhạc\n- Board game\n- Đi bộ/chạy bộ\n- Nói chuyện face-to-face",
  11: "## Ngày 11: Bedroom = No Phone Zone\n\nKhông phone trong phòng ngủ.\n\n### Thay thế:\n- Đồng hồ báo thức thật (không dùng phone)\n- Đọc sách trước ngủ\n- Journal\n- Thiền\n\nPhone trong phòng ngủ = giảm chất lượng giấc ngủ 28% (Harvard).",
  12: "## Ngày 12: Content Diet\n\nChọn lọc content tiêu thụ.\n\n### Quy tắc:\n- Chỉ follow 20 accounts inspire\n- Unsubscribe email newsletters không đọc\n- 1 nguồn tin chính thống (15 phút/ngày)\n- Podcast > scroll\n- Long-form > short-form",
  13: "## Ngày 13: Deep Work Session\n\nPhone off, 2 giờ deep work.\n\n### Protocol:\n- Chọn 1 task quan trọng\n- Phone airplane mode\n- Laptop: chỉ mở tab cần thiết\n- Block distracting sites (Cold Turkey)\n- 2 giờ uninterrupted\n\nCal Newport: 'Deep work is the superpower of the 21st century.'",
  14: "## Ngày 14: 2 Tuần — Screen Time Check\n\nSo sánh screen time với ngày 1.\n\n### Metrics:\n- Tổng giờ: ___ (ngày 1: ___)\n- Số lần mở khóa: ___ (ngày 1: ___)\n- Top app: ___ (thay đổi?)\n- Giảm: ___%\n\nMục tiêu: giảm 50% so với ngày 1.",
  15: "## Ngày 15: Tech-Free Hobby\n\nBắt đầu 1 hobby không cần technology.\n\n### Gợi ý:\n- Tập gym/yoga\n- Nấu ăn\n- Vẽ/painting\n- Chơi nhạc (guitar, piano)\n- Làm vườn\n- Đọc sách\n- Viết\n- Chạy bộ",
  16: "## Ngày 16: Mindful Scrolling\n\nKhi scroll, hỏi: 'Mình đang tìm gì?'\n\n### Protocol:\n- Trước khi mở app: đặt mục đích\n- Timer: 10 phút\n- Khi hết timer: đặt phone xuống\n- Nếu không có mục đích → không mở\n- Intentional > mindless",
  17: "## Ngày 17: Digital Sunset\n\nKhông screen sau 8PM.\n\n### Evening routine:\n- 8PM: phone/laptop off\n- 8-9PM: analog activities\n- 9PM: prepare for bed\n- 9:30: đọc sách\n- 10PM: ngủ\n\n2 giờ phone-free trước ngủ = melatonin tăng 58%.",
  18: "## Ngày 18: Nature Day\n\nDành 2+ giờ ngoài thiên nhiên, không phone.\n\n### Bài tập:\n- Đi hiking, công viên, biển\n- Để phone trong balo (chỉ emergency)\n- Chú ý 5 giác quan\n- Forest bathing (shinrin-yoku)\n- Chụp ảnh bằng mắt, không bằng phone",
  19: "## Ngày 19: Relationship Quality\n\nĐánh giá: phone ảnh hưởng relationships thế nào?\n\n### Bài tập:\n- Hỏi partner/bạn thân: 'Mình dùng phone có làm phiền bạn?'\n- 1 buổi tối phone-free với người thân\n- Eye contact + active listening\n- Phubbing (phone + snubbing) = relationship killer",
  20: "## Ngày 20: Digital Minimalism Plan\n\nLập kế hoạch dài hạn.\n\n### Cal Newport's framework:\n- Liệt kê mọi digital tool bạn dùng\n- Mỗi tool: benefit > cost?\n- Giữ chỉ những tool essential\n- Đặt rules cho mỗi tool\n- Review hàng tháng",
  21: "## Ngày 21: HOÀN THÀNH! 📵🏆\n\n21 ngày digital detox — bạn đã lấy lại quyền kiểm soát.\n\n### Đạt được:\n- ✅ Screen time giảm 50%+\n- ✅ Notification detox\n- ✅ Phone-free morning + bedroom\n- ✅ Deep work capability\n- ✅ Analog hobbies\n- ✅ Better relationships\n- ✅ 1,000+ giờ/năm freed up"
};
for (const [day, content] of Object.entries(detoxDays)) {
  await u('digital-detox-21', parseInt(day), content);
}
console.log('  digital-detox-21 done ✓');

await conn.end();
console.log('Part 3 complete!');
