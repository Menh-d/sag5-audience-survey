export const standouts = [
  ["dance", "ການເຕັ້ນ ແລະ ການອອກແບບທ່າເຕັ້ນ", "Dance and choreography"],
  ["music", "ດົນຕີສົດ", "Live music"],
  ["fusion", "ການປະສົມປະສານສິລະປະຈາກຫຼາຍວັດທະນະທຳ", "The mix of cultural traditions"],
  ["stage", "ການຈັດເວທີ ແລະ ພາບປະກອບ", "Staging and visuals"],
  ["other", "ອື່ນໆ", "Other"],
] as const;

export const attendance = [
  ["yes", "ແມ່ນ", "Yes"],
  ["no", "ເຄີຍມາຊົມແລ້ວ", "I’ve attended before"],
] as const;

export const japanInterest = [
  [5, "ເພີ່ມຂຶ້ນຫຼາຍ", "Greatly increased"],
  [4, "ຂ້ອນຂ້າງເພີ່ມຂຶ້ນ", "Somewhat increased"],
  [3, "ປານກາງ", "Neutral"],
  [2, "ບໍ່ຄ່ອຍເພີ່ມຂຶ້ນ", "Did not increase much"],
  [1, "ບໍ່ເພີ່ມຂຶ້ນເລີຍ", "Did not increase at all"],
] as const;

export const jfAttendance = [
  ["first", "ຄັ້ງທຳອິດ", "First time"],
  ["2-5", "2–5 ຄັ້ງ", "2–5 times"],
  ["6-10", "6–10 ຄັ້ງ", "6–10 times"],
  ["11+", "ຫຼາຍກວ່າ 10 ຄັ້ງ", "More than 10 times"],
] as const;
