const quizData = [
    // PHẦN I: Military & Engineering Vocabulary
    {
        question: "1) A soldier wears a …………… to protect his head.",
        options: ["helmet", "cap", "mask", "beret"],
        answer: 0,
        category: "Military & Engineering Vocabulary",
        explanation: "Helmet nghĩa là mũ bảo hiểm/mũ cối chuyên dụng để bảo vệ đầu cho binh sĩ."
    },
    {
        question: "2) Combat engineers built a …………… bridge for the troops.",
        options: ["permanent", "pontoon", "concrete", "brick"],
        answer: 1,
        category: "Military & Engineering Vocabulary",
        explanation: "Pontoon bridge là cầu phao, loại cầu tạm thường được công binh chiến đấu xây dựng nhanh chóng qua sông."
    },
    {
        question: "3) A landmine is a type of …………….",
        options: ["vehicle", "uniform", "explosive", "weapon"],
        answer: 2,
        category: "Military & Engineering Vocabulary",
        explanation: "Landmine là mìn đất, thuộc nhóm chất nổ/vật liệu nổ (explosive)."
    },
    {
        question: "4) They filled the …………… with sand to stop the water.",
        options: ["bags", "boxes", "sandbags", "trenches"],
        answer: 2,
        category: "Military & Engineering Vocabulary",
        explanation: "Họ nhồi cát vào các bao cát (sandbags) để chặn nước bơi hoặc gia cố lũy."
    },
    {
        question: "5) Engineers use a mine …………… to find explosives.",
        options: ["operator", "detector", "creator", "destroyer"],
        answer: 1,
        category: "Military & Engineering Vocabulary",
        explanation: "Mine detector tức là máy dò mìn, thiết bị chuyên dụng của công binh."
    },
    {
        question: "6) Soldiers dug a …………… to protect themselves from fire.",
        options: ["tower", "wall", "trench", "bridge"],
        answer: 2,
        category: "Military & Engineering Vocabulary",
        explanation: "Trench có nghĩa là công sự hào giao thông, hầm hào ẩn nấp tránh làn đạn."
    },
    {
        question: "7) The commander ordered the men to …………… the fortification.",
        options: ["destroy", "reinforce", "escape", "forget"],
        answer: 1,
        category: "Military & Engineering Vocabulary",
        explanation: "Reinforce có nghĩa là tăng cường, gia cố. Chỉ huy ra lệnh gia cố công sự đồn lũy."
    },
    {
        question: "8) The truck carries heavy …………… for construction.",
        options: ["clothes", "equipment", "food", "weapons"],
        answer: 1,
        category: "Military & Engineering Vocabulary",
        explanation: "Heavy equipment có nghĩa là trang thiết bị/máy móc hạng nặng phục vụ xây dựng."
    },
    {
        question: "9) When crossing a minefield, soldiers must be very …………….",
        options: ["careful", "brave", "cautious", "fast"],
        answer: 2,
        category: "Military & Engineering Vocabulary",
        explanation: "Cautious (thận trọng, cẩn trọng phòng ngừa rủi ro) thích hợp nhất trong môi trường bãi mìn nguy hiểm."
    },
    {
        question: "10) The engineers built a temporary road called a …………….",
        options: ["highway", "detour", "runway", "bypass"],
        answer: 1,
        category: "Military & Engineering Vocabulary",
        explanation: "Detour nghĩa là đường vòng, đoạn đường tạm lánh đi qua vùng bị tắc nghẽn hoặc nguy hiểm."
    },

    // PHẦN II: Grammar & General English
    {
        question: "11) If it ……………, we will stay at home.",
        options: ["rains", "rained", "will rain", "is raining"],
        answer: 0,
        category: "Grammar & General English",
        explanation: "Câu điều kiện loại 1: If + S + V(hiện tại đơn), S + will + V. Chủ ngữ 'it' nên đi với 'rains'."
    },
    {
        question: "12) She has lived here …………… 2015.",
        options: ["for", "since", "in", "ago"],
        answer: 1,
        category: "Grammar & General English",
        explanation: "Thì Hiện tại hoàn thành (has lived), ta dùng 'since' đi kèm với mốc thời gian cố định."
    },
    {
        question: "13) This exercise is …… than previous one.",
        options: ["easily", "ease", "easier", "easiest"],
        answer: 2,
        category: "Grammar & General English",
        explanation: "Cấu trúc so sánh hơn với tính từ ngắn: Adj-er + than. 'Easy' biến đổi thành 'easier'."
    },
    {
        question: "14) She is interested …………… learning English.",
        options: ["in", "on", "at", "with"],
        answer: 0,
        category: "Grammar & General English",
        explanation: "Cấu trúc cụm từ cố định: be interested in (yêu thích, quan tâm việc gì)."
    },
    {
        question: "15) They have finished the project, ……………?",
        options: ["have they", "haven't they", "did they", "didn't they"],
        answer: 1,
        category: "Grammar & General English",
        explanation: "Câu hỏi đuôi. Vế trước khẳng định dùng 'have V3', vế sau phủ định tương ứng phải là 'haven't they'."
    },
    {
        question: "16) This is the place …………… we met last year.",
        options: ["which", "when", "where", "what"],
        answer: 2,
        category: "Grammar & General English",
        explanation: "Trạng từ quan hệ 'where' thay thế cho danh từ chỉ địa điểm, nơi chốn (the place)."
    },
    {
        question: "17) They speak English …………… than her brother.",
        options: ["good", "better", "well", "best"],
        answer: 1,
        category: "Grammar & General English",
        explanation: "So sánh hơn của trạng từ 'well' (bổ nghĩa cho động từ hành động speak) chính là 'better'."
    },
    {
        question: "18) I look forward to …………… you soon.",
        options: ["see", "seeing", "saw", "seen"],
        answer: 1,
        category: "Grammar & General English",
        explanation: "Cấu trúc ngữ pháp cố định: look forward to + V-ing (mong đợi làm việc gì)."
    },
    {
        question: "19) He didn’t go to the party …………… he was sick.",
        options: ["because", "although", "but", "so"],
        answer: 0,
        category: "Grammar & General English",
        explanation: "Because dùng để chỉ nguyên nhân hành động (Anh ấy không đi dự tiệc vì bị ốm)."
    },
    {
        question: "20) Would you mind …………… the door?",
        options: ["open", "to open", "opening", "opened"],
        answer: 2,
        category: "Grammar & General English",
        explanation: "Cấu trúc yêu cầu lịch sự: Would you mind + V-ing?."
    },
    {
        question: "21) Neither my brother nor my sisters …………… here today.",
        options: ["am", "is", "are", "was"],
        answer: 2,
        category: "Grammar & General English",
        explanation: "Cấu trúc 'Neither N1 nor N2' động từ chia theo chủ ngữ gần nhất N2 (my sisters - số nhiều) -> dùng 'are'."
    },
    {
        question: "22) She said she …………… to the market every day.",
        options: ["go", "went", "going", "gone"],
        answer: 1,
        category: "Grammar & General English",
        explanation: "Câu gián tiếp tường thuật ở quá khứ (said), cần phải lùi thì từ Hiện tại đơn thành Quá khứ đơn (went)."
    },
    {
        question: "23) The book …………… I bought yesterday is very useful.",
        options: ["which", "who", "whom", "whose"],
        answer: 0,
        category: "Grammar & General English",
        explanation: "Đại từ quan hệ 'which' làm tân ngữ thay thế cho danh từ chỉ vật (The book)."
    },
    {
        question: "24) She will phone you as soon as she …………… home.",
        options: ["gets", "got", "will get", "is getting"],
        answer: 0,
        category: "Grammar & General English",
        explanation: "Trong mệnh đề trạng ngữ chỉ thời gian tương lai (as soon as), dùng hiện tại đơn (gets) thay cho tương lai."
    },
    {
        question: "25) The cake tastes …………….",
        options: ["delicious", "deliciously", "deliciousness", "well"],
        answer: 0,
        category: "Grammar & General English",
        explanation: "Taste là liên động từ (linking verb), theo sau nó phải là một tính từ (delicious)."
    },

    // PHẦN III: Collocations & Phrasal Verbs
    {
        question: "26) We usually …………… a decision after discussing carefully.",
        options: ["make", "do", "take", "give"],
        answer: 0,
        category: "Collocations & Phrasal Verbs",
        explanation: "Cụm từ cố định (Collocation): make a decision (đưa ra quyết định)."
    },
    {
        question: "27) It’s important to pay …………… to detail.",
        options: ["focus", "attention", "care", "mind"],
        answer: 1,
        category: "Collocations & Phrasal Verbs",
        explanation: "Cụm từ cố định: pay attention to (chú ý đến điều gì đó)."
    },
    {
        question: "28) He took …………… in the competition and won a prize.",
        options: ["place", "role", "part", "action"],
        answer: 2,
        category: "Collocations & Phrasal Verbs",
        explanation: "Cụm động từ: take part in (tham gia vào hoạt động gì). Ở quá khứ dùng 'took part'."
    },
    {
        question: "29) The train was …………… due to bad weather.",
        options: ["stopped", "put off", "missed", "broken"],
        answer: 1,
        category: "Collocations & Phrasal Verbs",
        explanation: "Phrasal verb: put off mang nghĩa là trì hoãn hoãn lại lịch trình."
    },
    {
        question: "30) We need to carry …………… a survey before building.",
        options: ["on", "in", "out", "off"],
        answer: 2,
        category: "Collocations & Phrasal Verbs",
        explanation: "Phrasal verb: carry out có nghĩa là tiến hành, thực thi (một cuộc khảo sát, dự án)."
    },
    {
        question: "31) She is responsible …………… checking the reports.",
        options: ["for", "with", "about", "to"],
        answer: 0,
        category: "Collocations & Phrasal Verbs",
        explanation: "Cấu trúc: be responsible for + V-ing (chịu trách nhiệm cho việc gì)."
    },
    {
        question: "32) He broke …………… the meeting with an urgent message.",
        options: ["in", "down", "out", "up"],
        answer: 0,
        category: "Collocations & Phrasal Verbs",
        explanation: "Break in mang nghĩa xen ngang, ngắt lời, làm gián đoạn cuộc họp giữa chừng."
    },
    {
        question: "33) I couldn’t …………… up with the noise.",
        options: ["live", "catch", "put", "keep"],
        answer: 2,
        category: "Collocations & Phrasal Verbs",
        explanation: "Cụm động từ 3 chữ: put up with nghĩa là cam chịu, chịu đựng một điều khó chịu."
    },
    {
        question: "34) She always pays ………… to her teacher in class.",
        options: ["attention", "for", "with", "on"],
        answer: 0,
        category: "Collocations & Phrasal Verbs",
        explanation: "Pay attention to: tập trung, chú ý lắng nghe lời giáo viên."
    },
    {
        question: "35) The manager reminded us not to be late …………… work.",
        options: ["with", "to", "for", "at"],
        answer: 2,
        category: "Collocations & Phrasal Verbs",
        explanation: "Cấu trúc thông dụng: be late for work/school (đến muộn giờ làm / giờ học)."
    },

    // PHẦN IV: Technical & Combat Engineering Context
    {
        question: "36) The engineers …………… a bridge across the river yesterday.",
        options: ["build", "built", "building", "will build"],
        answer: 1,
        category: "Technical & Combat Engineering Context",
        explanation: "Có trạng từ 'yesterday' rõ ràng thuộc về quá khứ nên chia động từ ở quá khứ đơn (built)."
    },
    {
        question: "37) A bulldozer is mainly used for …………… earth.",
        options: ["painting", "digging and moving", "scanning", "burning"],
        answer: 1,
        category: "Technical & Combat Engineering Context",
        explanation: "Bulldozer là xe ủi đất, dùng vào việc đào bới và di chuyển khối lượng đất bồi (digging and moving earth)."
    },
    {
        question: "38) They are trained to …………… explosives safely.",
        options: ["drop", "handle", "defense", "ignore"],
        answer: 1,
        category: "Technical & Combat Engineering Context",
        explanation: "Handle explosives nghĩa là xử lý, thao tác với vật liệu nổ một cách an toàn."
    },
    {
        question: "39) Combat engineers use metal …………… to find mines.",
        options: ["protectors", "collectors", "detectors", "sensors"],
        answer: 2,
        category: "Technical & Combat Engineering Context",
        explanation: "Metal detectors là thiết bị dò tìm kim loại nói chung và rà phá bom mìn nói riêng."
    },
    {
        question: "40) The road was blocked, so they built a …………… road.",
        options: ["main", "temporary", "bypass", "closed"],
        answer: 1,
        category: "Technical & Combat Engineering Context",
        explanation: "Đường bị chặn nên công binh xây một con đường tạm thời (temporary road) để di chuyển gấp."
    },
    {
        question: "41) Explosives must be handled very …………….",
        options: ["carelessly", "carefully", "quickly", "loudly"],
        answer: 1,
        category: "Technical & Combat Engineering Context",
        explanation: "Vật liệu nổ bắt buộc phải được thao tác cực kỳ cẩn thận (carefully) để tránh tai nạn."
    },
    {
        question: "42) A sapper is a soldier who specializes in …………… tasks.",
        options: ["engineering", "medical", "cooking", "flying"],
        answer: 0,
        category: "Technical & Combat Engineering Context",
        explanation: "Sapper (lính công binh chiến đấu) là người chuyên về các nhiệm vụ kỹ thuật quân sự (engineering tasks)."
    },
    {
        question: "43) Sandbags are used to …………… defensive positions.",
        options: ["weaken", "fortify", "reinforce", "attack"],
        answer: 1,
        category: "Technical & Combat Engineering Context",
        explanation: "Fortify (hoặc reinforce) đều đúng, nhưng fortify mang nghĩa kiên cố hóa đồn lũy phòng thủ chuẩn xác hơn."
    },
    {
        question: "44) The convoy could not move because the bridge …………… destroyed.",
        options: ["is", "was", "were", "has been"],
        answer: 1,
        category: "Technical & Combat Engineering Context",
        explanation: "Hành động quá khứ (could not move), cầu bị phá hủy dạng bị động số ít quá khứ đơn: was destroyed."
    },
    {
        question: "45) Mines must be marked clearly so that people can …………… danger.",
        options: ["avoid", "face", "seek", "meet"],
        answer: 0,
        category: "Technical & Combat Engineering Context",
        explanation: "Mìn phải được đánh dấu rõ ràng trực quan để mọi người né tránh (avoid) vùng hiểm họa."
    },
    {
        question: "46) The engineers are responsible for …………… roads and bridges.",
        options: ["destroying", "hiding", "maintaining", "blocking"],
        answer: 2,
        category: "Technical & Combat Engineering Context",
        explanation: "Công binh chịu trách nhiệm bảo dưỡng, duy tu duy trì (maintaining) mạch máu giao thông quân sự."
    },
    {
        question: "47) The soldiers practiced …………… charges in training.",
        options: ["detonating", "placing", "cleaning", "buying"],
        answer: 0,
        category: "Technical & Combat Engineering Context",
        explanation: "Detonating charges mang nghĩa kích nổ khối thuốc nổ/bộc phá trong các bài huấn luyện."
    },
    {
        question: "48) A bunker is mainly built to …………… soldiers from attack.",
        options: ["threaten", "target", "protect", "warn"],
        answer: 2,
        category: "Technical & Combat Engineering Context",
        explanation: "Bunker (Lô cốt/hầm kiên cố) xây dựng mục đích bảo vệ (protect) binh sĩ khỏi đòn tấn công hoả lực của địch."
    },
    {
        question: "49) They will not advance until the obstacles …………… removed.",
        options: ["is", "are", "was", "will be"],
        answer: 1,
        category: "Technical & Combat Engineering Context",
        explanation: "Mệnh đề thời gian dùng hiện tại đơn ở thể bị động số nhiều vì danh từ 'the obstacles' có chữ s -> are removed."
    },
    {
        question: "50) The commander ordered the men to …………… the trenches.",
        options: ["paint", "dig", "fill", "buy"],
        answer: 1,
        category: "Technical & Combat Engineering Context",
        explanation: "Dig the trenches: Đào hệ thống giao thông hào đắp ụ phòng thủ."
    },
    {
        question: "51) The engineers were praised because they …………… the bridge on time.",
        options: ["had completed", "forgot", "missed", "damaged"],
        answer: 0,
        category: "Technical & Combat Engineering Context",
        explanation: "Hành động hoàn thành cầu xảy ra trước hành động được khen ngợi (were praised), chia quá khứ hoàn thành (had completed)."
    },
    {
        question: "52) A causeway is built mainly to cross a …………… area.",
        options: ["desert", "mountain", "swampy", "waterlogged"],
        answer: 2,
        category: "Technical & Combat Engineering Context",
        explanation: "Causeway là đường đắp cao vượt đầm lầy, đi kèm với tính từ chuyên ngành địa hình: swampy area."
    },
    {
        question: "53) They set …………… a temporary bridge for heavy vehicles.",
        options: ["down", "up", "off", "in"],
        answer: 1,
        category: "Technical & Combat Engineering Context",
        explanation: "Set up a bridge: Lắp ráp, xây dựng thiết lập một cây cầu tạm."
    },
    {
        question: "54) The fortifications were strong enough to …………… the attack.",
        options: ["withstand", "support", "resist", "collapse"],
        answer: 0,
        category: "Technical & Combat Engineering Context",
        explanation: "Withstand chống chịu lại sức công phá, đứng vững trước đòn tấn công (the attack) của địch tốt hơn resist."
    },
    {
        question: "55) Engineers often carry …………… demolitions during training.",
        options: ["out", "on", "in", "over"],
        answer: 0,
        category: "Technical & Combat Engineering Context",
        explanation: "Carry out demolitions: Tiến hành thực hiện phá hủy công trình bằng chất nổ."
    },
    {
        question: "56) The unit succeeded in …………… the enemy obstacles.",
        options: ["clearing", "building", "helping", "watching"],
        answer: 0,
        category: "Technical & Combat Engineering Context",
        explanation: "Clear obstacles: Khắc phục vật cản, dọn sạch chướng ngại vật mở đường tiến quân."
    },
    {
        question: "57) The soldiers filled the trench …………… water.",
        options: ["by", "with", "of", "for"],
        answer: 1,
        category: "Technical & Combat Engineering Context",
        explanation: "Cấu trúc quen thuộc: fill something with something (đổ đầy nước vào chiến hào)."
    },
    {
        question: "58) The bridge must be …………… before use.",
        options: ["broken", "inspected", "painted", "forgotten"],
        answer: 1,
        category: "Technical & Combat Engineering Context",
        explanation: "Cầu phải được nghiệm thu, kiểm tra chất lượng (inspected) kỹ lưỡng trước khi vận hành."
    },
    {
        question: "59) The wall was built to provide …………… to the base.",
        options: ["danger", "protection", "weapon", "attack"],
        answer: 1,
        category: "Technical & Combat Engineering Context",
        explanation: "Xây tường bao xung quanh nhằm cung cấp sự bảo vệ (protection) an toàn cho căn cứ."
    },
    {
        question: "60) The engineers set up a field …………… to repair vehicles.",
        options: ["hospital", "office", "workshop", "kitchen"],
        answer: 2,
        category: "Technical & Combat Engineering Context",
        explanation: "Field workshop: Trạm/xưởng sửa chữa dã chiến cơ động dùng sửa chữa khí tài xe cộ."
    }
];