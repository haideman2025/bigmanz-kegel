/**
 * DESIGN: Deep Current — Program Guide System
 * Full-screen guide for each exercise program with:
 * - Hero image per program
 * - Step-by-step visual carousel
 * - Muscle group highlights
 * - Benefits, tips, and common mistakes
 * - Animated transitions
 */
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  ChevronLeft,
  ChevronRight,
  Play,
  Target,
  Zap,
  AlertTriangle,
  CheckCircle2,
  Clock,
  Repeat,
  Flame,
  Shield,
  Heart,
  Brain,
  Wind,
  Dumbbell,
} from "lucide-react";

// ========== PROGRAM IMAGE MAP ==========
const PROGRAM_IMAGES: Record<string, string> = {
  // Kegel programs
  surface: "https://d2xsxph8kpxj0f.cloudfront.net/310519663384433292/9q6sMPn4hVotLCbp8FdcTT/ex-kegel-surface-WsdhviDVEGExcd3KZkeWXR.webp",
  shallow: "https://d2xsxph8kpxj0f.cloudfront.net/310519663384433292/9q6sMPn4hVotLCbp8FdcTT/ex-kegel-surface-WsdhviDVEGExcd3KZkeWXR.webp",
  twilight: "https://d2xsxph8kpxj0f.cloudfront.net/310519663384433292/9q6sMPn4hVotLCbp8FdcTT/ex-kegel-hold-ikH95VHJstNk5BRf7uQE5P.webp",
  midnight: "https://d2xsxph8kpxj0f.cloudfront.net/310519663384433292/9q6sMPn4hVotLCbp8FdcTT/ex-kegel-advanced-D5byvY7MeUUdi5eJQNQ7f3.webp",
  abyssal: "https://d2xsxph8kpxj0f.cloudfront.net/310519663384433292/9q6sMPn4hVotLCbp8FdcTT/ex-kegel-advanced-D5byvY7MeUUdi5eJQNQ7f3.webp",
  hadal: "https://d2xsxph8kpxj0f.cloudfront.net/310519663384433292/9q6sMPn4hVotLCbp8FdcTT/ex-kegel-advanced-D5byvY7MeUUdi5eJQNQ7f3.webp",
  // Meditation programs
  "calm-breath": "https://d2xsxph8kpxj0f.cloudfront.net/310519663384433292/9q6sMPn4hVotLCbp8FdcTT/ex-breathing-calm-oStK8RCLYGiXg24ndwr6eU.webp",
  "box-breathing": "https://d2xsxph8kpxj0f.cloudfront.net/310519663384433292/9q6sMPn4hVotLCbp8FdcTT/ex-breathing-box-Noy83JpaQvwTDdzYvuLkSX.webp",
  "power-breath": "https://d2xsxph8kpxj0f.cloudfront.net/310519663384433292/9q6sMPn4hVotLCbp8FdcTT/ex-breathing-power-ZwvxLBAxKFVCcyDkhPeZxr.webp",
  // Bodyweight programs
  "pelvic-bridge": "https://d2xsxph8kpxj0f.cloudfront.net/310519663384433292/9q6sMPn4hVotLCbp8FdcTT/ex-bridge-up-chm8RnoNdhm7EJfUrzvif8.webp",
  "deep-squat": "https://d2xsxph8kpxj0f.cloudfront.net/310519663384433292/9q6sMPn4hVotLCbp8FdcTT/ex-squat-deep-MU5sCMaPd4CEYzkmNqGuq2.webp",
  "plank-kegel": "https://d2xsxph8kpxj0f.cloudfront.net/310519663384433292/9q6sMPn4hVotLCbp8FdcTT/ex-plank-kegel-mpqq7wasKMosBkFhGEs47e.webp",
};

// Step-type specific images
const STEP_IMAGES: Record<string, string> = {
  squeeze: "https://d2xsxph8kpxj0f.cloudfront.net/310519663384433292/9q6sMPn4hVotLCbp8FdcTT/ex-kegel-surface-WsdhviDVEGExcd3KZkeWXR.webp",
  hold: "https://d2xsxph8kpxj0f.cloudfront.net/310519663384433292/9q6sMPn4hVotLCbp8FdcTT/ex-kegel-hold-ikH95VHJstNk5BRf7uQE5P.webp",
  relax: "https://d2xsxph8kpxj0f.cloudfront.net/310519663384433292/9q6sMPn4hVotLCbp8FdcTT/ex-kegel-relax-ZFGXPYexwnMDakpqMkTwxC.webp",
  rest: "https://d2xsxph8kpxj0f.cloudfront.net/310519663384433292/9q6sMPn4hVotLCbp8FdcTT/ex-kegel-relax-ZFGXPYexwnMDakpqMkTwxC.webp",
  inhale: "https://d2xsxph8kpxj0f.cloudfront.net/310519663384433292/9q6sMPn4hVotLCbp8FdcTT/ex-breathing-calm-oStK8RCLYGiXg24ndwr6eU.webp",
  exhale: "https://d2xsxph8kpxj0f.cloudfront.net/310519663384433292/9q6sMPn4hVotLCbp8FdcTT/ex-breathing-power-ZwvxLBAxKFVCcyDkhPeZxr.webp",
  active: "https://d2xsxph8kpxj0f.cloudfront.net/310519663384433292/9q6sMPn4hVotLCbp8FdcTT/ex-bridge-up-chm8RnoNdhm7EJfUrzvif8.webp",
  pause: "https://d2xsxph8kpxj0f.cloudfront.net/310519663384433292/9q6sMPn4hVotLCbp8FdcTT/ex-kegel-relax-ZFGXPYexwnMDakpqMkTwxC.webp",
};

export { PROGRAM_IMAGES, STEP_IMAGES };

// ========== PROGRAM GUIDE DATA ==========
interface StepGuide {
  type: string;
  label: string;
  duration: number;
  instruction: string;
  detailedSteps: string[];
  muscleGroups: string[];
  breathingCue: string;
  commonMistake: string;
  image?: string;
}

interface ProgramGuideData {
  id: string;
  benefits: string[];
  muscleGroups: string[];
  difficulty: number; // 1-5
  preparation: string;
  tips: string[];
  warnings: string[];
  stepGuides: StepGuide[];
}

const PROGRAM_GUIDES: Record<string, ProgramGuideData> = {
  surface: {
    id: "surface",
    benefits: ["Tăng cường kiểm soát cơ sàn chậu", "Cải thiện tuần hoàn máu vùng chậu", "Hỗ trợ chức năng sinh lý", "Giảm nguy cơ tiểu không tự chủ"],
    muscleGroups: ["Cơ sàn chậu (PC muscle)", "Cơ nâng hậu môn", "Cơ mu-cụt"],
    difficulty: 1,
    preparation: "Ngồi thẳng lưng trên ghế hoặc sàn. Thả lỏng vai, đùi và bụng. Hít thở đều 3-5 nhịp trước khi bắt đầu.",
    tips: ["Tưởng tượng bạn đang nhịn tiểu — đó chính là cơ sàn chậu", "KHÔNG siết bụng, đùi hoặc mông", "Thở đều trong suốt bài tập, không nín thở"],
    warnings: ["Không tập khi bàng quang đầy", "Dừng ngay nếu cảm thấy đau"],
    stepGuides: [
      {
        type: "squeeze", label: "Siết", duration: 3,
        instruction: "Siết cơ sàn chậu như đang nhịn tiểu",
        detailedSteps: ["Tập trung vào vùng giữa hậu môn và bộ phận sinh dục", "Siết nhẹ nhàng, nâng cơ hướng LÊN TRÊN", "Giữ bụng, đùi, mông hoàn toàn thả lỏng", "Cảm nhận lực siết tăng dần từ 0% → 70%"],
        muscleGroups: ["Cơ sàn chậu", "Cơ mu-cụt"],
        breathingCue: "Thở ra nhẹ nhàng khi siết",
        commonMistake: "Siết mông hoặc bụng thay vì cơ sàn chậu",
      },
      {
        type: "relax", label: "Thả", duration: 3,
        instruction: "Thả lỏng hoàn toàn, hít vào nhẹ nhàng",
        detailedSteps: ["Từ từ thả lỏng cơ sàn chậu", "Cảm nhận cơ giãn ra hoàn toàn", "Hít vào sâu qua mũi", "Nghỉ ngơi chuẩn bị cho lần siết tiếp"],
        muscleGroups: ["Cơ sàn chậu (thả lỏng)"],
        breathingCue: "Hít vào sâu qua mũi",
        commonMistake: "Không thả lỏng hoàn toàn trước khi siết lại",
      },
    ],
  },
  shallow: {
    id: "shallow",
    benefits: ["Tăng sức bền cơ sàn chậu", "Cải thiện khả năng giữ lâu", "Nâng cao kiểm soát xuất tinh", "Tăng cường tuần hoàn máu"],
    muscleGroups: ["Cơ sàn chậu", "Cơ nâng hậu môn", "Cơ mu-cụt"],
    difficulty: 2,
    preparation: "Ngồi thoải mái, lưng thẳng. Đã quen với bài Surface. Hít thở sâu 5 nhịp.",
    tips: ["Tăng dần lực siết so với Level 1", "Tập trung vào việc giữ đều lực trong 5 giây", "Thả lỏng hoàn toàn giữa các lần siết"],
    warnings: ["Không cố gắng quá sức", "Nghỉ ngơi nếu cơ mỏi"],
    stepGuides: [
      {
        type: "squeeze", label: "Siết", duration: 5,
        instruction: "Siết chặt và giữ đều",
        detailedSteps: ["Siết cơ sàn chậu với lực mạnh hơn Level 1", "Nâng cơ hướng lên trên, giữ đều lực", "Duy trì lực siết ổn định trong 5 giây", "Không để lực giảm dần — giữ vững"],
        muscleGroups: ["Cơ sàn chậu", "Cơ mu-cụt"],
        breathingCue: "Thở ra từ từ khi siết",
        commonMistake: "Lực siết giảm dần thay vì giữ đều",
      },
      {
        type: "relax", label: "Thả", duration: 3,
        instruction: "Thả từ từ, cảm nhận cơ giãn ra",
        detailedSteps: ["Thả lỏng cơ sàn chậu từ từ", "Cảm nhận sự khác biệt giữa siết và thả", "Hít vào sâu, thư giãn toàn thân", "Chuẩn bị cho lần siết tiếp theo"],
        muscleGroups: ["Cơ sàn chậu (phục hồi)"],
        breathingCue: "Hít vào sâu qua mũi",
        commonMistake: "Thả quá nhanh, không cảm nhận được cơ",
      },
    ],
  },
  twilight: {
    id: "twilight",
    benefits: ["Tăng cường kiểm soát cơ", "Phát triển sức bền cao", "Cải thiện khả năng giữ", "Nâng cao hiệu suất sinh lý"],
    muscleGroups: ["Cơ sàn chậu", "Cơ nâng hậu môn", "Cơ mu-cụt", "Cơ lõi sâu"],
    difficulty: 3,
    preparation: "Đã hoàn thành Level 2. Ngồi thẳng, thả lỏng. Hít thở sâu 5 nhịp.",
    tips: ["Bước 'Giữ' là chìa khóa — duy trì lực ổn định", "Phối hợp hơi thở đều đặn", "Không gồng cơ bụng khi giữ"],
    warnings: ["Dừng nếu cảm thấy mỏi quá mức", "Không tập quá 2 lần/ngày ở level này"],
    stepGuides: [
      {
        type: "squeeze", label: "Siết", duration: 5,
        instruction: "Siết mạnh từ đáy lên",
        detailedSteps: ["Siết cơ sàn chậu với lực mạnh", "Tưởng tượng nâng cơ từ đáy chậu lên rốn", "Giữ lực ổn định, không dao động", "Chuẩn bị chuyển sang giai đoạn giữ"],
        muscleGroups: ["Cơ sàn chậu", "Cơ mu-cụt", "Cơ lõi sâu"],
        breathingCue: "Thở ra khi siết",
        commonMistake: "Siết quá mạnh ngay từ đầu rồi hết lực",
      },
      {
        type: "hold", label: "Giữ", duration: 3,
        instruction: "Giữ nguyên lực siết, thở đều",
        detailedSteps: ["Duy trì lực siết ở mức 80%", "Thở đều đặn — KHÔNG nín thở", "Tập trung vào cảm giác cơ đang làm việc", "Giữ vững, không để cơ chùng"],
        muscleGroups: ["Cơ sàn chậu (isometric hold)"],
        breathingCue: "Hít thở đều, nhẹ nhàng",
        commonMistake: "Nín thở khi giữ — gây tăng áp lực bụng",
      },
      {
        type: "relax", label: "Thả", duration: 3,
        instruction: "Thả từ từ, hít vào sâu",
        detailedSteps: ["Thả lỏng cơ sàn chậu từ từ", "Hít vào sâu qua mũi", "Cảm nhận cơ phục hồi", "Thư giãn toàn thân trước lần tiếp"],
        muscleGroups: ["Cơ sàn chậu (phục hồi)"],
        breathingCue: "Hít vào sâu",
        commonMistake: "Không nghỉ đủ giữa các lần",
      },
    ],
  },
  "calm-breath": {
    id: "calm-breath",
    benefits: ["Giảm stress và cortisol", "Cải thiện giấc ngủ", "Tăng testosterone tự nhiên", "Ổn định nhịp tim"],
    muscleGroups: ["Cơ hoành", "Phổi", "Hệ thần kinh phó giao cảm"],
    difficulty: 1,
    preparation: "Ngồi thoải mái, mắt nhắm nhẹ. Thả lỏng vai và hàm. Đặt lưỡi chạm vòm miệng.",
    tips: ["Hít vào bằng mũi, thở ra bằng miệng", "Phình bụng khi hít vào (thở bụng)", "Tập trước khi ngủ để hiệu quả tốt nhất"],
    warnings: ["Dừng nếu chóng mặt", "Không tập khi đang lái xe"],
    stepGuides: [
      {
        type: "inhale", label: "Hít vào", duration: 4,
        instruction: "Hít vào bằng mũi, đếm đến 4",
        detailedSteps: ["Hít vào chậm và sâu qua mũi", "Phình bụng ra — thở bằng cơ hoành", "Đếm nhẩm 1-2-3-4", "Cảm nhận phổi mở rộng hoàn toàn"],
        muscleGroups: ["Cơ hoành", "Cơ liên sườn"],
        breathingCue: "Hít vào sâu qua mũi",
        commonMistake: "Nâng vai khi hít vào thay vì phình bụng",
      },
      {
        type: "hold", label: "Giữ hơi", duration: 7,
        instruction: "Giữ hơi thở, đếm đến 7",
        detailedSteps: ["Giữ hơi thở nhẹ nhàng", "Không gồng cổ hay vai", "Đếm nhẩm 1 đến 7", "Thư giãn cơ mặt và hàm"],
        muscleGroups: ["Thanh quản", "Cơ hoành (giữ)"],
        breathingCue: "Giữ hơi nhẹ nhàng",
        commonMistake: "Gồng cơ khi giữ hơi — phải thư giãn",
      },
      {
        type: "exhale", label: "Thở ra", duration: 8,
        instruction: "Thở ra bằng miệng, đếm đến 8",
        detailedSteps: ["Thở ra từ từ qua miệng", "Tạo âm thanh 'whoosh' nhẹ", "Xẹp bụng, đẩy hết khí ra", "Đếm nhẩm 1 đến 8"],
        muscleGroups: ["Cơ hoành", "Cơ bụng ngang"],
        breathingCue: "Thở ra từ từ qua miệng",
        commonMistake: "Thở ra quá nhanh, không đủ 8 nhịp",
      },
    ],
  },
  "box-breathing": {
    id: "box-breathing",
    benefits: ["Tăng tập trung và minh mẫn", "Giảm cortisol hiệu quả", "Kỹ thuật của Navy SEALs", "Cải thiện sức khỏe tinh thần"],
    muscleGroups: ["Cơ hoành", "Phổi", "Hệ thần kinh tự chủ"],
    difficulty: 1,
    preparation: "Ngồi thẳng lưng, vai thả lỏng. Mắt nhắm hoặc nhìn xuống. Hít thở tự nhiên 3 nhịp.",
    tips: ["Hình dung một hình vuông — mỗi cạnh là 1 giai đoạn", "Giữ nhịp đều đặn, không vội", "Tập 4-5 phút mỗi ngày để thấy hiệu quả"],
    warnings: ["Dừng nếu chóng mặt hoặc khó thở"],
    stepGuides: [
      {
        type: "inhale", label: "Hít vào", duration: 4,
        instruction: "Hít vào đều qua mũi",
        detailedSteps: ["Hít vào chậm, đều qua mũi", "Phình bụng ra từ từ", "Đếm 4 nhịp đều đặn", "Cạnh trên của hình vuông"],
        muscleGroups: ["Cơ hoành"],
        breathingCue: "Hít vào 4 nhịp",
        commonMistake: "Hít quá nhanh hoặc quá sâu",
      },
      {
        type: "hold", label: "Giữ", duration: 4,
        instruction: "Giữ hơi thở",
        detailedSteps: ["Giữ hơi nhẹ nhàng", "Không gồng cơ", "Đếm 4 nhịp", "Cạnh phải của hình vuông"],
        muscleGroups: ["Thanh quản"],
        breathingCue: "Giữ 4 nhịp",
        commonMistake: "Gồng cơ khi giữ hơi",
      },
      {
        type: "exhale", label: "Thở ra", duration: 4,
        instruction: "Thở ra từ từ qua miệng",
        detailedSteps: ["Thở ra chậm, đều qua miệng", "Xẹp bụng từ từ", "Đếm 4 nhịp", "Cạnh dưới của hình vuông"],
        muscleGroups: ["Cơ hoành", "Cơ bụng"],
        breathingCue: "Thở ra 4 nhịp",
        commonMistake: "Thở ra quá nhanh",
      },
      {
        type: "hold", label: "Giữ", duration: 4,
        instruction: "Giữ phổi trống",
        detailedSteps: ["Giữ phổi trống nhẹ nhàng", "Không hít vào sớm", "Đếm 4 nhịp", "Cạnh trái — hoàn thành hình vuông"],
        muscleGroups: ["Cơ hoành (giữ)"],
        breathingCue: "Giữ trống 4 nhịp",
        commonMistake: "Hít vào sớm vì cảm giác thiếu hơi",
      },
    ],
  },
  "power-breath": {
    id: "power-breath",
    benefits: ["Tăng năng lượng mạnh mẽ", "Tăng cường hệ miễn dịch", "Sản sinh testosterone", "Cải thiện sức chịu đựng"],
    muscleGroups: ["Cơ hoành", "Phổi", "Hệ thần kinh giao cảm"],
    difficulty: 3,
    preparation: "Ngồi thẳng hoặc nằm ngửa. KHÔNG tập khi đang đứng. Đã quen với các bài thở cơ bản.",
    tips: ["Hít mạnh qua mũi, thở ra nhanh qua miệng", "Giai đoạn giữ hơi là lúc cơ thể phục hồi", "Có thể chóng mặt nhẹ — hoàn toàn bình thường"],
    warnings: ["KHÔNG tập khi đang đứng hoặc lái xe", "Dừng ngay nếu quá chóng mặt", "Không phù hợp với người có bệnh tim"],
    stepGuides: [
      {
        type: "inhale", label: "Hít mạnh", duration: 2,
        instruction: "Hít vào mạnh và sâu qua mũi",
        detailedSteps: ["Hít vào MẠNH và NHANH qua mũi", "Mở rộng lồng ngực tối đa", "Cảm nhận năng lượng tràn vào", "Chuẩn bị thở ra ngay"],
        muscleGroups: ["Cơ hoành", "Cơ liên sườn"],
        breathingCue: "Hít MẠNH qua mũi",
        commonMistake: "Hít quá nhẹ — cần mạnh và dứt khoát",
      },
      {
        type: "exhale", label: "Thở ra", duration: 2,
        instruction: "Thở ra nhanh qua miệng",
        detailedSteps: ["Thở ra NHANH qua miệng", "Đẩy hết khí ra", "Không cần kiểm soát — thả tự nhiên", "Hít vào lại ngay"],
        muscleGroups: ["Cơ bụng", "Cơ hoành"],
        breathingCue: "Thở ra NHANH",
        commonMistake: "Thở ra quá chậm — cần nhanh và dứt khoát",
      },
    ],
  },
  "pelvic-bridge": {
    id: "pelvic-bridge",
    benefits: ["Tăng cường cơ mông và sàn chậu", "Cải thiện tuần hoàn máu vùng chậu", "Giảm đau lưng dưới", "Tăng sức mạnh cơ lõi"],
    muscleGroups: ["Cơ mông lớn", "Cơ sàn chậu", "Cơ lõi", "Cơ đùi sau"],
    difficulty: 1,
    preparation: "Nằm ngửa trên thảm tập. Co gối, bàn chân đặt phẳng trên sàn. Hai tay đặt dọc thân.",
    tips: ["Siết mông và cơ sàn chậu ĐỒNG THỜI khi nâng hông", "Giữ lưng thẳng — không cong quá mức", "Hạ hông từ từ, không thả rơi"],
    warnings: ["Không cong lưng quá mức khi nâng", "Dừng nếu đau lưng"],
    stepGuides: [
      {
        type: "active", label: "Nâng hông", duration: 5,
        instruction: "Nằm ngửa, co gối, nâng hông lên cao. Siết mông và cơ sàn chậu.",
        detailedSteps: ["Nằm ngửa, co gối 90°, bàn chân phẳng", "Ấn gót chân xuống sàn", "Nâng hông lên cao — tạo đường thẳng vai-hông-gối", "Siết mông + cơ sàn chậu đồng thời"],
        muscleGroups: ["Cơ mông lớn", "Cơ sàn chậu", "Cơ đùi sau"],
        breathingCue: "Thở ra khi nâng hông lên",
        commonMistake: "Cong lưng quá mức thay vì giữ thẳng",
        image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663384433292/9q6sMPn4hVotLCbp8FdcTT/ex-bridge-up-chm8RnoNdhm7EJfUrzvif8.webp",
      },
      {
        type: "hold", label: "Giữ", duration: 5,
        instruction: "Giữ hông ở vị trí cao, siết chặt cơ mông",
        detailedSteps: ["Giữ hông ở vị trí cao nhất", "Siết chặt cơ mông và sàn chậu", "Thở đều, không nín thở", "Cảm nhận cơ đang làm việc"],
        muscleGroups: ["Cơ mông (isometric)", "Cơ sàn chậu"],
        breathingCue: "Thở đều, giữ vững",
        commonMistake: "Hông bị tụt xuống dần",
      },
      {
        type: "pause", label: "Hạ xuống", duration: 3,
        instruction: "Hạ hông từ từ, thở ra nhẹ nhàng",
        detailedSteps: ["Hạ hông xuống TỪ TỪ — đếm 3 nhịp", "Thả lỏng cơ mông và sàn chậu", "Hít vào sâu khi hông chạm sàn", "Nghỉ ngắn trước lần tiếp"],
        muscleGroups: ["Cơ mông (eccentric)", "Cơ lõi"],
        breathingCue: "Hít vào khi hạ xuống",
        commonMistake: "Hạ hông quá nhanh — mất hiệu quả",
      },
    ],
  },
  "deep-squat": {
    id: "deep-squat",
    benefits: ["Mở rộng vùng chậu", "Tăng cường cơ đùi trong", "Cải thiện tuần hoàn sinh dục", "Tăng linh hoạt khớp hông"],
    muscleGroups: ["Cơ tứ đầu đùi", "Cơ đùi trong", "Cơ sàn chậu", "Cơ mông"],
    difficulty: 2,
    preparation: "Đứng thẳng, chân rộng bằng vai. Mũi chân hơi xoay ra ngoài. Hai tay đưa ra trước.",
    tips: ["Giữ lưng thẳng, ngực mở", "Gối không vượt quá mũi chân", "Siết cơ sàn chậu khi giữ tư thế squat"],
    warnings: ["Không squat nếu đau gối", "Giữ gót chân chạm sàn"],
    stepGuides: [
      {
        type: "active", label: "Squat xuống", duration: 3,
        instruction: "Hạ người xuống tư thế squat sâu, giữ lưng thẳng",
        detailedSteps: ["Đẩy hông ra sau như ngồi ghế", "Hạ người từ từ, đếm 3 nhịp", "Giữ lưng thẳng, ngực mở", "Gối hướng ra ngoài theo mũi chân"],
        muscleGroups: ["Cơ tứ đầu đùi", "Cơ mông"],
        breathingCue: "Hít vào khi squat xuống",
        commonMistake: "Gối đổ vào trong — phải hướng ra ngoài",
        image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663384433292/9q6sMPn4hVotLCbp8FdcTT/ex-squat-deep-MU5sCMaPd4CEYzkmNqGuq2.webp",
      },
      {
        type: "hold", label: "Giữ", duration: 10,
        instruction: "Giữ tư thế squat, siết cơ sàn chậu đồng thời",
        detailedSteps: ["Giữ tư thế squat sâu ổn định", "Siết cơ sàn chậu đồng thời", "Thở đều, giữ lưng thẳng", "Cảm nhận cơ đùi và sàn chậu làm việc"],
        muscleGroups: ["Cơ tứ đầu (isometric)", "Cơ sàn chậu", "Cơ đùi trong"],
        breathingCue: "Thở đều, giữ vững",
        commonMistake: "Quên siết cơ sàn chậu — chỉ tập squat thường",
      },
      {
        type: "pause", label: "Đứng lên", duration: 3,
        instruction: "Đứng lên từ từ, thở ra",
        detailedSteps: ["Ấn gót chân xuống, đứng lên từ từ", "Thở ra khi đứng lên", "Siết mông ở vị trí đứng thẳng", "Nghỉ ngắn trước lần tiếp"],
        muscleGroups: ["Cơ mông", "Cơ tứ đầu đùi"],
        breathingCue: "Thở ra khi đứng lên",
        commonMistake: "Đứng lên quá nhanh — mất kiểm soát",
      },
    ],
  },
  "plank-kegel": {
    id: "plank-kegel",
    benefits: ["Tăng cường cơ lõi toàn diện", "Kết hợp Kegel + Core training", "Cải thiện tư thế", "Tăng sức bền tổng thể"],
    muscleGroups: ["Cơ bụng thẳng", "Cơ bụng ngang", "Cơ sàn chậu", "Cơ lưng dưới"],
    difficulty: 3,
    preparation: "Chuẩn bị thảm tập. Đã quen với plank cơ bản và Kegel riêng lẻ.",
    tips: ["Giữ thân thẳng — không cong hoặc võng lưng", "Siết cơ sàn chậu ĐỒNG THỜI với cơ bụng", "Nhìn xuống sàn, cổ thẳng tự nhiên"],
    warnings: ["Dừng nếu đau lưng dưới", "Không giữ plank quá lâu nếu chưa quen"],
    stepGuides: [
      {
        type: "active", label: "Plank", duration: 5,
        instruction: "Vào tư thế plank, giữ thân thẳng",
        detailedSteps: ["Chống khuỷu tay xuống sàn, vai ngay trên khuỷu", "Duỗi chân ra sau, chống mũi chân", "Giữ thân thẳng từ đầu đến gót", "Siết cơ bụng, không để hông tụt"],
        muscleGroups: ["Cơ bụng thẳng", "Cơ bụng ngang", "Cơ lưng dưới"],
        breathingCue: "Thở đều, giữ vững",
        commonMistake: "Hông tụt xuống hoặc nhô lên quá cao",
        image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663384433292/9q6sMPn4hVotLCbp8FdcTT/ex-plank-kegel-mpqq7wasKMosBkFhGEs47e.webp",
      },
      {
        type: "squeeze", label: "Siết Kegel", duration: 5,
        instruction: "Giữ plank + siết cơ sàn chậu đồng thời",
        detailedSteps: ["Giữ tư thế plank ổn định", "Siết cơ sàn chậu hướng lên trên", "Cảm nhận cả cơ bụng và sàn chậu cùng làm việc", "Thở đều, không nín thở"],
        muscleGroups: ["Cơ sàn chậu", "Cơ bụng ngang", "Cơ lõi sâu"],
        breathingCue: "Thở ra khi siết Kegel",
        commonMistake: "Quên giữ plank khi tập trung vào Kegel",
      },
      {
        type: "relax", label: "Thả", duration: 3,
        instruction: "Thả cơ sàn chậu, vẫn giữ plank",
        detailedSteps: ["Thả lỏng cơ sàn chậu", "VẪN giữ tư thế plank", "Hít vào sâu", "Chuẩn bị siết lại"],
        muscleGroups: ["Cơ sàn chậu (thả)", "Cơ bụng (giữ)"],
        breathingCue: "Hít vào sâu",
        commonMistake: "Thả cả plank khi thả Kegel",
      },
      {
        type: "pause", label: "Nghỉ", duration: 3,
        instruction: "Hạ người, nghỉ ngắn",
        detailedSteps: ["Hạ gối xuống sàn", "Ngồi lại gót chân (child's pose)", "Thở sâu, phục hồi", "Chuẩn bị cho lần tiếp"],
        muscleGroups: ["Toàn thân (phục hồi)"],
        breathingCue: "Thở sâu, thư giãn",
        commonMistake: "Nghỉ quá ngắn — cần phục hồi đủ",
      },
    ],
  },
  midnight: {
    id: "midnight",
    benefits: ["Kiểm soát cơ sàn chậu hoàn toàn", "Sức bền vượt trội", "Phản xạ siết nhanh-chậm", "Hiệu suất sinh lý tối ưu"],
    muscleGroups: ["Cơ sàn chậu (toàn bộ)", "Cơ nâng hậu môn", "Cơ mu-cụt", "Cơ lõi sâu"],
    difficulty: 4,
    preparation: "Đã hoàn thành Level 3. Ngồi thẳng, tập trung cao độ. Hít thở sâu 5-7 nhịp.",
    tips: ["Siết tối đa lực ngay từ đầu — không tăng dần", "Giai đoạn giữ là chìa khóa — duy trì 100% lực", "Thả hoàn toàn giữa các lần để cơ phục hồi"],
    warnings: ["Không tập quá 2 lần/ngày", "Nghỉ ngơi đủ giữa các phiên", "Dừng nếu cơ quá mỏi"],
    stepGuides: [
      {
        type: "squeeze", label: "Siết tối đa", duration: 7,
        instruction: "Siết cơ sàn chậu với lực tối đa",
        detailedSteps: ["Siết cơ sàn chậu với 100% lực", "Nâng cơ hướng lên trên mạnh mẽ", "Giữ bụng, đùi, mông thả lỏng", "Duy trì lực ổn định trong 7 giây"],
        muscleGroups: ["Cơ sàn chậu", "Cơ mu-cụt", "Cơ lõi sâu"],
        breathingCue: "Thở ra khi siết",
        commonMistake: "Không đạt lực tối đa — cần siết mạnh hơn",
      },
      {
        type: "hold", label: "Giữ vững", duration: 5,
        instruction: "Giữ nguyên lực siết, không dao động",
        detailedSteps: ["Duy trì lực siết ở mức tối đa", "Thở đều đặn, không nín thở", "Tập trung vào cảm giác cơ đang làm việc", "Không để lực giảm dần"],
        muscleGroups: ["Cơ sàn chậu (isometric)"],
        breathingCue: "Thở đều, nhẹ nhàng",
        commonMistake: "Lực giảm dần trong giai đoạn giữ",
      },
      {
        type: "relax", label: "Thả hoàn toàn", duration: 3,
        instruction: "Thả hoàn toàn, thở sâu phục hồi",
        detailedSteps: ["Thả lỏng cơ sàn chậu hoàn toàn", "Hít vào sâu qua mũi", "Cảm nhận cơ phục hồi", "Chuẩn bị cho lần siết tiếp"],
        muscleGroups: ["Cơ sàn chậu (phục hồi)"],
        breathingCue: "Hít vào sâu",
        commonMistake: "Không thả lỏng hoàn toàn",
      },
    ],
  },
  hadal: {
    id: "hadal",
    benefits: ["Kiểm soát hoàn hảo cơ sàn chậu", "Phản xạ siết nhanh vượt trội", "Sức bền cực đại", "Đỉnh cao hiệu suất sinh lý"],
    muscleGroups: ["Cơ sàn chậu (toàn bộ)", "Cơ nâng hậu môn", "Cơ mu-cụt", "Cơ lõi sâu", "Cơ bụng ngang"],
    difficulty: 5,
    preparation: "Đã hoàn thành Level 5. Đây là cấp độ cao nhất — cần tập trung tuyệt đối. Hít thở sâu 7-10 nhịp.",
    tips: ["Giai đoạn siết nhanh rèn phản xạ — siết dứt khoát", "Giai đoạn siết sâu 15s là thử thách lớn nhất", "Giữ 10s sau siết sâu — đây là lúc cơ phát triển mạnh nhất"],
    warnings: ["Chỉ tập khi đã hoàn thành tốt Level 4-5", "Không tập quá 1 lần/ngày", "Nghỉ ít nhất 1 ngày giữa các phiên"],
    stepGuides: [
      {
        type: "squeeze", label: "Siết nhanh", duration: 2,
        instruction: "Siết nhanh, dứt khoát — 3 lần liên tục",
        detailedSteps: ["Siết cơ sàn chậu NHANH và MẠNH", "Thả ngay sau 2 giây", "Lặp lại 3 lần liên tục", "Rèn luyện phản xạ co cơ nhanh"],
        muscleGroups: ["Cơ sàn chậu (fast-twitch)"],
        breathingCue: "Thở nhanh theo nhịp siết",
        commonMistake: "Siết không đủ nhanh hoặc không đủ mạnh",
      },
      {
        type: "squeeze", label: "Siết sâu", duration: 15,
        instruction: "Siết sâu tối đa, giữ thật lâu 15 giây",
        detailedSteps: ["Siết cơ sàn chậu với lực tối đa", "Nâng cơ hướng lên trên mạnh nhất có thể", "Duy trì lực ổn định trong 15 giây", "Đây là thử thách lớn nhất — kiên trì!"],
        muscleGroups: ["Cơ sàn chậu (slow-twitch)", "Cơ lõi sâu"],
        breathingCue: "Thở đều, không nín thở",
        commonMistake: "Lực giảm dần sau 10 giây — cần duy trì đến hết",
      },
      {
        type: "hold", label: "Giữ tối đa", duration: 10,
        instruction: "Giữ nguyên lực siết 10 giây — đỉnh cao sức bền",
        detailedSteps: ["Tiếp tục duy trì lực siết từ bước trước", "Giữ vững 100% lực trong 10 giây", "Thở đều đặn, tập trung cao độ", "Cơ đang phát triển mạnh nhất lúc này"],
        muscleGroups: ["Cơ sàn chậu (isometric max)"],
        breathingCue: "Thở đều, giữ vững",
        commonMistake: "Bỏ cuộc sớm — cần kiên trì đến hết 10 giây",
      },
      {
        type: "relax", label: "Phục hồi", duration: 5,
        instruction: "Thả hoàn toàn, phục hồi sâu",
        detailedSteps: ["Thả lỏng cơ sàn chậu hoàn toàn", "Hít thở sâu, thư giãn toàn thân", "Cảm nhận cơ phục hồi", "Chuẩn bị tinh thần cho lần tiếp"],
        muscleGroups: ["Cơ sàn chậu (deep recovery)"],
        breathingCue: "Hít sâu, thở ra từ từ",
        commonMistake: "Không nghỉ đủ — cần phục hồi hoàn toàn",
      },
    ],
  },
};

function getGuideData(programId: string): ProgramGuideData | null {
  return PROGRAM_GUIDES[programId] || null;
}

export { getGuideData };

// ========== PROGRAM DETAIL SHEET ==========
interface ProgramDetailSheetProps {
  programId: string;
  programName: string;
  programNameVi: string;
  programDescription: string;
  totalDuration: number;
  reps: number;
  stepsCount: number;
  category: string;
  onClose: () => void;
  onStart: () => void;
}

export function ProgramDetailSheet({
  programId,
  programName,
  programNameVi,
  programDescription,
  totalDuration,
  reps,
  stepsCount,
  category,
  onClose,
  onStart,
}: ProgramDetailSheetProps) {
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const guide = getGuideData(programId);
  const heroImage = PROGRAM_IMAGES[programId];

  const categoryColor = category === "kegel" ? "oklch(0.72 0.15 195)" : category === "meditation" ? "oklch(0.70 0.14 160)" : "oklch(0.75 0.12 80)";
  const CategoryIcon = category === "kegel" ? Shield : category === "meditation" ? Wind : Dumbbell;

  const formatTime = (s: number) => {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return m > 0 ? `${m}m ${sec > 0 ? `${sec}s` : ""}` : `${s}s`;
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0"
        style={{ background: "oklch(0.05 0.02 240 / 0.85)", backdropFilter: "blur(12px)" }}
        onClick={onClose}
      />

      {/* Sheet */}
      <motion.div
        initial={{ y: "100%" }}
        animate={{ y: 0 }}
        exit={{ y: "100%" }}
        transition={{ type: "spring", damping: 30, stiffness: 300 }}
        className="absolute inset-x-0 bottom-0 max-h-[92vh] overflow-y-auto rounded-t-3xl"
        style={{
          background: "oklch(0.10 0.02 240)",
          boxShadow: "0 -10px 60px oklch(0 0 0 / 0.5)",
        }}
      >
        {/* Drag handle */}
        <div className="flex justify-center pt-3 pb-2 sticky top-0 z-10" style={{ background: "oklch(0.10 0.02 240)" }}>
          <div className="w-10 h-1 rounded-full" style={{ background: "oklch(0.30 0.02 240)" }} />
        </div>

        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 w-8 h-8 rounded-full flex items-center justify-center"
          style={{ background: "oklch(0.15 0.02 240 / 0.8)", border: "1px solid oklch(0.25 0.03 240 / 0.5)" }}
        >
          <X className="w-4 h-4 text-muted-foreground" />
        </button>

        {/* Hero Image */}
        {heroImage && (
          <div className="relative mx-4 mt-1 rounded-2xl overflow-hidden" style={{ border: `1px solid ${categoryColor}20` }}>
            <img
              src={heroImage}
              alt={programNameVi}
              className="w-full h-auto object-cover"
              style={{ maxHeight: "220px" }}
              loading="eager"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[oklch(0.10_0.02_240)] via-transparent to-transparent" />
            <div className="absolute bottom-3 left-3">
              <div className="flex items-center gap-2 mb-1">
                <CategoryIcon className="w-4 h-4" style={{ color: categoryColor }} />
                <span className="text-[10px] font-display tracking-wider uppercase" style={{ color: `${categoryColor}90` }}>{programName}</span>
              </div>
              <h2 className="text-xl font-bold text-foreground font-display">{programNameVi}</h2>
            </div>
          </div>
        )}

        {/* Quick Stats */}
        <div className="px-4 mt-4">
          <div className="grid grid-cols-3 gap-2">
            <QuickStat icon={<Clock className="w-3.5 h-3.5" />} value={formatTime(totalDuration)} label="Thời gian" color={categoryColor} />
            <QuickStat icon={<Repeat className="w-3.5 h-3.5" />} value={`${reps}`} label="Lần lặp" color={categoryColor} />
            <QuickStat icon={<Flame className="w-3.5 h-3.5" />} value={`${guide?.difficulty || 1}/5`} label="Độ khó" color={categoryColor} />
          </div>
        </div>

        {/* Description */}
        <div className="px-4 mt-4">
          <p className="text-muted-foreground text-[13px] leading-relaxed">{programDescription}</p>
        </div>

        {guide && (
          <>
            {/* Benefits */}
            <div className="px-4 mt-4">
              <SectionTitle icon={<Heart className="w-3.5 h-3.5" />} title="Lợi ích" color={categoryColor} />
              <div className="grid grid-cols-2 gap-2 mt-2">
                {guide.benefits.map((b, i) => (
                  <div key={i} className="flex items-start gap-2 p-2.5 rounded-xl" style={{ background: `${categoryColor}08`, border: `1px solid ${categoryColor}15` }}>
                    <CheckCircle2 className="w-3.5 h-3.5 flex-shrink-0 mt-0.5" style={{ color: categoryColor }} />
                    <span className="text-[11px] text-foreground/80 leading-relaxed">{b}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Muscle Groups */}
            <div className="px-4 mt-4">
              <SectionTitle icon={<Target className="w-3.5 h-3.5" />} title="Nhóm cơ tập trung" color={categoryColor} />
              <div className="flex flex-wrap gap-1.5 mt-2">
                {guide.muscleGroups.map((m, i) => (
                  <span key={i} className="px-2.5 py-1 rounded-full text-[10px] font-medium" style={{ background: `${categoryColor}12`, color: categoryColor, border: `1px solid ${categoryColor}20` }}>
                    {m}
                  </span>
                ))}
              </div>
            </div>

            {/* Preparation */}
            <div className="px-4 mt-4">
              <SectionTitle icon={<Zap className="w-3.5 h-3.5" />} title="Chuẩn bị" color={categoryColor} />
              <p className="text-muted-foreground text-[12px] leading-relaxed mt-2 p-3 rounded-xl" style={{ background: "oklch(0.13 0.025 240)", border: "1px solid oklch(0.22 0.03 240 / 0.4)" }}>
                {guide.preparation}
              </p>
            </div>

            {/* Step-by-Step Guide */}
            <div className="px-4 mt-5">
              <SectionTitle icon={<Play className="w-3.5 h-3.5" />} title="Hướng dẫn từng bước" color={categoryColor} />

              {/* Step tabs */}
              <div className="flex gap-1.5 mt-3 overflow-x-auto pb-2 -mx-4 px-4">
                {guide.stepGuides.map((step, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveStepIndex(i)}
                    className="flex-shrink-0 px-3 py-1.5 rounded-lg text-[11px] font-medium font-display transition-all"
                    style={{
                      background: activeStepIndex === i ? `${categoryColor}15` : "oklch(0.13 0.025 240)",
                      border: activeStepIndex === i ? `1px solid ${categoryColor}30` : "1px solid oklch(0.22 0.03 240 / 0.4)",
                      color: activeStepIndex === i ? categoryColor : "oklch(0.55 0.03 240)",
                    }}
                  >
                    {i + 1}. {step.label}
                  </button>
                ))}
              </div>

              {/* Active step detail */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStepIndex}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{ duration: 0.2 }}
                  className="mt-3"
                >
                  {(() => {
                    const step = guide.stepGuides[activeStepIndex];
                    if (!step) return null;
                    const stepImage = step.image || STEP_IMAGES[step.type] || STEP_IMAGES.squeeze;

                    return (
                      <div className="rounded-2xl overflow-hidden" style={{ background: "oklch(0.13 0.025 240)", border: "1px solid oklch(0.22 0.03 240 / 0.5)" }}>
                        {/* Step image */}
                        <div className="relative">
                          <img
                            src={stepImage}
                            alt={step.label}
                            className="w-full h-auto object-cover"
                            style={{ maxHeight: "200px" }}
                            loading="eager"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-[oklch(0.13_0.025_240)] via-transparent to-transparent" />
                          <div className="absolute bottom-3 left-3 flex items-center gap-2">
                            <div className="px-3 py-1 rounded-lg backdrop-blur-md" style={{ background: `${categoryColor}20`, border: `1px solid ${categoryColor}30` }}>
                              <span className="text-[11px] font-bold font-display" style={{ color: categoryColor }}>{step.label} · {step.duration}s</span>
                            </div>
                          </div>
                        </div>

                        {/* Step content */}
                        <div className="p-4">
                          {/* Main instruction */}
                          <p className="text-foreground text-[14px] font-semibold font-display mb-3">{step.instruction}</p>

                          {/* Detailed steps */}
                          <div className="space-y-2 mb-4">
                            {step.detailedSteps.map((ds, i) => (
                              <div key={i} className="flex items-start gap-2.5">
                                <div className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5" style={{ background: `${categoryColor}15`, border: `1px solid ${categoryColor}25` }}>
                                  <span className="text-[9px] font-bold font-number" style={{ color: categoryColor }}>{i + 1}</span>
                                </div>
                                <p className="text-[12px] text-foreground/70 leading-relaxed">{ds}</p>
                              </div>
                            ))}
                          </div>

                          {/* Breathing cue */}
                          <div className="flex items-center gap-2 p-2.5 rounded-xl mb-3" style={{ background: "oklch(0.72 0.15 195 / 0.06)", border: "1px solid oklch(0.72 0.15 195 / 0.12)" }}>
                            <Wind className="w-3.5 h-3.5 flex-shrink-0" style={{ color: "oklch(0.72 0.15 195)" }} />
                            <span className="text-[11px] font-medium" style={{ color: "oklch(0.72 0.15 195 / 0.8)" }}>{step.breathingCue}</span>
                          </div>

                          {/* Muscle groups */}
                          <div className="flex flex-wrap gap-1 mb-3">
                            {step.muscleGroups.map((m, i) => (
                              <span key={i} className="px-2 py-0.5 rounded-full text-[9px]" style={{ background: "oklch(0.18 0.02 240)", color: "oklch(0.65 0.03 240)" }}>
                                {m}
                              </span>
                            ))}
                          </div>

                          {/* Common mistake */}
                          <div className="flex items-start gap-2 p-2.5 rounded-xl" style={{ background: "oklch(0.65 0.18 20 / 0.06)", border: "1px solid oklch(0.65 0.18 20 / 0.12)" }}>
                            <AlertTriangle className="w-3.5 h-3.5 flex-shrink-0 mt-0.5" style={{ color: "oklch(0.75 0.15 55)" }} />
                            <div>
                              <span className="text-[10px] font-medium" style={{ color: "oklch(0.75 0.15 55)" }}>Lỗi thường gặp</span>
                              <p className="text-[11px] text-foreground/60 mt-0.5">{step.commonMistake}</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })()}
                </motion.div>
              </AnimatePresence>

              {/* Step navigation */}
              <div className="flex items-center justify-between mt-3">
                <button
                  onClick={() => setActiveStepIndex(Math.max(0, activeStepIndex - 1))}
                  disabled={activeStepIndex === 0}
                  className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-[11px] font-medium disabled:opacity-30"
                  style={{ background: "oklch(0.15 0.02 240)", color: "oklch(0.65 0.03 240)" }}
                >
                  <ChevronLeft className="w-3 h-3" /> Trước
                </button>
                <span className="text-[10px] text-muted-foreground font-number">{activeStepIndex + 1} / {guide.stepGuides.length}</span>
                <button
                  onClick={() => setActiveStepIndex(Math.min(guide.stepGuides.length - 1, activeStepIndex + 1))}
                  disabled={activeStepIndex === guide.stepGuides.length - 1}
                  className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-[11px] font-medium disabled:opacity-30"
                  style={{ background: "oklch(0.15 0.02 240)", color: "oklch(0.65 0.03 240)" }}
                >
                  Tiếp <ChevronRight className="w-3 h-3" />
                </button>
              </div>
            </div>

            {/* Tips */}
            <div className="px-4 mt-4">
              <SectionTitle icon={<Brain className="w-3.5 h-3.5" />} title="Mẹo tập luyện" color={categoryColor} />
              <div className="space-y-2 mt-2">
                {guide.tips.map((tip, i) => (
                  <div key={i} className="flex items-start gap-2 p-2.5 rounded-xl" style={{ background: "oklch(0.13 0.025 240)", border: "1px solid oklch(0.22 0.03 240 / 0.4)" }}>
                    <CheckCircle2 className="w-3.5 h-3.5 flex-shrink-0 mt-0.5" style={{ color: "oklch(0.72 0.15 195 / 0.6)" }} />
                    <span className="text-[11px] text-foreground/70 leading-relaxed">{tip}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Warnings */}
            {guide.warnings.length > 0 && (
              <div className="px-4 mt-4">
                <SectionTitle icon={<AlertTriangle className="w-3.5 h-3.5" />} title="Lưu ý" color="oklch(0.75 0.15 55)" />
                <div className="space-y-2 mt-2">
                  {guide.warnings.map((w, i) => (
                    <div key={i} className="flex items-start gap-2 p-2.5 rounded-xl" style={{ background: "oklch(0.65 0.18 20 / 0.05)", border: "1px solid oklch(0.65 0.18 20 / 0.1)" }}>
                      <AlertTriangle className="w-3.5 h-3.5 flex-shrink-0 mt-0.5" style={{ color: "oklch(0.75 0.15 55)" }} />
                      <span className="text-[11px] text-foreground/60 leading-relaxed">{w}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </>
        )}

        {/* Start Button */}
        <div className="px-4 mt-6 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
          <button
            onClick={onStart}
            className="w-full py-4 rounded-2xl font-bold font-display text-[15px] active:scale-[0.98] transition-transform flex items-center justify-center gap-2"
            style={{
              background: `linear-gradient(135deg, ${categoryColor}, ${categoryColor}cc)`,
              color: "oklch(0.10 0.02 240)",
              boxShadow: `0 4px 20px ${categoryColor}40`,
            }}
          >
            <Play className="w-5 h-5 fill-current" />
            BẮT ĐẦU TẬP
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}

function QuickStat({ icon, value, label, color }: { icon: React.ReactNode; value: string; label: string; color: string }) {
  return (
    <div className="rounded-xl p-2.5 text-center" style={{ background: `${color}08`, border: `1px solid ${color}15` }}>
      <div className="flex justify-center mb-1" style={{ color }}>{icon}</div>
      <p className="text-foreground font-bold text-sm font-number">{value}</p>
      <p className="text-muted-foreground text-[9px] mt-0.5">{label}</p>
    </div>
  );
}

function SectionTitle({ icon, title, color }: { icon: React.ReactNode; title: string; color: string }) {
  return (
    <div className="flex items-center gap-2">
      <div style={{ color }}>{icon}</div>
      <h3 className="text-[11px] font-medium text-muted-foreground font-display tracking-[0.15em] uppercase">{title}</h3>
    </div>
  );
}
