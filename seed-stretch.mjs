/**
 * Seed script for BIG MANZ Stretching & Flexibility feature.
 * Creates 5 programs, 50+ exercises, and 28-day plans.
 * Run: node seed-stretch.mjs
 */
import mysql from "mysql2/promise";
import dotenv from "dotenv";
dotenv.config();

const DATABASE_URL = process.env.DATABASE_URL;
if (!DATABASE_URL) { console.error("DATABASE_URL not set"); process.exit(1); }

// Parse connection string
const url = new URL(DATABASE_URL);
const conn = await mysql.createConnection({
  host: url.hostname,
  port: parseInt(url.port || "3306"),
  user: url.username,
  password: url.password,
  database: url.pathname.slice(1),
  ssl: { rejectUnauthorized: true },
});

// ==================== EXERCISES ====================
const exercises = [
  // NECK (6 exercises)
  { id: "neck-tilt-side", nameVi: "Nghiêng Cổ Sang Bên", nameEn: "Side Neck Tilt", descriptionVi: "Nghiêng đầu sang phải, giữ 20 giây. Đổi bên. Cảm nhận sự kéo giãn dọc theo cổ.", bodyArea: "neck", difficulty: 1, durationSeconds: 20, reps: null, sets: 2, tipsVi: "Giữ vai thả lỏng, không nâng vai lên. Hít thở đều." },
  { id: "neck-rotation", nameVi: "Xoay Cổ", nameEn: "Neck Rotation", descriptionVi: "Xoay đầu chậm rãi theo vòng tròn, 5 vòng mỗi hướng. Giữ chuyển động nhẹ nhàng.", bodyArea: "neck", difficulty: 1, durationSeconds: 30, reps: 5, sets: 2, tipsVi: "Xoay chậm, không giật. Nếu đau, giảm biên độ." },
  { id: "chin-tuck", nameVi: "Thu Cằm", nameEn: "Chin Tuck", descriptionVi: "Kéo cằm về phía sau như tạo 'nọng cổ'. Giữ 5 giây, thả. Lặp lại 10 lần.", bodyArea: "neck", difficulty: 1, durationSeconds: 5, reps: 10, sets: 2, tipsVi: "Giữ mắt nhìn thẳng. Cảm nhận kéo giãn phía sau cổ." },
  { id: "neck-flexion", nameVi: "Gập Cổ Trước Sau", nameEn: "Neck Flexion Extension", descriptionVi: "Gập cằm xuống ngực, giữ 10 giây. Ngửa đầu ra sau nhẹ nhàng, giữ 10 giây.", bodyArea: "neck", difficulty: 1, durationSeconds: 10, reps: null, sets: 3, tipsVi: "Chuyển động chậm, không giật mạnh khi ngửa ra sau." },
  { id: "levator-scapulae", nameVi: "Kéo Giãn Cơ Nâng Vai", nameEn: "Levator Scapulae Stretch", descriptionVi: "Xoay đầu 45 độ sang phải, gập cằm xuống. Dùng tay phải nhẹ nhàng kéo đầu xuống. Giữ 20 giây.", bodyArea: "neck", difficulty: 2, durationSeconds: 20, reps: null, sets: 2, tipsVi: "Cảm nhận kéo giãn từ cổ xuống vai. Đổi bên." },
  { id: "sternocleidomastoid", nameVi: "Kéo Giãn Cơ Ức Đòn Chũm", nameEn: "SCM Stretch", descriptionVi: "Nghiêng đầu sang phải, xoay nhẹ lên trần nhà. Giữ 15 giây. Đổi bên.", bodyArea: "neck", difficulty: 2, durationSeconds: 15, reps: null, sets: 2, tipsVi: "Kéo giãn nhẹ nhàng, không ép quá mức." },

  // SHOULDERS (7 exercises)
  { id: "shoulder-roll", nameVi: "Xoay Vai", nameEn: "Shoulder Rolls", descriptionVi: "Xoay vai theo vòng tròn lớn, 10 vòng ra trước, 10 vòng ra sau.", bodyArea: "shoulders", difficulty: 1, durationSeconds: 30, reps: 10, sets: 2, tipsVi: "Xoay vòng lớn nhất có thể. Thả lỏng cánh tay." },
  { id: "cross-body-stretch", nameVi: "Kéo Tay Ngang Ngực", nameEn: "Cross-Body Shoulder Stretch", descriptionVi: "Đưa tay phải ngang ngực, dùng tay trái ép nhẹ. Giữ 20 giây. Đổi bên.", bodyArea: "shoulders", difficulty: 1, durationSeconds: 20, reps: null, sets: 2, tipsVi: "Giữ vai thả lỏng, không nâng vai lên." },
  { id: "overhead-tricep", nameVi: "Kéo Giãn Tay Sau Đầu", nameEn: "Overhead Tricep Stretch", descriptionVi: "Đưa tay phải qua đầu, gập khuỷu tay. Dùng tay trái nhẹ nhàng kéo khuỷu tay xuống. Giữ 20 giây.", bodyArea: "shoulders", difficulty: 1, durationSeconds: 20, reps: null, sets: 2, tipsVi: "Giữ lưng thẳng, không nghiêng người." },
  { id: "eagle-arms", nameVi: "Tay Đại Bàng", nameEn: "Eagle Arms", descriptionVi: "Bắt chéo tay phải dưới tay trái, quấn cẳng tay, lòng bàn tay chạm nhau. Nâng khuỷu tay lên. Giữ 20 giây.", bodyArea: "shoulders", difficulty: 2, durationSeconds: 20, reps: null, sets: 2, tipsVi: "Nếu không chạm được lòng bàn tay, chạm mu bàn tay." },
  { id: "thread-needle-shoulder", nameVi: "Xỏ Kim Vai", nameEn: "Thread the Needle (Shoulder)", descriptionVi: "Quỳ bốn chân, luồn tay phải dưới người sang trái, hạ vai phải xuống sàn. Giữ 20 giây.", bodyArea: "shoulders", difficulty: 2, durationSeconds: 20, reps: null, sets: 2, tipsVi: "Hít vào khi mở, thở ra khi xoay sâu hơn." },
  { id: "wall-chest-stretch", nameVi: "Kéo Giãn Ngực Tựa Tường", nameEn: "Wall Chest Stretch", descriptionVi: "Đặt cẳng tay lên tường, xoay người ra xa. Giữ 20 giây mỗi bên.", bodyArea: "shoulders", difficulty: 1, durationSeconds: 20, reps: null, sets: 2, tipsVi: "Thay đổi góc tay để kéo giãn các phần khác nhau của ngực." },
  { id: "behind-back-clasp", nameVi: "Nắm Tay Sau Lưng", nameEn: "Behind Back Clasp", descriptionVi: "Đưa tay phải qua vai, tay trái từ dưới lên. Cố gắng nắm các ngón tay. Giữ 15 giây.", bodyArea: "shoulders", difficulty: 3, durationSeconds: 15, reps: null, sets: 2, tipsVi: "Dùng khăn nếu chưa chạm được tay. Kiên nhẫn tập dần." },

  // CHEST (4 exercises)
  { id: "doorway-stretch", nameVi: "Kéo Giãn Cửa", nameEn: "Doorway Stretch", descriptionVi: "Đứng trong khung cửa, đặt hai cẳng tay lên hai bên. Bước một chân về trước, nghiêng người. Giữ 30 giây.", bodyArea: "chest", difficulty: 1, durationSeconds: 30, reps: null, sets: 2, tipsVi: "Giữ lưng thẳng, cảm nhận kéo giãn ở ngực." },
  { id: "cobra-pose", nameVi: "Tư Thế Rắn Hổ Mang", nameEn: "Cobra Pose", descriptionVi: "Nằm sấp, đặt tay dưới vai. Đẩy thân trên lên, giữ hông chạm sàn. Giữ 20 giây.", bodyArea: "chest", difficulty: 1, durationSeconds: 20, reps: null, sets: 3, tipsVi: "Không khóa khuỷu tay. Nhìn thẳng hoặc hơi ngửa." },
  { id: "chest-opener", nameVi: "Mở Ngực", nameEn: "Chest Opener", descriptionVi: "Đan tay sau lưng, kéo xuống và ra sau. Ưỡn ngực về trước. Giữ 20 giây.", bodyArea: "chest", difficulty: 1, durationSeconds: 20, reps: null, sets: 2, tipsVi: "Kéo hai bả vai lại gần nhau." },
  { id: "camel-pose", nameVi: "Tư Thế Lạc Đà", nameEn: "Camel Pose", descriptionVi: "Quỳ gối, đặt tay lên gót chân phía sau. Đẩy hông về trước, ngửa ngực lên trời. Giữ 15 giây.", bodyArea: "chest", difficulty: 3, durationSeconds: 15, reps: null, sets: 2, tipsVi: "Bắt đầu bằng cách đặt tay lên lưng dưới nếu chưa với được gót chân." },

  // UPPER BACK (5 exercises)
  { id: "cat-cow", nameVi: "Mèo - Bò", nameEn: "Cat-Cow Stretch", descriptionVi: "Quỳ bốn chân. Hít vào: võng lưng xuống (Bò). Thở ra: cong lưng lên (Mèo). Lặp lại 10 lần.", bodyArea: "upper_back", difficulty: 1, durationSeconds: 5, reps: 10, sets: 2, tipsVi: "Phối hợp nhịp thở với chuyển động. Chậm rãi." },
  { id: "child-pose", nameVi: "Tư Thế Em Bé", nameEn: "Child's Pose", descriptionVi: "Quỳ gối, ngồi lên gót chân. Duỗi tay về trước, hạ trán xuống sàn. Giữ 30 giây.", bodyArea: "upper_back", difficulty: 1, durationSeconds: 30, reps: null, sets: 2, tipsVi: "Thở sâu, cảm nhận lưng mở rộng với mỗi hơi thở." },
  { id: "thread-needle-back", nameVi: "Xỏ Kim Lưng", nameEn: "Thread the Needle (Back)", descriptionVi: "Quỳ bốn chân, luồn tay phải dưới người sang trái. Xoay thân trên, hạ vai xuống. Giữ 20 giây.", bodyArea: "upper_back", difficulty: 2, durationSeconds: 20, reps: null, sets: 2, tipsVi: "Giữ hông vuông góc với sàn." },
  { id: "seated-twist", nameVi: "Xoay Người Ngồi", nameEn: "Seated Spinal Twist", descriptionVi: "Ngồi thẳng, bắt chéo chân phải qua trái. Xoay thân sang phải, tay trái ôm gối phải. Giữ 20 giây.", bodyArea: "upper_back", difficulty: 1, durationSeconds: 20, reps: null, sets: 2, tipsVi: "Kéo dài cột sống khi hít vào, xoay sâu hơn khi thở ra." },
  { id: "thoracic-extension", nameVi: "Mở Ngực Trên Foam Roller", nameEn: "Thoracic Extension", descriptionVi: "Nằm ngửa trên foam roller (hoặc khăn cuộn) đặt ngang lưng giữa. Mở tay sang hai bên. Giữ 30 giây.", bodyArea: "upper_back", difficulty: 2, durationSeconds: 30, reps: null, sets: 2, tipsVi: "Có thể dùng khăn cuộn thay foam roller." },

  // LOWER BACK (6 exercises)
  { id: "knee-to-chest", nameVi: "Ôm Gối Vào Ngực", nameEn: "Knee to Chest", descriptionVi: "Nằm ngửa, kéo gối phải vào ngực. Giữ 20 giây. Đổi bên. Sau đó kéo cả hai gối.", bodyArea: "lower_back", difficulty: 1, durationSeconds: 20, reps: null, sets: 3, tipsVi: "Giữ lưng dưới áp sàn. Thở đều." },
  { id: "supine-twist", nameVi: "Xoay Người Nằm", nameEn: "Supine Spinal Twist", descriptionVi: "Nằm ngửa, kéo gối phải sang trái qua người. Mở tay phải sang bên. Giữ 25 giây.", bodyArea: "lower_back", difficulty: 1, durationSeconds: 25, reps: null, sets: 2, tipsVi: "Giữ cả hai vai chạm sàn." },
  { id: "pelvic-tilt", nameVi: "Nghiêng Xương Chậu", nameEn: "Pelvic Tilt", descriptionVi: "Nằm ngửa, gối gập. Ép lưng dưới xuống sàn bằng cách siết cơ bụng. Giữ 5 giây, thả.", bodyArea: "lower_back", difficulty: 1, durationSeconds: 5, reps: 10, sets: 2, tipsVi: "Chuyển động nhỏ nhưng hiệu quả. Kết hợp thở ra khi siết." },
  { id: "sphinx-pose", nameVi: "Tư Thế Nhân Sư", nameEn: "Sphinx Pose", descriptionVi: "Nằm sấp, chống khuỷu tay dưới vai. Nâng ngực lên nhẹ nhàng. Giữ 30 giây.", bodyArea: "lower_back", difficulty: 1, durationSeconds: 30, reps: null, sets: 2, tipsVi: "Giữ hông và chân thả lỏng trên sàn." },
  { id: "prayer-stretch", nameVi: "Kéo Giãn Cầu Nguyện", nameEn: "Prayer Stretch", descriptionVi: "Quỳ gối, ngồi lên gót chân. Duỗi tay về trước xa nhất có thể, hạ ngực xuống. Giữ 30 giây.", bodyArea: "lower_back", difficulty: 1, durationSeconds: 30, reps: null, sets: 2, tipsVi: "Hít thở sâu, mỗi hơi thở ra kéo xa hơn một chút." },
  { id: "standing-back-ext", nameVi: "Ngửa Lưng Đứng", nameEn: "Standing Back Extension", descriptionVi: "Đứng thẳng, đặt tay lên lưng dưới. Ngửa nhẹ ra sau. Giữ 10 giây.", bodyArea: "lower_back", difficulty: 1, durationSeconds: 10, reps: 5, sets: 2, tipsVi: "Không ngửa quá mức. Siết cơ mông để bảo vệ lưng." },

  // HIPS (7 exercises)
  { id: "pigeon-pose", nameVi: "Tư Thế Chim Bồ Câu", nameEn: "Pigeon Pose", descriptionVi: "Từ tư thế bốn chân, đưa gối phải về trước giữa hai tay. Duỗi chân trái ra sau. Hạ hông xuống. Giữ 30 giây.", bodyArea: "hips", difficulty: 2, durationSeconds: 30, reps: null, sets: 2, tipsVi: "Giữ hông vuông. Dùng gối đệm nếu cần." },
  { id: "butterfly-stretch", nameVi: "Bướm", nameEn: "Butterfly Stretch", descriptionVi: "Ngồi, chạm hai lòng bàn chân vào nhau. Kéo gót chân về phía người. Nhẹ nhàng ép gối xuống. Giữ 30 giây.", bodyArea: "hips", difficulty: 1, durationSeconds: 30, reps: null, sets: 2, tipsVi: "Giữ lưng thẳng. Không ép gối bằng lực mạnh." },
  { id: "hip-flexor-lunge", nameVi: "Kéo Giãn Gập Hông", nameEn: "Hip Flexor Lunge", descriptionVi: "Quỳ một gối, chân trước gập 90 độ. Đẩy hông về trước. Giữ 25 giây. Đổi bên.", bodyArea: "hips", difficulty: 1, durationSeconds: 25, reps: null, sets: 2, tipsVi: "Siết cơ mông bên chân quỳ để tăng kéo giãn." },
  { id: "figure-four", nameVi: "Số 4 Nằm", nameEn: "Figure Four Stretch", descriptionVi: "Nằm ngửa, đặt mắt cá chân phải lên gối trái. Kéo gối trái về ngực. Giữ 25 giây.", bodyArea: "hips", difficulty: 1, durationSeconds: 25, reps: null, sets: 2, tipsVi: "Giữ đầu và vai thả lỏng trên sàn." },
  { id: "frog-stretch", nameVi: "Tư Thế Ếch", nameEn: "Frog Stretch", descriptionVi: "Quỳ bốn chân, mở rộng hai gối ra hai bên. Hạ hông xuống dần. Giữ 30 giây.", bodyArea: "hips", difficulty: 2, durationSeconds: 30, reps: null, sets: 2, tipsVi: "Mở rộng từ từ, không ép quá mức." },
  { id: "lizard-pose", nameVi: "Tư Thế Thằn Lằn", nameEn: "Lizard Pose", descriptionVi: "Từ tư thế lunge, đặt cả hai tay bên trong chân trước. Hạ khuỷu tay xuống nếu có thể. Giữ 25 giây.", bodyArea: "hips", difficulty: 3, durationSeconds: 25, reps: null, sets: 2, tipsVi: "Giữ trên tay nếu chưa hạ được khuỷu tay." },
  { id: "happy-baby", nameVi: "Em Bé Vui Vẻ", nameEn: "Happy Baby Pose", descriptionVi: "Nằm ngửa, nắm lòng bàn chân, kéo gối về phía nách. Lắc nhẹ sang hai bên. Giữ 30 giây.", bodyArea: "hips", difficulty: 1, durationSeconds: 30, reps: null, sets: 2, tipsVi: "Giữ lưng dưới áp sàn. Thả lỏng." },

  // LEGS (8 exercises)
  { id: "standing-hamstring", nameVi: "Kéo Giãn Gân Kheo Đứng", nameEn: "Standing Hamstring Stretch", descriptionVi: "Đặt chân phải lên bậc thấp, giữ thẳng. Gập người về trước từ hông. Giữ 25 giây.", bodyArea: "legs", difficulty: 1, durationSeconds: 25, reps: null, sets: 2, tipsVi: "Giữ lưng thẳng khi gập. Không cong lưng." },
  { id: "seated-forward-fold", nameVi: "Gập Người Ngồi", nameEn: "Seated Forward Fold", descriptionVi: "Ngồi duỗi thẳng hai chân. Gập người về trước, với tay tới ngón chân. Giữ 30 giây.", bodyArea: "legs", difficulty: 1, durationSeconds: 30, reps: null, sets: 2, tipsVi: "Gập từ hông, không cong lưng. Gối có thể hơi gập." },
  { id: "standing-quad", nameVi: "Kéo Giãn Đùi Trước", nameEn: "Standing Quad Stretch", descriptionVi: "Đứng một chân, kéo gót chân còn lại về mông. Giữ 20 giây. Đổi bên.", bodyArea: "legs", difficulty: 1, durationSeconds: 20, reps: null, sets: 2, tipsVi: "Giữ gối hướng xuống. Tựa tường nếu cần giữ thăng bằng." },
  { id: "calf-stretch-wall", nameVi: "Kéo Giãn Bắp Chân Tựa Tường", nameEn: "Wall Calf Stretch", descriptionVi: "Đứng đối diện tường, một chân trước gập gối, chân sau duỗi thẳng. Ép gót chân sau xuống sàn. Giữ 25 giây.", bodyArea: "legs", difficulty: 1, durationSeconds: 25, reps: null, sets: 2, tipsVi: "Giữ gót chân sau luôn chạm sàn." },
  { id: "runners-lunge", nameVi: "Lunge Chạy Bộ", nameEn: "Runner's Lunge", descriptionVi: "Bước chân phải về trước vào tư thế lunge sâu. Đặt tay hai bên chân trước. Giữ 25 giây.", bodyArea: "legs", difficulty: 1, durationSeconds: 25, reps: null, sets: 2, tipsVi: "Gối trước không vượt quá ngón chân." },
  { id: "standing-forward-fold", nameVi: "Gập Người Đứng", nameEn: "Standing Forward Fold", descriptionVi: "Đứng thẳng, gập người từ hông. Thả tay xuống sàn hoặc ôm khuỷu tay. Giữ 30 giây.", bodyArea: "legs", difficulty: 1, durationSeconds: 30, reps: null, sets: 2, tipsVi: "Gối có thể hơi gập. Lắc nhẹ sang hai bên." },
  { id: "wide-leg-fold", nameVi: "Gập Người Chân Rộng", nameEn: "Wide-Legged Forward Fold", descriptionVi: "Đứng chân rộng, gập người xuống giữa. Đặt tay xuống sàn. Giữ 25 giây.", bodyArea: "legs", difficulty: 2, durationSeconds: 25, reps: null, sets: 2, tipsVi: "Giữ lưng thẳng khi gập. Mở rộng chân theo khả năng." },
  { id: "it-band-stretch", nameVi: "Kéo Giãn Dải Chậu Chày", nameEn: "IT Band Stretch", descriptionVi: "Đứng, bắt chéo chân phải sau chân trái. Nghiêng người sang trái. Giữ 20 giây.", bodyArea: "legs", difficulty: 2, durationSeconds: 20, reps: null, sets: 2, tipsVi: "Cảm nhận kéo giãn dọc bên ngoài đùi." },

  // FULL BODY (7 exercises)
  { id: "downward-dog", nameVi: "Chó Úp Mặt", nameEn: "Downward Dog", descriptionVi: "Từ tư thế plank, đẩy hông lên cao tạo hình chữ V ngược. Ép gót chân xuống sàn. Giữ 30 giây.", bodyArea: "full_body", difficulty: 1, durationSeconds: 30, reps: null, sets: 2, tipsVi: "Gối có thể hơi gập. Đẩy ngực về phía đùi." },
  { id: "sun-salutation-a", nameVi: "Chào Mặt Trời A", nameEn: "Sun Salutation A", descriptionVi: "Chuỗi: Đứng → Gập người → Plank → Chaturanga → Rắn hổ mang → Chó úp mặt → Gập người → Đứng. Lặp 3 lần.", bodyArea: "full_body", difficulty: 2, durationSeconds: 60, reps: 3, sets: 1, tipsVi: "Phối hợp nhịp thở: hít vào khi mở, thở ra khi gập." },
  { id: "world-greatest", nameVi: "Kéo Giãn Vĩ Đại Nhất", nameEn: "World's Greatest Stretch", descriptionVi: "Lunge → Xoay người mở tay lên trời → Đặt khuỷu tay xuống → Duỗi chân trước. Mỗi bên 5 lần.", bodyArea: "full_body", difficulty: 2, durationSeconds: 10, reps: 5, sets: 2, tipsVi: "Chuyển động chậm, kiểm soát. Bài tập toàn diện nhất." },
  { id: "inchworm", nameVi: "Sâu Đo", nameEn: "Inchworm", descriptionVi: "Đứng → Gập người → Bước tay ra trước thành plank → Bước tay về → Đứng. Lặp 5 lần.", bodyArea: "full_body", difficulty: 2, durationSeconds: 10, reps: 5, sets: 2, tipsVi: "Giữ chân thẳng nhất có thể khi gập." },
  { id: "standing-side-bend", nameVi: "Nghiêng Người Đứng", nameEn: "Standing Side Bend", descriptionVi: "Đứng thẳng, nâng tay phải qua đầu. Nghiêng sang trái. Giữ 20 giây. Đổi bên.", bodyArea: "full_body", difficulty: 1, durationSeconds: 20, reps: null, sets: 2, tipsVi: "Nghiêng sang bên, không gập về trước." },
  { id: "ragdoll", nameVi: "Búp Bê Thả Lỏng", nameEn: "Ragdoll Pose", descriptionVi: "Gập người đứng, nắm khuỷu tay đối diện. Lắc nhẹ sang hai bên. Giữ 30 giây.", bodyArea: "full_body", difficulty: 1, durationSeconds: 30, reps: null, sets: 1, tipsVi: "Thả lỏng hoàn toàn đầu, cổ, vai." },
  { id: "corpse-pose", nameVi: "Tư Thế Xác Chết (Thư Giãn)", nameEn: "Savasana", descriptionVi: "Nằm ngửa, tay xuôi hai bên, lòng bàn tay ngửa lên. Nhắm mắt, thở sâu. Giữ 60 giây.", bodyArea: "full_body", difficulty: 1, durationSeconds: 60, reps: null, sets: 1, tipsVi: "Thả lỏng từng phần cơ thể từ đầu đến chân." },
];

// ==================== PROGRAMS ====================
const programs = [
  { id: "flex-beginner", nameVi: "Linh Hoạt Cơ Bản", nameEn: "Flexibility Fundamentals", description: "Chương trình 28 ngày xây dựng nền tảng linh hoạt toàn thân. Phù hợp cho người mới bắt đầu, ít vận động.", goal: "flexibility", focusAreas: JSON.stringify(["full_body", "hips", "legs"]), durationDays: 28, difficulty: "beginner", sortOrder: 1 },
  { id: "pain-relief", nameVi: "Giảm Đau Nhức", nameEn: "Pain Relief & Recovery", description: "Giảm đau lưng, cổ, vai qua các bài kéo giãn nhẹ nhàng. Thiết kế cho người ngồi nhiều, đau mãn tính.", goal: "pain_relief", focusAreas: JSON.stringify(["neck", "shoulders", "lower_back"]), durationDays: 28, difficulty: "beginner", sortOrder: 2 },
  { id: "posture-fix", nameVi: "Tư Thế Chuẩn", nameEn: "Posture Correction", description: "Sửa tư thế gù lưng, vai so. Tập trung vào cột sống, vai, và core. Kết quả thấy rõ sau 2 tuần.", goal: "posture", focusAreas: JSON.stringify(["upper_back", "shoulders", "chest"]), durationDays: 28, difficulty: "beginner", sortOrder: 3 },
  { id: "keep-fit", nameVi: "Giữ Dáng Linh Hoạt", nameEn: "Stay Fit & Flexible", description: "Kéo giãn động kết hợp tĩnh để duy trì sự linh hoạt. Phù hợp cho người đã có nền tảng vận động.", goal: "keep_fit", focusAreas: JSON.stringify(["full_body", "hips", "legs"]), durationDays: 28, difficulty: "intermediate", sortOrder: 4 },
  { id: "recovery", nameVi: "Phục Hồi & Chuẩn Bị", nameEn: "Exercise Prep & Recovery", description: "Warm-up trước tập và cool-down sau tập. Giảm nguy cơ chấn thương, tăng hiệu quả tập luyện.", goal: "recovery", focusAreas: JSON.stringify(["full_body", "legs", "hips"]), durationDays: 28, difficulty: "intermediate", sortOrder: 5 },
];

// ==================== 28-DAY PLANS ====================
// Helper: create day plan with exercise IDs
function createDayPlan(programId, dayNum, theme, exercises, duration, isRest = false) {
  return { programId, dayNumber: dayNum, theme, exercises, totalDurationMinutes: duration, isRestDay: isRest ? 1 : 0 };
}

// Flexibility Fundamentals - 28 days
const flexDays = [
  createDayPlan("flex-beginner", 1, "Khám Phá Cơ Thể", ["neck-tilt-side", "shoulder-roll", "cat-cow", "child-pose", "knee-to-chest", "standing-forward-fold"], 8),
  createDayPlan("flex-beginner", 2, "Mở Hông Cơ Bản", ["hip-flexor-lunge", "butterfly-stretch", "figure-four", "happy-baby", "standing-quad", "calf-stretch-wall"], 10),
  createDayPlan("flex-beginner", 3, "Lưng & Vai", ["cat-cow", "child-pose", "cross-body-stretch", "overhead-tricep", "supine-twist", "prayer-stretch"], 10),
  createDayPlan("flex-beginner", 4, "Chân & Gân Kheo", ["standing-hamstring", "seated-forward-fold", "runners-lunge", "standing-quad", "calf-stretch-wall", "downward-dog"], 10),
  createDayPlan("flex-beginner", 5, "Toàn Thân Nhẹ", ["standing-side-bend", "ragdoll", "cat-cow", "butterfly-stretch", "knee-to-chest", "corpse-pose"], 10),
  createDayPlan("flex-beginner", 6, "Mở Ngực & Vai", ["doorway-stretch", "cobra-pose", "chest-opener", "wall-chest-stretch", "shoulder-roll", "child-pose"], 10),
  createDayPlan("flex-beginner", 7, "Nghỉ Ngơi Tích Cực", ["corpse-pose", "child-pose", "happy-baby"], 5, true),
  // Week 2
  createDayPlan("flex-beginner", 8, "Nền Tảng Vững", ["downward-dog", "hip-flexor-lunge", "pigeon-pose", "seated-forward-fold", "cat-cow", "standing-side-bend", "corpse-pose"], 12),
  createDayPlan("flex-beginner", 9, "Hông Sâu Hơn", ["pigeon-pose", "frog-stretch", "butterfly-stretch", "figure-four", "hip-flexor-lunge", "happy-baby", "supine-twist"], 12),
  createDayPlan("flex-beginner", 10, "Lưng Khỏe", ["cat-cow", "thread-needle-back", "seated-twist", "sphinx-pose", "prayer-stretch", "knee-to-chest", "supine-twist"], 12),
  createDayPlan("flex-beginner", 11, "Chân Linh Hoạt", ["standing-hamstring", "seated-forward-fold", "wide-leg-fold", "runners-lunge", "standing-quad", "calf-stretch-wall", "downward-dog"], 12),
  createDayPlan("flex-beginner", 12, "Toàn Thân Flow", ["sun-salutation-a", "world-greatest", "inchworm", "standing-side-bend", "ragdoll", "corpse-pose"], 12),
  createDayPlan("flex-beginner", 13, "Vai & Cổ", ["neck-tilt-side", "neck-rotation", "chin-tuck", "cross-body-stretch", "eagle-arms", "thread-needle-shoulder", "child-pose"], 12),
  createDayPlan("flex-beginner", 14, "Nghỉ Ngơi Tích Cực", ["corpse-pose", "child-pose", "happy-baby", "supine-twist"], 8, true),
  // Week 3
  createDayPlan("flex-beginner", 15, "Thử Thách Hông", ["pigeon-pose", "lizard-pose", "frog-stretch", "butterfly-stretch", "hip-flexor-lunge", "figure-four", "happy-baby", "corpse-pose"], 14),
  createDayPlan("flex-beginner", 16, "Cột Sống Linh Hoạt", ["cat-cow", "cobra-pose", "camel-pose", "seated-twist", "supine-twist", "thoracic-extension", "child-pose"], 14),
  createDayPlan("flex-beginner", 17, "Gân Kheo & Bắp Chân", ["standing-hamstring", "seated-forward-fold", "wide-leg-fold", "standing-forward-fold", "calf-stretch-wall", "downward-dog", "runners-lunge", "ragdoll"], 14),
  createDayPlan("flex-beginner", 18, "Vai Mở Rộng", ["cross-body-stretch", "eagle-arms", "behind-back-clasp", "thread-needle-shoulder", "wall-chest-stretch", "doorway-stretch", "overhead-tricep", "child-pose"], 14),
  createDayPlan("flex-beginner", 19, "Toàn Thân Nâng Cao", ["sun-salutation-a", "world-greatest", "inchworm", "pigeon-pose", "seated-twist", "standing-side-bend", "corpse-pose"], 14),
  createDayPlan("flex-beginner", 20, "Lưng Dưới & Hông", ["knee-to-chest", "supine-twist", "pelvic-tilt", "sphinx-pose", "hip-flexor-lunge", "pigeon-pose", "prayer-stretch", "corpse-pose"], 14),
  createDayPlan("flex-beginner", 21, "Nghỉ Ngơi Tích Cực", ["corpse-pose", "child-pose", "happy-baby", "supine-twist", "ragdoll"], 8, true),
  // Week 4
  createDayPlan("flex-beginner", 22, "Mastery: Hông", ["pigeon-pose", "lizard-pose", "frog-stretch", "butterfly-stretch", "hip-flexor-lunge", "figure-four", "happy-baby", "world-greatest", "corpse-pose"], 15),
  createDayPlan("flex-beginner", 23, "Mastery: Lưng", ["cat-cow", "cobra-pose", "camel-pose", "thoracic-extension", "seated-twist", "supine-twist", "thread-needle-back", "prayer-stretch", "corpse-pose"], 15),
  createDayPlan("flex-beginner", 24, "Mastery: Chân", ["standing-hamstring", "seated-forward-fold", "wide-leg-fold", "runners-lunge", "standing-quad", "calf-stretch-wall", "it-band-stretch", "downward-dog", "ragdoll"], 15),
  createDayPlan("flex-beginner", 25, "Mastery: Vai & Ngực", ["cross-body-stretch", "eagle-arms", "behind-back-clasp", "doorway-stretch", "cobra-pose", "camel-pose", "chest-opener", "wall-chest-stretch", "child-pose"], 15),
  createDayPlan("flex-beginner", 26, "Full Body Flow", ["sun-salutation-a", "world-greatest", "inchworm", "pigeon-pose", "seated-twist", "standing-side-bend", "downward-dog", "ragdoll", "corpse-pose"], 15),
  createDayPlan("flex-beginner", 27, "Đánh Giá Tiến Bộ", ["standing-forward-fold", "seated-forward-fold", "butterfly-stretch", "pigeon-pose", "behind-back-clasp", "downward-dog", "corpse-pose"], 12),
  createDayPlan("flex-beginner", 28, "Kết Thúc & Khởi Đầu Mới", ["sun-salutation-a", "world-greatest", "pigeon-pose", "seated-twist", "standing-side-bend", "ragdoll", "corpse-pose"], 15),
];

// Pain Relief - 28 days (focus on neck, shoulders, lower back)
const painDays = [
  createDayPlan("pain-relief", 1, "Thả Lỏng Cổ", ["neck-tilt-side", "neck-rotation", "chin-tuck", "neck-flexion", "shoulder-roll", "child-pose"], 8),
  createDayPlan("pain-relief", 2, "Giảm Đau Lưng Dưới", ["knee-to-chest", "pelvic-tilt", "supine-twist", "sphinx-pose", "cat-cow", "prayer-stretch"], 10),
  createDayPlan("pain-relief", 3, "Vai Thả Lỏng", ["shoulder-roll", "cross-body-stretch", "overhead-tricep", "wall-chest-stretch", "doorway-stretch", "child-pose"], 10),
  createDayPlan("pain-relief", 4, "Hông Mở", ["hip-flexor-lunge", "figure-four", "butterfly-stretch", "happy-baby", "knee-to-chest", "corpse-pose"], 10),
  createDayPlan("pain-relief", 5, "Toàn Thân Nhẹ", ["cat-cow", "child-pose", "standing-side-bend", "ragdoll", "supine-twist", "corpse-pose"], 10),
  createDayPlan("pain-relief", 6, "Cổ & Vai Sâu", ["levator-scapulae", "sternocleidomastoid", "neck-tilt-side", "cross-body-stretch", "eagle-arms", "child-pose"], 10),
  createDayPlan("pain-relief", 7, "Nghỉ Ngơi", ["corpse-pose", "child-pose", "happy-baby"], 5, true),
  createDayPlan("pain-relief", 8, "Lưng Dưới Sâu", ["knee-to-chest", "supine-twist", "pelvic-tilt", "sphinx-pose", "prayer-stretch", "standing-back-ext", "cat-cow"], 12),
  createDayPlan("pain-relief", 9, "Cổ Vai Gáy", ["neck-tilt-side", "levator-scapulae", "chin-tuck", "shoulder-roll", "cross-body-stretch", "thread-needle-shoulder", "child-pose"], 12),
  createDayPlan("pain-relief", 10, "Hông & Lưng", ["hip-flexor-lunge", "pigeon-pose", "figure-four", "supine-twist", "knee-to-chest", "prayer-stretch", "corpse-pose"], 12),
  createDayPlan("pain-relief", 11, "Ngực & Lưng Trên", ["doorway-stretch", "cobra-pose", "chest-opener", "cat-cow", "thread-needle-back", "seated-twist", "child-pose"], 12),
  createDayPlan("pain-relief", 12, "Toàn Thân Phục Hồi", ["standing-side-bend", "ragdoll", "cat-cow", "butterfly-stretch", "knee-to-chest", "supine-twist", "corpse-pose"], 12),
  createDayPlan("pain-relief", 13, "Vai & Cánh Tay", ["shoulder-roll", "cross-body-stretch", "eagle-arms", "overhead-tricep", "wall-chest-stretch", "behind-back-clasp", "child-pose"], 12),
  createDayPlan("pain-relief", 14, "Nghỉ Ngơi", ["corpse-pose", "child-pose", "happy-baby", "supine-twist"], 8, true),
  createDayPlan("pain-relief", 15, "Giảm Đau Cổ Nâng Cao", ["neck-tilt-side", "levator-scapulae", "sternocleidomastoid", "chin-tuck", "neck-flexion", "shoulder-roll", "cross-body-stretch", "child-pose"], 14),
  createDayPlan("pain-relief", 16, "Giảm Đau Lưng Nâng Cao", ["knee-to-chest", "supine-twist", "pelvic-tilt", "sphinx-pose", "cat-cow", "prayer-stretch", "standing-back-ext", "corpse-pose"], 14),
  createDayPlan("pain-relief", 17, "Hông Sâu", ["pigeon-pose", "frog-stretch", "hip-flexor-lunge", "figure-four", "butterfly-stretch", "happy-baby", "supine-twist", "corpse-pose"], 14),
  createDayPlan("pain-relief", 18, "Vai Mở Rộng", ["cross-body-stretch", "eagle-arms", "behind-back-clasp", "thread-needle-shoulder", "wall-chest-stretch", "doorway-stretch", "overhead-tricep", "child-pose"], 14),
  createDayPlan("pain-relief", 19, "Toàn Thân Nhẹ Nhàng", ["cat-cow", "child-pose", "standing-side-bend", "ragdoll", "butterfly-stretch", "knee-to-chest", "supine-twist", "corpse-pose"], 14),
  createDayPlan("pain-relief", 20, "Cột Sống Khỏe", ["cat-cow", "cobra-pose", "seated-twist", "supine-twist", "thoracic-extension", "prayer-stretch", "sphinx-pose", "corpse-pose"], 14),
  createDayPlan("pain-relief", 21, "Nghỉ Ngơi", ["corpse-pose", "child-pose", "happy-baby", "supine-twist", "ragdoll"], 8, true),
  createDayPlan("pain-relief", 22, "Mastery: Cổ & Vai", ["neck-tilt-side", "levator-scapulae", "sternocleidomastoid", "chin-tuck", "cross-body-stretch", "eagle-arms", "behind-back-clasp", "thread-needle-shoulder", "child-pose"], 15),
  createDayPlan("pain-relief", 23, "Mastery: Lưng", ["knee-to-chest", "supine-twist", "pelvic-tilt", "sphinx-pose", "cat-cow", "cobra-pose", "prayer-stretch", "standing-back-ext", "corpse-pose"], 15),
  createDayPlan("pain-relief", 24, "Mastery: Hông", ["pigeon-pose", "frog-stretch", "hip-flexor-lunge", "figure-four", "butterfly-stretch", "lizard-pose", "happy-baby", "supine-twist", "corpse-pose"], 15),
  createDayPlan("pain-relief", 25, "Mastery: Ngực & Lưng Trên", ["doorway-stretch", "cobra-pose", "camel-pose", "chest-opener", "thoracic-extension", "cat-cow", "thread-needle-back", "seated-twist", "child-pose"], 15),
  createDayPlan("pain-relief", 26, "Toàn Thân Phục Hồi", ["cat-cow", "child-pose", "standing-side-bend", "ragdoll", "butterfly-stretch", "knee-to-chest", "supine-twist", "happy-baby", "corpse-pose"], 15),
  createDayPlan("pain-relief", 27, "Đánh Giá Tiến Bộ", ["neck-tilt-side", "standing-forward-fold", "butterfly-stretch", "pigeon-pose", "behind-back-clasp", "seated-twist", "corpse-pose"], 12),
  createDayPlan("pain-relief", 28, "Kết Thúc & Duy Trì", ["cat-cow", "child-pose", "pigeon-pose", "seated-twist", "standing-side-bend", "ragdoll", "corpse-pose"], 15),
];

// For brevity, create simplified day plans for remaining 3 programs
function generateProgramDays(programId, exerciseSets) {
  const days = [];
  for (let week = 0; week < 4; week++) {
    for (let d = 1; d <= 7; d++) {
      const dayNum = week * 7 + d;
      const isRest = d === 7;
      const setIndex = Math.min(week, exerciseSets.length - 1);
      const dayExercises = isRest 
        ? ["corpse-pose", "child-pose", "happy-baby"]
        : exerciseSets[setIndex][((d - 1) % exerciseSets[setIndex].length)];
      const duration = isRest ? 5 : (8 + week * 2);
      const themes = ["Nền Tảng", "Xây Dựng", "Nâng Cao", "Mastery"];
      days.push(createDayPlan(programId, dayNum, `${themes[week]} - Ngày ${d}`, dayExercises, duration, isRest));
    }
  }
  return days;
}

const postureExerciseSets = [
  // Week 1
  [
    ["chin-tuck", "shoulder-roll", "cat-cow", "doorway-stretch", "chest-opener", "child-pose"],
    ["neck-tilt-side", "cross-body-stretch", "cobra-pose", "seated-twist", "pelvic-tilt", "corpse-pose"],
    ["chin-tuck", "wall-chest-stretch", "cat-cow", "thread-needle-back", "standing-side-bend", "child-pose"],
    ["shoulder-roll", "overhead-tricep", "doorway-stretch", "cobra-pose", "supine-twist", "corpse-pose"],
    ["neck-rotation", "cross-body-stretch", "chest-opener", "cat-cow", "prayer-stretch", "child-pose"],
    ["chin-tuck", "eagle-arms", "doorway-stretch", "seated-twist", "standing-side-bend", "corpse-pose"],
  ],
  // Week 2
  [
    ["chin-tuck", "shoulder-roll", "cat-cow", "doorway-stretch", "cobra-pose", "thoracic-extension", "child-pose"],
    ["levator-scapulae", "cross-body-stretch", "wall-chest-stretch", "thread-needle-back", "seated-twist", "pelvic-tilt", "corpse-pose"],
    ["chin-tuck", "eagle-arms", "chest-opener", "cat-cow", "supine-twist", "standing-side-bend", "child-pose"],
    ["neck-tilt-side", "behind-back-clasp", "doorway-stretch", "cobra-pose", "thoracic-extension", "prayer-stretch", "corpse-pose"],
    ["chin-tuck", "cross-body-stretch", "camel-pose", "cat-cow", "seated-twist", "ragdoll", "child-pose"],
    ["shoulder-roll", "eagle-arms", "wall-chest-stretch", "thread-needle-back", "supine-twist", "standing-side-bend", "corpse-pose"],
  ],
  // Week 3-4
  [
    ["chin-tuck", "levator-scapulae", "cat-cow", "doorway-stretch", "cobra-pose", "thoracic-extension", "seated-twist", "child-pose"],
    ["neck-tilt-side", "eagle-arms", "behind-back-clasp", "wall-chest-stretch", "camel-pose", "thread-needle-back", "supine-twist", "corpse-pose"],
    ["chin-tuck", "cross-body-stretch", "chest-opener", "cat-cow", "cobra-pose", "thoracic-extension", "standing-side-bend", "child-pose"],
    ["sternocleidomastoid", "shoulder-roll", "doorway-stretch", "camel-pose", "seated-twist", "pelvic-tilt", "ragdoll", "corpse-pose"],
    ["chin-tuck", "eagle-arms", "behind-back-clasp", "cat-cow", "cobra-pose", "thread-needle-back", "supine-twist", "child-pose"],
    ["levator-scapulae", "cross-body-stretch", "wall-chest-stretch", "thoracic-extension", "seated-twist", "standing-side-bend", "corpse-pose"],
  ],
];

const keepFitExerciseSets = [
  [
    ["sun-salutation-a", "world-greatest", "hip-flexor-lunge", "standing-hamstring", "downward-dog", "corpse-pose"],
    ["inchworm", "pigeon-pose", "seated-forward-fold", "standing-quad", "calf-stretch-wall", "ragdoll"],
    ["sun-salutation-a", "world-greatest", "butterfly-stretch", "cobra-pose", "seated-twist", "corpse-pose"],
    ["inchworm", "hip-flexor-lunge", "standing-hamstring", "wide-leg-fold", "downward-dog", "ragdoll"],
    ["sun-salutation-a", "pigeon-pose", "figure-four", "standing-quad", "standing-side-bend", "corpse-pose"],
    ["world-greatest", "inchworm", "seated-forward-fold", "cobra-pose", "supine-twist", "ragdoll"],
  ],
  [
    ["sun-salutation-a", "world-greatest", "pigeon-pose", "hip-flexor-lunge", "standing-hamstring", "downward-dog", "corpse-pose"],
    ["inchworm", "frog-stretch", "seated-forward-fold", "wide-leg-fold", "standing-quad", "calf-stretch-wall", "ragdoll"],
    ["sun-salutation-a", "world-greatest", "butterfly-stretch", "cobra-pose", "camel-pose", "seated-twist", "corpse-pose"],
    ["inchworm", "lizard-pose", "hip-flexor-lunge", "standing-hamstring", "it-band-stretch", "downward-dog", "ragdoll"],
    ["sun-salutation-a", "pigeon-pose", "figure-four", "standing-quad", "thoracic-extension", "standing-side-bend", "corpse-pose"],
    ["world-greatest", "inchworm", "seated-forward-fold", "cobra-pose", "behind-back-clasp", "supine-twist", "ragdoll"],
  ],
  [
    ["sun-salutation-a", "world-greatest", "pigeon-pose", "lizard-pose", "hip-flexor-lunge", "standing-hamstring", "downward-dog", "corpse-pose"],
    ["inchworm", "frog-stretch", "seated-forward-fold", "wide-leg-fold", "standing-quad", "calf-stretch-wall", "it-band-stretch", "ragdoll"],
    ["sun-salutation-a", "world-greatest", "butterfly-stretch", "cobra-pose", "camel-pose", "thoracic-extension", "seated-twist", "corpse-pose"],
    ["inchworm", "lizard-pose", "hip-flexor-lunge", "standing-hamstring", "behind-back-clasp", "eagle-arms", "downward-dog", "ragdoll"],
    ["sun-salutation-a", "pigeon-pose", "frog-stretch", "figure-four", "standing-quad", "standing-side-bend", "supine-twist", "corpse-pose"],
    ["world-greatest", "inchworm", "seated-forward-fold", "cobra-pose", "camel-pose", "behind-back-clasp", "supine-twist", "ragdoll"],
  ],
];

const recoveryExerciseSets = [
  [
    ["shoulder-roll", "neck-rotation", "cat-cow", "hip-flexor-lunge", "standing-quad", "calf-stretch-wall"],
    ["inchworm", "world-greatest", "downward-dog", "standing-hamstring", "standing-forward-fold", "corpse-pose"],
    ["shoulder-roll", "cat-cow", "pigeon-pose", "figure-four", "seated-forward-fold", "ragdoll"],
    ["neck-tilt-side", "cross-body-stretch", "hip-flexor-lunge", "standing-quad", "calf-stretch-wall", "corpse-pose"],
    ["inchworm", "downward-dog", "butterfly-stretch", "knee-to-chest", "supine-twist", "ragdoll"],
    ["shoulder-roll", "cat-cow", "standing-hamstring", "standing-quad", "standing-side-bend", "corpse-pose"],
  ],
  [
    ["shoulder-roll", "neck-rotation", "cat-cow", "hip-flexor-lunge", "pigeon-pose", "standing-quad", "calf-stretch-wall"],
    ["inchworm", "world-greatest", "downward-dog", "standing-hamstring", "seated-forward-fold", "standing-forward-fold", "corpse-pose"],
    ["shoulder-roll", "cat-cow", "pigeon-pose", "figure-four", "butterfly-stretch", "supine-twist", "ragdoll"],
    ["neck-tilt-side", "cross-body-stretch", "hip-flexor-lunge", "standing-quad", "calf-stretch-wall", "knee-to-chest", "corpse-pose"],
    ["inchworm", "world-greatest", "downward-dog", "butterfly-stretch", "seated-forward-fold", "supine-twist", "ragdoll"],
    ["shoulder-roll", "cat-cow", "standing-hamstring", "standing-quad", "standing-side-bend", "happy-baby", "corpse-pose"],
  ],
  [
    ["shoulder-roll", "neck-rotation", "cat-cow", "world-greatest", "hip-flexor-lunge", "pigeon-pose", "standing-quad", "calf-stretch-wall"],
    ["inchworm", "sun-salutation-a", "downward-dog", "standing-hamstring", "seated-forward-fold", "wide-leg-fold", "standing-forward-fold", "corpse-pose"],
    ["shoulder-roll", "cat-cow", "pigeon-pose", "frog-stretch", "figure-four", "butterfly-stretch", "supine-twist", "ragdoll"],
    ["neck-tilt-side", "cross-body-stretch", "eagle-arms", "hip-flexor-lunge", "standing-quad", "calf-stretch-wall", "knee-to-chest", "corpse-pose"],
    ["inchworm", "world-greatest", "sun-salutation-a", "downward-dog", "butterfly-stretch", "seated-forward-fold", "supine-twist", "ragdoll"],
    ["shoulder-roll", "cat-cow", "standing-hamstring", "standing-quad", "it-band-stretch", "standing-side-bend", "happy-baby", "corpse-pose"],
  ],
];

const postureDays = generateProgramDays("posture-fix", postureExerciseSets);
const keepFitDays = generateProgramDays("keep-fit", keepFitExerciseSets);
const recoveryDays = generateProgramDays("recovery", recoveryExerciseSets);

const allDays = [...flexDays, ...painDays, ...postureDays, ...keepFitDays, ...recoveryDays];

// ==================== SEED EXECUTION ====================
async function seed() {
  console.log("🌱 Seeding stretching data...");

  // 1. Insert exercises
  console.log(`  Inserting ${exercises.length} exercises...`);
  for (const ex of exercises) {
    await conn.execute(
      `INSERT INTO stretch_exercises (id, nameVi, nameEn, descriptionVi, bodyArea, difficulty, durationSeconds, reps, sets, tipsVi, equipmentNeeded)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
       ON DUPLICATE KEY UPDATE nameVi=VALUES(nameVi), descriptionVi=VALUES(descriptionVi)`,
      [ex.id, ex.nameVi, ex.nameEn, ex.descriptionVi, ex.bodyArea, ex.difficulty, ex.durationSeconds, ex.reps, ex.sets, ex.tipsVi, "none"]
    );
  }
  console.log(`  ✅ ${exercises.length} exercises inserted`);

  // 2. Insert programs
  console.log(`  Inserting ${programs.length} programs...`);
  for (const p of programs) {
    await conn.execute(
      `INSERT INTO stretch_programs (id, nameVi, nameEn, description, goal, focusAreas, durationDays, difficulty, sortOrder)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
       ON DUPLICATE KEY UPDATE nameVi=VALUES(nameVi), description=VALUES(description)`,
      [p.id, p.nameVi, p.nameEn, p.description, p.goal, p.focusAreas, p.durationDays, p.difficulty, p.sortOrder]
    );
  }
  console.log(`  ✅ ${programs.length} programs inserted`);

  // 3. Insert program days and day exercises
  console.log(`  Inserting ${allDays.length} program days...`);
  for (const day of allDays) {
    const [result] = await conn.execute(
      `INSERT INTO stretch_program_days (programId, dayNumber, theme, totalDurationMinutes, isRestDay)
       VALUES (?, ?, ?, ?, ?)
       ON DUPLICATE KEY UPDATE theme=VALUES(theme), totalDurationMinutes=VALUES(totalDurationMinutes)`,
      [day.programId, day.dayNumber, day.theme, day.totalDurationMinutes, day.isRestDay]
    );
    
    const dayId = result.insertId;
    if (dayId && day.exercises) {
      for (let i = 0; i < day.exercises.length; i++) {
        await conn.execute(
          `INSERT INTO stretch_day_exercises (programDayId, exerciseId, sortOrder)
           VALUES (?, ?, ?)`,
          [dayId, day.exercises[i], i + 1]
        );
      }
    }
  }
  console.log(`  ✅ ${allDays.length} program days inserted with exercises`);

  console.log("🎉 Stretching seed complete!");
  await conn.end();
}

seed().catch(err => { console.error(err); process.exit(1); });
