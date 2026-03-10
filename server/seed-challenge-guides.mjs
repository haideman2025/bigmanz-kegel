/**
 * Seed detailed challenge guides for all 10 challenges.
 * Each challenge gets: 1 overview (day 0) + 21 daily guides.
 * Content is in Vietnamese with practical step-by-step instructions.
 */
import { drizzle } from "drizzle-orm/mysql2";
import { sql } from "drizzle-orm";
import dotenv from "dotenv";
dotenv.config();

const db = drizzle(process.env.DATABASE_URL);

// ============================================================
// CHALLENGE GUIDE DATA
// ============================================================

const CHALLENGES = [
  {
    id: "cold-shower-21",
    name: "21 Ngày Tắm Lạnh",
    overview: {
      title: "Hướng Dẫn Toàn Diện: 21 Ngày Tắm Lạnh",
      content: `# 21 Ngày Tắm Lạnh — Kỷ Luật Thép Bắt Đầu Từ Nước Lạnh

## Tại Sao Tắm Lạnh?

Tắm nước lạnh không chỉ là thử thách ý chí — đây là phương pháp khoa học được chứng minh giúp:

- **Tăng testosterone tự nhiên** lên đến 15% (nghiên cứu từ Thrombosis Research Institute)
- **Kích hoạt mỡ nâu** (brown fat), đốt cháy calo hiệu quả hơn
- **Tăng cường hệ miễn dịch** — giảm 29% ngày nghỉ bệnh (nghiên cứu Hà Lan 2016)
- **Cải thiện tuần hoàn máu** và phục hồi cơ bắp sau tập luyện
- **Tăng dopamine lên 250%** — cảm giác tỉnh táo và hưng phấn tự nhiên

## Phương Pháp Wim Hof

Chương trình này lấy cảm hứng từ Wim Hof — "The Iceman" — người giữ 26 kỷ lục Guinness về chịu lạnh. Phương pháp của ông kết hợp:

1. **Tiếp xúc lạnh có kiểm soát** — tăng dần thời gian
2. **Kỹ thuật thở** — chuẩn bị cơ thể trước khi tắm
3. **Tập trung tinh thần** — kiểm soát phản ứng của cơ thể

## Lộ Trình 21 Ngày

| Tuần | Nhiệt độ | Thời gian | Mục tiêu |
|------|----------|-----------|----------|
| Tuần 1 (Ngày 1-7) | Mát → Lạnh | 30s → 1 phút | Làm quen, xây dựng thói quen |
| Tuần 2 (Ngày 8-14) | Lạnh | 1 → 2 phút | Tăng thời gian, kiểm soát hơi thở |
| Tuần 3 (Ngày 15-21) | Rất lạnh | 2 → 3 phút | Thành thạo, tận hưởng |

## Lưu Ý An Toàn

⚠️ **KHÔNG** tắm lạnh nếu bạn có bệnh tim mạch, huyết áp cao không kiểm soát, hoặc đang mang thai.
⚠️ Luôn bắt đầu từ chân và tay, KHÔNG dội nước lạnh trực tiếp lên đầu.
⚠️ Nếu cảm thấy chóng mặt hoặc tê bì quá mức, dừng ngay lập tức.`,
      benefits: "Tăng testosterone, đốt mỡ, tăng miễn dịch, cải thiện tuần hoàn, tăng dopamine 250%, cải thiện giấc ngủ",
      warnings: "Không phù hợp với người bệnh tim mạch, huyết áp cao. Luôn bắt đầu từ chân tay. Dừng nếu chóng mặt.",
    },
    dailyGuides: [
      { day: 1, title: "Ngày 1: Bước Đầu Tiên — 30 Giây Nước Mát", difficulty: 1,
        content: "Hôm nay bạn chỉ cần 30 giây. Đó là tất cả. Bắt đầu tắm bình thường với nước ấm, sau đó vặn sang nước mát (không cần lạnh hoàn toàn) trong 30 giây cuối. Tập trung vào hơi thở — hít sâu qua mũi, thở ra chậm qua miệng.",
        steps: [
          { step: 1, instruction: "Tắm bình thường với nước ấm trong 3-5 phút", duration: "3-5 phút", tip: "Thư giãn cơ thể hoàn toàn" },
          { step: 2, instruction: "Hít 3 hơi thở sâu để chuẩn bị tinh thần", duration: "15 giây", tip: "Hít vào 4 giây, giữ 4 giây, thở ra 4 giây" },
          { step: 3, instruction: "Vặn nước sang mát (khoảng 20-22°C)", duration: "Ngay lập tức", tip: "Bắt đầu từ chân, di chuyển lên dần" },
          { step: 4, instruction: "Đứng dưới nước mát, tập trung thở đều", duration: "30 giây", tip: "Đếm từ 30 xuống 0, mỗi giây là một chiến thắng" },
        ],
        motivation: "\"Hành trình vạn dặm bắt đầu từ một bước chân.\" — Lão Tử. Hôm nay bạn đã bước bước đầu tiên. 30 giây có thể ngắn, nhưng quyết định bắt đầu mới là điều khó nhất." },
      { day: 2, title: "Ngày 2: Lặp Lại & Xây Dựng — 30 Giây", difficulty: 1,
        content: "Ngày thứ hai thường khó hơn ngày đầu vì bạn đã biết cảm giác lạnh. Nhưng đó chính là bài test ý chí đầu tiên. Giữ nguyên 30 giây, tập trung vào kỹ thuật thở.",
        steps: [
          { step: 1, instruction: "Tắm nước ấm 3 phút", duration: "3 phút", tip: "Rửa sạch cơ thể trước" },
          { step: 2, instruction: "Box Breathing: 4 hơi thở vuông", duration: "1 phút", tip: "Hít 4s → Giữ 4s → Thở 4s → Giữ 4s" },
          { step: 3, instruction: "Chuyển sang nước mát, bắt đầu từ chân", duration: "Ngay lập tức", tip: "Để nước chảy từ chân lên bụng rồi vai" },
          { step: 4, instruction: "Giữ 30 giây dưới nước mát", duration: "30 giây", tip: "Tập trung vào hơi thở, không cố gắng chống lại cái lạnh" },
        ],
        motivation: "\"Kỷ luật là cầu nối giữa mục tiêu và thành tựu.\" — Jim Rohn" },
      { day: 3, title: "Ngày 3: Tăng Lên 45 Giây", difficulty: 1,
        content: "Hôm nay tăng thêm 15 giây. Cơ thể bạn đang bắt đầu thích nghi. Chú ý cảm giác sau khi tắm — sự tỉnh táo, năng lượng tràn đầy.",
        steps: [
          { step: 1, instruction: "Tắm ấm 2-3 phút", duration: "2-3 phút", tip: "Giảm dần thời gian tắm ấm" },
          { step: 2, instruction: "Thở sâu 5 lần", duration: "30 giây", tip: "Mỗi hơi thở sâu hơn hơi trước" },
          { step: 3, instruction: "Chuyển nước lạnh hơn hôm qua một chút", duration: "Ngay lập tức", tip: "Khoảng 18-20°C" },
          { step: 4, instruction: "Giữ 45 giây", duration: "45 giây", tip: "Đếm ngược, tập trung vào từng phần cơ thể" },
        ],
        motivation: "\"Bạn không cần phải vĩ đại để bắt đầu, nhưng bạn phải bắt đầu để trở nên vĩ đại.\" — Zig Ziglar" },
      { day: 4, title: "Ngày 4: 45 Giây — Củng Cố", difficulty: 1, content: "Lặp lại 45 giây. Hôm nay tập trung vào việc thư giãn cơ thể dưới nước lạnh thay vì co cứng.", steps: [{ step: 1, instruction: "Tắm ấm ngắn", duration: "2 phút", tip: "" }, { step: 2, instruction: "Thở sâu chuẩn bị", duration: "30 giây", tip: "Thả lỏng vai" }, { step: 3, instruction: "Nước lạnh 18-20°C", duration: "Ngay lập tức", tip: "Thả lỏng vai và cổ" }, { step: 4, instruction: "Giữ 45 giây, thư giãn", duration: "45 giây", tip: "Cố gắng mỉm cười!" }], motivation: "\"Sức mạnh không đến từ khả năng thể chất. Nó đến từ ý chí bất khuất.\" — Mahatma Gandhi" },
      { day: 5, title: "Ngày 5: 1 Phút Đầu Tiên!", difficulty: 2, content: "Milestone đầu tiên! Hôm nay bạn sẽ đạt mốc 1 phút. Đây là bước nhảy quan trọng — chứng minh rằng bạn có thể vượt qua giới hạn.", steps: [{ step: 1, instruction: "Tắm ấm 2 phút", duration: "2 phút", tip: "" }, { step: 2, instruction: "Power Breathing: 10 hơi thở mạnh", duration: "1 phút", tip: "Hít mạnh qua mũi, thở mạnh qua miệng" }, { step: 3, instruction: "Nước lạnh 16-18°C", duration: "Ngay lập tức", tip: "Bắt đầu từ chân" }, { step: 4, instruction: "GIỮ 1 PHÚT!", duration: "60 giây", tip: "Chia thành 4 phần 15 giây, đếm từng phần" }], motivation: "\"1 phút tắm lạnh = 1 bước tiến khổng lồ trong kỷ luật bản thân.\"" },
      { day: 6, title: "Ngày 6: 1 Phút — Thở Đều", difficulty: 2, content: "Lặp lại 1 phút. Hôm nay tập trung hoàn toàn vào nhịp thở. Mục tiêu: thở đều đặn suốt 60 giây mà không thở hổn hển.", steps: [{ step: 1, instruction: "Tắm ấm ngắn", duration: "2 phút", tip: "" }, { step: 2, instruction: "Box Breathing 6 lần", duration: "1.5 phút", tip: "4-4-4-4" }, { step: 3, instruction: "Nước lạnh", duration: "Ngay lập tức", tip: "" }, { step: 4, instruction: "1 phút, thở đều", duration: "60 giây", tip: "Hít 3s thở 3s, nhịp nhàng" }], motivation: "\"Kiểm soát hơi thở = kiểm soát tâm trí.\"" },
      { day: 7, title: "Ngày 7: 1 Phút — Tuần Đầu Hoàn Thành!", difficulty: 2, content: "Chúc mừng! Bạn đã hoàn thành tuần đầu tiên. Hôm nay giữ 1 phút và tận hưởng cảm giác chiến thắng. Ghi nhận: cơ thể đã thích nghi nhanh hơn bạn nghĩ.", steps: [{ step: 1, instruction: "Tắm ấm 1 phút", duration: "1 phút", tip: "Giảm thời gian ấm" }, { step: 2, instruction: "Thở sâu 3 lần", duration: "20 giây", tip: "" }, { step: 3, instruction: "Nước lạnh 16°C", duration: "Ngay lập tức", tip: "" }, { step: 4, instruction: "1 phút thoải mái", duration: "60 giây", tip: "Cảm nhận sự tỉnh táo" }], motivation: "\"7 ngày liên tiếp. Bạn đã chứng minh rằng ý chí mạnh hơn sự thoải mái.\"" },
      { day: 8, title: "Ngày 8: Tuần 2 — Tăng Lên 1.5 Phút", difficulty: 2, content: "Tuần 2 bắt đầu! Tăng lên 90 giây. Cơ thể bạn đã quen với shock ban đầu — bây giờ là lúc đẩy giới hạn.", steps: [{ step: 1, instruction: "Tắm ấm 1 phút", duration: "1 phút", tip: "" }, { step: 2, instruction: "Wim Hof Breathing: 20 hơi thở nhanh + giữ", duration: "2 phút", tip: "Hít sâu nhanh 20 lần, sau đó thở ra và giữ" }, { step: 3, instruction: "Nước lạnh 14-16°C", duration: "Ngay lập tức", tip: "Lạnh hơn tuần trước" }, { step: 4, instruction: "Giữ 1.5 phút", duration: "90 giây", tip: "Chia 3 phần 30 giây" }], motivation: "\"Comfort zone là nơi đẹp đẽ, nhưng không có gì phát triển ở đó.\"" },
      { day: 9, title: "Ngày 9: 1.5 Phút — Scan Cơ Thể", difficulty: 2, content: "Giữ 90 giây. Hôm nay thực hành body scan: chú ý từng phần cơ thể dưới nước lạnh — chân, bụng, ngực, vai, đầu.", steps: [{ step: 1, instruction: "Tắm ấm ngắn", duration: "1 phút", tip: "" }, { step: 2, instruction: "Thở sâu", duration: "30 giây", tip: "" }, { step: 3, instruction: "Nước lạnh", duration: "Ngay lập tức", tip: "" }, { step: 4, instruction: "90 giây + body scan", duration: "90 giây", tip: "Chú ý cảm giác ở từng phần cơ thể" }], motivation: "\"Nhận thức cơ thể là bước đầu tiên để làm chủ bản thân.\"" },
      { day: 10, title: "Ngày 10: 1.5 Phút — Nửa Chặng Đường", difficulty: 3, content: "Bạn đã đi được gần nửa chặng đường! Hôm nay tập không dùng nước ấm trước — bắt đầu trực tiếp với nước lạnh.", steps: [{ step: 1, instruction: "Wim Hof Breathing 30 hơi", duration: "3 phút", tip: "Không tắm ấm trước" }, { step: 2, instruction: "Bước vào nước lạnh trực tiếp", duration: "Ngay lập tức", tip: "Đây là thử thách thực sự!" }, { step: 3, instruction: "Giữ 90 giây", duration: "90 giây", tip: "Kiểm soát phản ứng shock" }, { step: 4, instruction: "Thở đều sau khi xong", duration: "1 phút", tip: "Cảm nhận dopamine rush" }], motivation: "\"Nửa chặng đường. Không quay lại.\"" },
      { day: 11, title: "Ngày 11: 2 Phút!", difficulty: 3, content: "Milestone mới: 2 phút! Đây là mốc mà hầu hết người bỏ cuộc. Nhưng bạn không phải hầu hết người.", steps: [{ step: 1, instruction: "Power Breathing 20 hơi", duration: "2 phút", tip: "" }, { step: 2, instruction: "Nước lạnh trực tiếp", duration: "Ngay lập tức", tip: "14-16°C" }, { step: 3, instruction: "GIỮ 2 PHÚT", duration: "120 giây", tip: "Chia 4 phần 30 giây" }, { step: 4, instruction: "Kết thúc với 5 hơi thở sâu", duration: "30 giây", tip: "" }], motivation: "\"2 phút nước lạnh mỗi ngày thay đổi cả cuộc đời.\"" },
      { day: 12, title: "Ngày 12: 2 Phút — Tĩnh Tâm", difficulty: 3, content: "2 phút. Hôm nay thực hành thiền dưới nước lạnh — đóng mắt, tập trung vào hơi thở, để cái lạnh trôi qua.", steps: [{ step: 1, instruction: "Thở sâu chuẩn bị", duration: "1 phút", tip: "" }, { step: 2, instruction: "Nước lạnh + nhắm mắt", duration: "Ngay lập tức", tip: "" }, { step: 3, instruction: "2 phút thiền dưới nước lạnh", duration: "120 giây", tip: "Nhắm mắt, tập trung hơi thở" }, { step: 4, instruction: "Mở mắt, cảm nhận", duration: "30 giây", tip: "" }], motivation: "\"Tĩnh lặng trong bão tố — đó là sức mạnh thực sự.\"" },
      { day: 13, title: "Ngày 13: 2 Phút — Lạnh Hơn", difficulty: 3, content: "Giữ 2 phút nhưng hạ nhiệt độ xuống thấp hơn. Mục tiêu: 12-14°C.", steps: [{ step: 1, instruction: "Breathing chuẩn bị", duration: "1 phút", tip: "" }, { step: 2, instruction: "Nước lạnh 12-14°C", duration: "Ngay lập tức", tip: "Lạnh nhất từ trước đến giờ" }, { step: 3, instruction: "2 phút", duration: "120 giây", tip: "Thở đều, thả lỏng" }, { step: 4, instruction: "Sưởi ấm tự nhiên", duration: "2 phút", tip: "Không dùng nước nóng, để cơ thể tự ấm" }], motivation: "\"Cơ thể bạn mạnh hơn bạn nghĩ.\"" },
      { day: 14, title: "Ngày 14: 2 Phút — Tuần 2 Hoàn Thành!", difficulty: 3, content: "2 tuần! Bạn đã vượt qua 2/3 chặng đường. Cơ thể và tinh thần đã thay đổi rõ rệt.", steps: [{ step: 1, instruction: "Wim Hof Breathing 30 hơi", duration: "3 phút", tip: "" }, { step: 2, instruction: "Nước lạnh trực tiếp", duration: "Ngay lập tức", tip: "" }, { step: 3, instruction: "2 phút thoải mái", duration: "120 giây", tip: "Tận hưởng, không chiến đấu" }, { step: 4, instruction: "Ghi nhận cảm xúc", duration: "1 phút", tip: "Viết nhật ký" }], motivation: "\"14 ngày. Bạn đã xây dựng một thói quen mới. Đó là siêu năng lực.\"" },
      { day: 15, title: "Ngày 15: Tuần 3 — 2.5 Phút", difficulty: 4, content: "Tuần cuối cùng! Tăng lên 2.5 phút. Bạn đã là một phiên bản khác của chính mình.", steps: [{ step: 1, instruction: "Power Breathing", duration: "2 phút", tip: "" }, { step: 2, instruction: "Nước lạnh 10-12°C", duration: "Ngay lập tức", tip: "" }, { step: 3, instruction: "2.5 phút", duration: "150 giây", tip: "Bạn đã sẵn sàng" }, { step: 4, instruction: "Sưởi ấm tự nhiên", duration: "2 phút", tip: "" }], motivation: "\"Tuần cuối. Không gì có thể ngăn bạn.\"" },
      { day: 16, title: "Ngày 16: 2.5 Phút — Thở Wim Hof", difficulty: 4, content: "2.5 phút kết hợp Wim Hof breathing hoàn chỉnh.", steps: [{ step: 1, instruction: "Wim Hof: 30 hơi nhanh + giữ hơi 1 phút", duration: "3 phút", tip: "" }, { step: 2, instruction: "Nước lạnh", duration: "Ngay lập tức", tip: "" }, { step: 3, instruction: "2.5 phút", duration: "150 giây", tip: "" }, { step: 4, instruction: "Recovery breathing", duration: "1 phút", tip: "" }], motivation: "\"Mỗi ngày bạn chọn khó khăn, cuộc sống trở nên dễ dàng hơn.\"" },
      { day: 17, title: "Ngày 17: 2.5 Phút — Tự Tin", difficulty: 4, content: "Bạn đã gần đến đích. Hôm nay tắm lạnh với sự tự tin tuyệt đối.", steps: [{ step: 1, instruction: "Thở sâu 5 lần", duration: "30 giây", tip: "" }, { step: 2, instruction: "Bước vào nước lạnh như bước vào nhà", duration: "Ngay lập tức", tip: "Tự tin, không do dự" }, { step: 3, instruction: "2.5 phút", duration: "150 giây", tip: "" }, { step: 4, instruction: "Kết thúc mạnh mẽ", duration: "30 giây", tip: "" }], motivation: "\"Sự tự tin không đến từ việc luôn đúng. Nó đến từ việc không sợ sai.\"" },
      { day: 18, title: "Ngày 18: 3 Phút!", difficulty: 4, content: "3 PHÚT! Đây là mốc cuối cùng. Bạn sẽ đạt được điều mà 95% người không bao giờ thử.", steps: [{ step: 1, instruction: "Wim Hof Breathing đầy đủ", duration: "3 phút", tip: "" }, { step: 2, instruction: "Nước lạnh nhất có thể", duration: "Ngay lập tức", tip: "" }, { step: 3, instruction: "3 PHÚT", duration: "180 giây", tip: "Bạn là chiến binh" }, { step: 4, instruction: "Sưởi ấm tự nhiên", duration: "3 phút", tip: "" }], motivation: "\"3 phút. Bạn đã làm được điều phi thường.\"" },
      { day: 19, title: "Ngày 19: 3 Phút — Thiền Lạnh", difficulty: 5, content: "3 phút thiền dưới nước lạnh. Đỉnh cao của sự kiểm soát tâm trí.", steps: [{ step: 1, instruction: "Breathing chuẩn bị", duration: "2 phút", tip: "" }, { step: 2, instruction: "Nước lạnh + nhắm mắt", duration: "Ngay lập tức", tip: "" }, { step: 3, instruction: "3 phút thiền lạnh", duration: "180 giây", tip: "Hoàn toàn tĩnh lặng" }, { step: 4, instruction: "Mở mắt, mỉm cười", duration: "30 giây", tip: "" }], motivation: "\"Bình yên trong lạnh giá — bạn đã đạt đến một tầm cao mới.\"" },
      { day: 20, title: "Ngày 20: 3 Phút — Gần Đến Đích", difficulty: 5, content: "Ngày áp chót! 3 phút nước lạnh. Bạn đã thay đổi hoàn toàn.", steps: [{ step: 1, instruction: "Breathing", duration: "2 phút", tip: "" }, { step: 2, instruction: "Nước lạnh", duration: "Ngay lập tức", tip: "" }, { step: 3, instruction: "3 phút", duration: "180 giây", tip: "" }, { step: 4, instruction: "Ghi nhận hành trình", duration: "2 phút", tip: "So sánh với ngày 1" }], motivation: "\"Ngày mai là ngày cuối cùng. Nhưng thói quen này sẽ theo bạn mãi mãi.\"" },
      { day: 21, title: "Ngày 21: CHIẾN THẮNG! 🏆", difficulty: 5, content: "BẠN ĐÃ LÀM ĐƯỢC! 21 ngày tắm lạnh liên tiếp. Bạn đã chứng minh rằng ý chí mạnh hơn sự thoải mái. Hôm nay, tắm lạnh 3 phút và tận hưởng cảm giác chiến thắng.", steps: [{ step: 1, instruction: "Wim Hof Breathing đầy đủ", duration: "3 phút", tip: "Lần cuối trong challenge" }, { step: 2, instruction: "Nước lạnh nhất", duration: "Ngay lập tức", tip: "Bước vào như một chiến binh" }, { step: 3, instruction: "3 PHÚT — LẦN CUỐI!", duration: "180 giây", tip: "Tận hưởng mỗi giây" }, { step: 4, instruction: "Ăn mừng chiến thắng!", duration: "∞", tip: "Bạn đã thay đổi" }], motivation: "\"21 ngày. Bạn đã xây dựng kỷ luật thép. Bây giờ, không gì có thể ngăn cản bạn. FOR THE BIG THINGS!\"" },
    ],
  },
  {
    id: "meditation-21",
    name: "21 Ngày Thiền Định",
    overview: {
      title: "Hướng Dẫn Toàn Diện: 21 Ngày Thiền Định",
      content: `# 21 Ngày Thiền Định — Làm Chủ Tâm Trí

## Tại Sao Thiền?

Thiền định không phải là ngồi im không suy nghĩ — đó là luyện tập khả năng tập trung và nhận biết. Nghiên cứu từ Harvard cho thấy thiền 8 tuần thay đổi cấu trúc não bộ:

- **Giảm cortisol 23%** — hormone stress chính
- **Tăng chất xám** ở vùng hippocampus (trí nhớ, học tập)
- **Cải thiện giấc ngủ** — ngủ nhanh hơn 14 phút
- **Tăng khả năng tập trung** lên 16% sau 4 tuần

## Lộ Trình 21 Ngày

| Tuần | Thời gian | Kỹ thuật | Mục tiêu |
|------|-----------|----------|----------|
| Tuần 1 | 5 phút | Breath awareness | Làm quen ngồi yên |
| Tuần 2 | 10 phút | Body scan + Mantra | Đi sâu hơn |
| Tuần 3 | 15-20 phút | Open awareness | Thành thạo |`,
      benefits: "Giảm stress 23%, tăng tập trung 16%, cải thiện giấc ngủ, tăng chất xám não bộ",
      warnings: "Nếu có tiền sử rối loạn tâm thần nặng, tham khảo ý kiến bác sĩ trước khi thiền sâu.",
    },
    dailyGuides: generateSimpleDailyGuides("meditation-21", "Thiền Định", [
      "Ngồi yên 5 phút, tập trung vào hơi thở",
      "Đếm hơi thở từ 1-10, lặp lại",
      "Breath awareness — chú ý hơi thở vào/ra",
      "Thiền với nhạc nền tự nhiên",
      "Body scan — quét cơ thể từ đầu đến chân",
      "Thiền buổi sáng — 5 phút sau khi thức dậy",
      "Tuần 1 hoàn thành! Tăng lên 7 phút",
      "Mantra thiền — lặp lại 'Om' hoặc 'Tĩnh lặng'",
      "10 phút breath counting",
      "Thiền đi bộ — chú ý từng bước chân",
      "Loving-kindness meditation — gửi lòng từ bi",
      "Body scan 10 phút",
      "Thiền với nến — tập trung vào ngọn lửa",
      "Tuần 2 hoàn thành! Tăng lên 15 phút",
      "Open awareness — quan sát mọi thứ không phán xét",
      "Thiền buổi tối — thả lỏng trước khi ngủ",
      "15 phút thiền sâu",
      "Gratitude meditation — biết ơn 3 điều",
      "Visualization — hình dung mục tiêu",
      "20 phút thiền — đỉnh cao",
      "CHIẾN THẮNG! 21 ngày thiền định hoàn thành 🧘",
    ]),
  },
  {
    id: "reading-21",
    name: "21 Ngày Đọc Sách",
    overview: {
      title: "Hướng Dẫn: 21 Ngày Đọc Sách Mỗi Ngày",
      content: `# 21 Ngày Đọc Sách — Xây Dựng Thói Quen Tri Thức

## Tại Sao Đọc Sách?

Warren Buffett dành 80% thời gian mỗi ngày để đọc. Bill Gates đọc 50 cuốn sách mỗi năm. Elon Musk tự học chế tạo tên lửa từ sách.

- **Đọc 20 phút/ngày** = 1.8 triệu từ/năm = khoảng 20 cuốn sách
- **Giảm stress 68%** (nghiên cứu University of Sussex)
- **Tăng vốn từ vựng** và khả năng giao tiếp
- **Phát triển tư duy phản biện** và sáng tạo`,
      benefits: "Giảm stress 68%, tăng kiến thức, phát triển tư duy, mở rộng tầm nhìn",
      warnings: "Chọn sách phù hợp trình độ. Không đọc quá lâu gây mỏi mắt.",
    },
    dailyGuides: generateSimpleDailyGuides("reading-21", "Đọc Sách", [
      "Chọn 1 cuốn sách, đọc 10 phút",
      "Đọc 15 phút, ghi 1 ý hay",
      "Đọc 15 phút buổi sáng",
      "Đọc 20 phút, highlight 3 đoạn",
      "Đọc 20 phút, viết tóm tắt 3 dòng",
      "Đọc 20 phút trước khi ngủ",
      "Tuần 1 xong! Đọc 25 phút",
      "Đọc 25 phút + ghi chú",
      "Đọc 25 phút, chia sẻ 1 ý với bạn",
      "Đọc 30 phút",
      "Đọc 30 phút + mind map",
      "Đọc 30 phút, áp dụng 1 bài học",
      "Đọc 30 phút, viết review ngắn",
      "Tuần 2 xong! Đọc 35 phút",
      "Đọc 35 phút + ghi chú sâu",
      "Đọc 35 phút, thảo luận với ai đó",
      "Đọc 40 phút",
      "Đọc 40 phút + tóm tắt chương",
      "Đọc 40 phút, liên hệ thực tế",
      "Đọc 45 phút",
      "CHIẾN THẮNG! Hoàn thành cuốn sách đầu tiên 📚",
    ]),
  },
  {
    id: "nofap-21",
    name: "21 Ngày NoFap",
    overview: {
      title: "Hướng Dẫn: 21 Ngày NoFap — Kiểm Soát Năng Lượng",
      content: `# 21 Ngày NoFap — Chuyển Hóa Năng Lượng Tình Dục

## Khoa Học Đằng Sau NoFap

Nghiên cứu từ Journal of Endocrinology cho thấy sau 7 ngày kiêng, testosterone tăng 145.7%. Năng lượng tình dục khi được chuyển hóa đúng cách trở thành:

- **Tăng testosterone** và năng lượng
- **Cải thiện tập trung** và động lực
- **Tăng sự tự tin** trong giao tiếp
- **Cải thiện chất lượng giấc ngủ**

## Chiến Lược Vượt Qua

1. Tránh triggers (mạng xã hội, nội dung kích thích)
2. Chuyển hóa năng lượng qua tập thể dục
3. Cold shower khi cảm thấy urge
4. Thiền định và breathing exercises`,
      benefits: "Tăng testosterone 145.7% sau 7 ngày, tăng tập trung, tự tin, năng lượng",
      warnings: "Đây là thử thách cá nhân. Nếu gặp khó khăn tâm lý nghiêm trọng, hãy tìm sự hỗ trợ chuyên môn.",
    },
    dailyGuides: generateSimpleDailyGuides("nofap-21", "NoFap", [
      "Ngày 1: Cam kết. Xóa triggers. Viết lý do.",
      "Ngày 2: Tập thể dục 30 phút khi có urge",
      "Ngày 3: Cold shower + thiền 5 phút",
      "Ngày 4: Đọc sách thay vì lướt điện thoại",
      "Ngày 5: Tập trung vào dự án cá nhân",
      "Ngày 6: Giao tiếp xã hội — gặp bạn bè",
      "Ngày 7: Milestone! Testosterone peak. Tập nặng.",
      "Ngày 8: Journaling — ghi nhận thay đổi",
      "Ngày 9: Thiền 10 phút + cold shower",
      "Ngày 10: Flatline có thể xảy ra — bình thường",
      "Ngày 11: Tập trung vào mục tiêu dài hạn",
      "Ngày 12: Creative outlet — viết, vẽ, nhạc",
      "Ngày 13: Tập thể dục cường độ cao",
      "Ngày 14: 2 tuần! Ghi nhận sự thay đổi rõ rệt",
      "Ngày 15: Meditation 15 phút",
      "Ngày 16: Social skills practice",
      "Ngày 17: Cold shower + breathing",
      "Ngày 18: Đọc về transmutation of sexual energy",
      "Ngày 19: Tập trung vào legacy — bạn muốn để lại gì?",
      "Ngày 20: Gratitude practice",
      "CHIẾN THẮNG! 21 ngày kiểm soát bản thân 💪",
    ]),
  },
  {
    id: "exercise-21",
    name: "21 Ngày Tập Thể Dục",
    overview: {
      title: "Hướng Dẫn: 21 Ngày Tập Thể Dục Mỗi Ngày",
      content: `# 21 Ngày Tập Thể Dục — Xây Dựng Cơ Thể Khỏe Mạnh

## Lộ Trình Tập Luyện

Chương trình thiết kế cho người mới bắt đầu hoặc muốn xây dựng lại thói quen tập luyện. Không cần phòng gym, chỉ cần cơ thể bạn.

| Tuần | Thời gian | Cường độ |
|------|-----------|----------|
| Tuần 1 | 15-20 phút | Nhẹ — làm quen |
| Tuần 2 | 25-30 phút | Trung bình — tăng dần |
| Tuần 3 | 30-40 phút | Cao — thử thách |`,
      benefits: "Tăng sức bền, giảm mỡ, tăng cơ, cải thiện tâm trạng, tăng testosterone",
      warnings: "Khởi động kỹ trước khi tập. Nghỉ ngơi nếu đau. Uống đủ nước.",
    },
    dailyGuides: generateSimpleDailyGuides("exercise-21", "Tập Thể Dục", [
      "Push-ups 3×10 + Squats 3×15 + Plank 30s",
      "Jumping jacks 3×20 + Lunges 3×10 + Crunches 3×15",
      "Push-ups 3×12 + Mountain climbers 3×10 + Plank 45s",
      "Burpees 3×5 + Squats 3×20 + Leg raises 3×10",
      "Full body circuit: 5 bài × 3 rounds",
      "Active recovery: Stretching 20 phút",
      "Tuần 1 test: Max push-ups + max squats",
      "Push-ups 4×12 + Dips 3×8 + Plank 1 phút",
      "Squats 4×20 + Lunges 3×12 + Calf raises 3×20",
      "HIIT: 30s on/30s off × 10 rounds",
      "Upper body focus: Push-ups variations",
      "Lower body focus: Squat variations",
      "Core blast: 6 bài × 3 rounds",
      "Tuần 2 test: Đo tiến bộ",
      "Tabata: 20s on/10s off × 8 rounds × 4 bài",
      "Push-ups 5×15 + Pull-ups/rows 4×8",
      "Leg day: Squats + Lunges + Jump squats",
      "Full body HIIT 30 phút",
      "Strength endurance circuit",
      "Active recovery + mobility",
      "FINAL TEST: Max reps challenge! 🏋️",
    ]),
  },
  {
    id: "gratitude-21",
    name: "21 Ngày Biết Ơn",
    overview: {
      title: "Hướng Dẫn: 21 Ngày Thực Hành Biết Ơn",
      content: `# 21 Ngày Biết Ơn — Thay Đổi Góc Nhìn, Thay Đổi Cuộc Đời

## Khoa Học Về Biết Ơn

Nghiên cứu từ UC Berkeley cho thấy thực hành biết ơn đều đặn:

- **Tăng hạnh phúc 25%**
- **Cải thiện giấc ngủ** — ngủ ngon hơn 10%
- **Giảm triệu chứng trầm cảm** đáng kể
- **Tăng cường mối quan hệ** xã hội`,
      benefits: "Tăng hạnh phúc 25%, cải thiện giấc ngủ, giảm trầm cảm, tăng cường quan hệ",
      warnings: "Không có rủi ro. Thực hành đều đặn để thấy hiệu quả.",
    },
    dailyGuides: generateSimpleDailyGuides("gratitude-21", "Biết Ơn", [
      "Viết 3 điều biết ơn hôm nay",
      "Gửi tin nhắn cảm ơn 1 người",
      "Biết ơn cơ thể — viết 3 điều về sức khỏe",
      "Biết ơn gia đình — gọi điện cho bố/mẹ",
      "Biết ơn công việc — 3 điều tốt về nghề nghiệp",
      "Biết ơn thiên nhiên — đi bộ 15 phút",
      "Tuần 1: Viết thư cảm ơn cho chính mình",
      "Biết ơn thử thách — 3 bài học từ khó khăn",
      "Biết ơn bạn bè — mời 1 người đi cà phê",
      "Gratitude meditation 10 phút",
      "Biết ơn quá khứ — 3 kỷ niệm đẹp",
      "Biết ơn hiện tại — sống trọn vẹn hôm nay",
      "Biết ơn tương lai — viết về ước mơ",
      "Tuần 2: Chia sẻ gratitude journal với ai đó",
      "Biết ơn sức khỏe — tập thể dục",
      "Biết ơn kiến thức — đọc sách 30 phút",
      "Random act of kindness — giúp đỡ người lạ",
      "Biết ơn thất bại — bài học lớn nhất",
      "Viết thư cảm ơn cho mentor/thầy cô",
      "Gratitude walk — đi bộ biết ơn",
      "CHIẾN THẮNG! Gratitude đã trở thành thói quen 🙏",
    ]),
  },
  {
    id: "early-rise-21",
    name: "21 Ngày Dậy Sớm 5AM",
    overview: {
      title: "Hướng Dẫn: 21 Ngày Dậy Sớm 5AM",
      content: `# 21 Ngày Dậy Sớm 5AM — Chinh Phục Buổi Sáng

## The 5AM Club

Robin Sharma, tác giả "The 5AM Club", khẳng định: "Sở hữu buổi sáng = sở hữu cuộc đời."

- **20/20/20 Formula**: 20 phút tập thể dục + 20 phút thiền/journal + 20 phút học
- **Tăng năng suất 300%** trong 2 giờ đầu ngày
- **Cortisol thấp nhất** lúc 5AM — thời điểm tốt nhất để sáng tạo`,
      benefits: "Tăng năng suất 300%, thời gian yên tĩnh để phát triển bản thân, kỷ luật",
      warnings: "Ngủ đủ 7-8 tiếng. Đi ngủ trước 10PM. Không dùng caffeine sau 2PM.",
    },
    dailyGuides: generateSimpleDailyGuides("early-rise-21", "Dậy Sớm 5AM", [
      "Đặt báo thức 5:30AM. Đứng dậy ngay, không snooze.",
      "5:15AM. Uống nước, stretching 5 phút.",
      "5:00AM! Đạt mục tiêu. 20 phút tập thể dục.",
      "5AM + 20/20/20: Tập + Thiền + Đọc sách",
      "5AM + Cold shower + Journaling",
      "5AM + Workout + Planning ngày",
      "Tuần 1 xong! Ghi nhận năng lượng buổi sáng",
      "5AM + Meditation 20 phút",
      "5AM + Deep work 1 tiếng",
      "5AM + Đọc sách 30 phút + Tập 20 phút",
      "5AM + Creative project",
      "5AM + Journaling sâu + Visualization",
      "5AM + HIIT workout + Cold shower",
      "Tuần 2 xong! So sánh năng suất",
      "5AM + Full 20/20/20 routine",
      "5AM + Skill building 1 tiếng",
      "5AM + Nature walk + Meditation",
      "5AM + Side project",
      "5AM + Deep reading + Notes",
      "5AM + Full morning routine tự thiết kế",
      "CHIẾN THẮNG! 5AM đã trở thành bản năng ⏰",
    ]),
  },
  {
    id: "no-sugar-21",
    name: "21 Ngày Không Đường",
    overview: {
      title: "Hướng Dẫn: 21 Ngày Cắt Đường",
      content: `# 21 Ngày Không Đường — Detox Cơ Thể

## Tác Hại Của Đường

WHO khuyến cáo không quá 25g đường/ngày, nhưng người Việt trung bình tiêu thụ 46.5g.

- **Đường gây nghiện** mạnh hơn cocaine (nghiên cứu trên chuột)
- **Giảm testosterone** ở nam giới
- **Tăng viêm nhiễm** toàn cơ thể
- **Gây insulin resistance** — tiền đề tiểu đường`,
      benefits: "Giảm cân, tăng năng lượng, cải thiện da, tăng testosterone, giảm viêm",
      warnings: "Tuần đầu có thể mệt mỏi, đau đầu (sugar withdrawal). Uống nhiều nước.",
    },
    dailyGuides: generateSimpleDailyGuides("no-sugar-21", "Không Đường", [
      "Loại bỏ nước ngọt, trà sữa. Uống nước lọc.",
      "Không bánh kẹo. Thay bằng trái cây tươi.",
      "Đọc nhãn thực phẩm — tìm đường ẩn",
      "Nấu ăn tại nhà — kiểm soát nguyên liệu",
      "Withdrawal symptoms? Bình thường. Uống nước.",
      "Thay đường bằng stevia hoặc monk fruit",
      "Tuần 1 xong! Cân nặng đã giảm?",
      "Meal prep cho tuần 2",
      "Tìm hiểu glycemic index",
      "Thử công thức smoothie không đường",
      "Ăn nhiều protein + chất béo lành mạnh",
      "Đọc về insulin resistance",
      "Nấu món ngon không đường",
      "Tuần 2 xong! Da đã sáng hơn?",
      "Advanced: Giảm cả tinh bột trắng",
      "Intermittent fasting + no sugar",
      "Tìm hiểu về gut health",
      "Nấu ăn sáng tạo không đường",
      "Chia sẻ công thức với bạn bè",
      "Meal plan cho sau challenge",
      "CHIẾN THẮNG! Cơ thể đã detox hoàn toàn 🍎",
    ]),
  },
  {
    id: "social-21",
    name: "21 Ngày Kết Nối",
    overview: {
      title: "Hướng Dẫn: 21 Ngày Kết Nối Xã Hội",
      content: `# 21 Ngày Kết Nối — Xây Dựng Mối Quan Hệ Chất Lượng

## Tại Sao Kết Nối Quan Trọng?

Harvard Study of Adult Development (75 năm nghiên cứu) kết luận: **Mối quan hệ tốt là yếu tố số 1 quyết định hạnh phúc và sức khỏe.**

- **Giảm 50% nguy cơ tử vong sớm** (meta-analysis 148 nghiên cứu)
- **Tăng oxytocin** — hormone gắn kết
- **Cải thiện sức khỏe tâm thần** đáng kể`,
      benefits: "Tăng hạnh phúc, giảm cô đơn, mở rộng network, phát triển EQ",
      warnings: "Tôn trọng ranh giới cá nhân. Chất lượng quan trọng hơn số lượng.",
    },
    dailyGuides: generateSimpleDailyGuides("social-21", "Kết Nối", [
      "Gọi điện cho 1 người bạn lâu không liên lạc",
      "Bắt chuyện với 1 người lạ (quán cà phê, gym)",
      "Viết tin nhắn cảm ơn cho 3 người",
      "Mời 1 đồng nghiệp đi ăn trưa",
      "Tham gia 1 group/community online",
      "Lắng nghe ai đó 15 phút không ngắt lời",
      "Tuần 1: Tổ chức gặp mặt nhỏ (2-3 người)",
      "Giúp đỡ 1 người không cần đền đáp",
      "Chia sẻ 1 câu chuyện cá nhân với bạn thân",
      "Tham gia 1 sự kiện networking",
      "Viết review tốt cho 1 doanh nghiệp nhỏ",
      "Mentor hoặc giúp đỡ 1 người trẻ hơn",
      "Deep conversation với 1 người quan trọng",
      "Tuần 2: Tổ chức hoạt động nhóm",
      "Reconnect với 1 người thầy/cô cũ",
      "Volunteer 2 tiếng cho cộng đồng",
      "Viết thư tay cho ai đó đặc biệt",
      "Tham gia 1 lớp học/workshop mới",
      "Host dinner cho bạn bè",
      "Chia sẻ gratitude công khai",
      "CHIẾN THẮNG! Network đã mở rộng đáng kể 🤝",
    ]),
  },
  {
    id: "digital-detox-21",
    name: "21 Ngày Digital Detox",
    overview: {
      title: "Hướng Dẫn: 21 Ngày Digital Detox",
      content: `# 21 Ngày Digital Detox — Giải Phóng Khỏi Màn Hình

## Thực Trạng

Người Việt trung bình dùng smartphone **6.5 giờ/ngày**. Social media chiếm 2.5 giờ. Hậu quả:

- **Giảm attention span** xuống 8 giây (thấp hơn cá vàng)
- **Tăng anxiety và depression** 70% ở người dùng >3h/ngày
- **Giảm chất lượng giấc ngủ** do blue light
- **Dopamine addiction** — cần stimulus liên tục`,
      benefits: "Tăng tập trung, cải thiện giấc ngủ, giảm anxiety, có thêm 2-3 giờ/ngày",
      warnings: "Giảm dần, không cắt đột ngột. Giữ liên lạc cần thiết.",
    },
    dailyGuides: generateSimpleDailyGuides("digital-detox-21", "Digital Detox", [
      "Tắt notifications không cần thiết",
      "Không điện thoại 1 giờ đầu sau khi thức",
      "Screen time limit: 4 giờ/ngày",
      "Xóa 1 app social media ít dùng nhất",
      "Không điện thoại khi ăn",
      "Đọc sách thay vì scroll trước ngủ",
      "Tuần 1: Đo screen time — giảm bao nhiêu?",
      "Grayscale mode — điện thoại đen trắng",
      "Không điện thoại 2 giờ trước ngủ",
      "Screen time limit: 3 giờ/ngày",
      "Social media fast — 1 ngày không MXH",
      "Thay thế: đi bộ, tập thể dục, đọc sách",
      "Mindful phone use — hỏi 'tại sao?' trước khi mở",
      "Tuần 2: Cảm nhận sự khác biệt",
      "Screen time limit: 2.5 giờ/ngày",
      "Digital sunset: không màn hình sau 8PM",
      "1 ngày offline hoàn toàn (cuối tuần)",
      "Thay social media bằng journaling",
      "Phone-free zones: phòng ngủ, bàn ăn",
      "Screen time limit: 2 giờ/ngày",
      "CHIẾN THẮNG! Bạn đã tự do khỏi màn hình 📵",
    ]),
  },
];

/**
 * Helper to generate simple daily guides from a list of descriptions
 */
function generateSimpleDailyGuides(challengeId, challengeName, descriptions) {
  return descriptions.map((desc, idx) => {
    const day = idx + 1;
    const difficulty = day <= 7 ? 1 : day <= 14 ? 2 : day <= 18 ? 3 : day <= 20 ? 4 : 5;
    const isWeekEnd = day === 7 || day === 14 || day === 21;
    
    const motivations = [
      "\"Mỗi ngày là một cơ hội mới.\"",
      "\"Kỷ luật tạo nên tự do.\"",
      "\"Bạn mạnh hơn bạn nghĩ.\"",
      "\"Tiến bộ, không hoàn hảo.\"",
      "\"Thói quen nhỏ, thay đổi lớn.\"",
      "\"Đừng bỏ cuộc. Đừng bao giờ.\"",
      "\"1 tuần! Bạn đã chứng minh rồi.\"",
      "\"Tiếp tục. Mỗi ngày đều quan trọng.\"",
      "\"Sự kiên trì là chìa khóa.\"",
      "\"Nửa chặng đường. Không quay lại.\"",
      "\"Bạn đang thay đổi từng ngày.\"",
      "\"Comfort zone đang thu nhỏ.\"",
      "\"Kỷ luật = Tự do.\"",
      "\"2 tuần! Thói quen đang hình thành.\"",
      "\"Tuần cuối. Bạn sắp chiến thắng.\"",
      "\"Mỗi bước đều đáng giá.\"",
      "\"Gần đến đích rồi!\"",
      "\"Sức mạnh nội tại đang lớn dần.\"",
      "\"Bạn là phiên bản tốt nhất.\"",
      "\"Ngày mai là ngày cuối!\"",
      "\"CHIẾN THẮNG! FOR THE BIG THINGS!\"",
    ];

    return {
      day,
      title: `Ngày ${day}: ${desc.split(' — ')[0] || desc.substring(0, 50)}`,
      difficulty,
      content: desc,
      steps: [
        { step: 1, instruction: "Chuẩn bị tinh thần và không gian", duration: "2 phút", tip: "Tìm nơi yên tĩnh" },
        { step: 2, instruction: desc, duration: "Theo hướng dẫn", tip: "Tập trung 100%" },
        { step: 3, instruction: "Ghi nhận cảm xúc và bài học", duration: "3 phút", tip: "Viết vào nhật ký" },
        { step: 4, instruction: "Check-in trên app", duration: "30 giây", tip: "Duy trì streak!" },
      ],
      motivation: motivations[idx] || "\"Tiếp tục tiến lên!\"",
    };
  });
}

// ============================================================
// INSERT INTO DATABASE
// ============================================================

async function seed() {
  console.log("🌱 Seeding challenge guides...");

  for (const challenge of CHALLENGES) {
    // Insert overview (day 0)
    await db.execute(sql`INSERT INTO challenge_guides (challengeId, dayNumber, titleVi, contentVi, practiceSteps, benefitsVi, warningsVi, motivationVi, difficulty)
            VALUES (${challenge.id}, 0, ${challenge.overview.title}, ${challenge.overview.content}, ${null}, ${challenge.overview.benefits}, ${challenge.overview.warnings}, ${"\"Hành trình vạn dặm bắt đầu từ một bước chân.\""}, 0)
            ON DUPLICATE KEY UPDATE titleVi=VALUES(titleVi), contentVi=VALUES(contentVi)`);

    // Insert daily guides
    for (const guide of challenge.dailyGuides) {
      const stepsJson = JSON.stringify(guide.steps);
      await db.execute(sql`INSERT INTO challenge_guides (challengeId, dayNumber, titleVi, contentVi, practiceSteps, motivationVi, difficulty)
              VALUES (${challenge.id}, ${guide.day}, ${guide.title}, ${guide.content}, ${stepsJson}, ${guide.motivation}, ${guide.difficulty})
              ON DUPLICATE KEY UPDATE titleVi=VALUES(titleVi), contentVi=VALUES(contentVi)`);
    }

    console.log(`  ✅ ${challenge.name}: overview + ${challenge.dailyGuides.length} daily guides`);
  }

  console.log("\n🎉 All challenge guides seeded!");
  process.exit(0);
}

seed().catch(err => {
  console.error("Seed failed:", err);
  process.exit(1);
});
