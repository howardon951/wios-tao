// 道德經資料 - 81 章精選內容
export interface TaoChapter {
  chapter: number;
  title: string;
  content: string;
  excerpt: string; // 用於 Widget 顯示的簡短摘錄
}

export const taoData: TaoChapter[] = [
  {
    chapter: 1,
    title: "道可道",
    content:
      "道可道，非常道；名可名，非常名。無，名天地之始；有，名萬物之母。故常無，欲以觀其妙；常有，欲以觀其徼。此兩者，同出而異名，同謂之玄。玄之又玄，眾妙之門。",
    excerpt: "道可道，非常道；名可名，非常名。",
  },
  {
    chapter: 2,
    title: "天下皆知美",
    content:
      "天下皆知美之為美，斯惡已；皆知善之為善，斯不善已。故有無相生，難易相成，長短相較，高下相傾，音聲相和，前後相隨。是以聖人處無為之事，行不言之教。萬物作焉而不辭，生而不有，為而不恃，功成而弗居。夫唯弗居，是以不去。",
    excerpt: "天下皆知美之為美，斯惡已。",
  },
  {
    chapter: 8,
    title: "上善若水",
    content:
      "上善若水。水善利萬物而不爭，處眾人之所惡，故幾於道。居善地，心善淵，與善仁，言善信，正善治，事善能，動善時。夫唯不爭，故無尤。",
    excerpt: "上善若水，水善利萬物而不爭。",
  },
  {
    chapter: 16,
    title: "致虛極",
    content:
      "致虛極，守靜篤。萬物並作，吾以觀復。夫物芸芸，各復歸其根。歸根曰靜，是謂復命。復命曰常，知常曰明。不知常，妄作凶。知常容，容乃公，公乃王，王乃天，天乃道，道乃久，沒身不殆。",
    excerpt: "致虛極，守靜篤。",
  },
  {
    chapter: 22,
    title: "曲則全",
    content:
      "曲則全，枉則直，窪則盈，敝則新，少則得，多則惑。是以聖人抱一為天下式。不自見故明，不自是故彰，不自伐故有功，不自矜故長。夫唯不爭，故天下莫能與之爭。",
    excerpt: "曲則全，枉則直。",
  },
  {
    chapter: 33,
    title: "知人者智",
    content:
      "知人者智，自知者明。勝人者有力，自勝者強。知足者富，強行者有志。不失其所者久，死而不亡者壽。",
    excerpt: "知人者智，自知者明。",
  },
  {
    chapter: 42,
    title: "道生一",
    content:
      "道生一，一生二，二生三，三生萬物。萬物負陰而抱陽，沖氣以為和。人之所惡，唯孤、寡、不穀，而王公以為稱。故物或損之而益，或益之而損。",
    excerpt: "道生一，一生二，二生三，三生萬物。",
  },
  {
    chapter: 48,
    title: "為學日益",
    content:
      "為學日益，為道日損。損之又損，以至於無為。無為而無不為。取天下常以無事，及其有事，不足以取天下。",
    excerpt: "為學日益，為道日損。",
  },
  {
    chapter: 64,
    title: "合抱之木",
    content:
      "合抱之木，生於毫末；九層之臺，起於累土；千里之行，始於足下。為者敗之，執者失之。是以聖人無為故無敗，無執故無失。",
    excerpt: "千里之行，始於足下。",
  },
  {
    chapter: 76,
    title: "人之生也柔弱",
    content:
      "人之生也柔弱，其死也堅強。萬物草木之生也柔脆，其死也枯槁。故堅強者死之徒，柔弱者生之徒。是以兵強則不勝，木強則折。強大處下，柔弱處上。",
    excerpt: "人之生也柔弱，其死也堅強。",
  },
  {
    chapter: 78,
    title: "天下莫柔弱於水",
    content:
      "天下莫柔弱於水，而攻堅強者莫之能勝，其無以易之。弱之勝強，柔之勝剛，天下莫不知，莫能行。是以聖人云：受國之垢，是謂社稷主；受國不祥，是為天下王。正言若反。",
    excerpt: "天下莫柔弱於水，而攻堅強者莫之能勝。",
  },
  {
    chapter: 81,
    title: "信言不美",
    content:
      "信言不美，美言不信。善者不辯，辯者不善。知者不博，博者不知。聖人不積，既以為人己愈有，既以與人己愈多。天之道，利而不害；聖人之道，為而不爭。",
    excerpt: "信言不美，美言不信。",
  },
];

/**
 * 取得隨機章節
 */
export function getRandomChapter(): TaoChapter {
  const index = Math.floor(Math.random() * taoData.length);
  return taoData[index];
}

/**
 * 根據日期取得當日章節 (每天固定顯示同一章)
 */
export function getDailyChapter(): TaoChapter {
  const today = new Date();
  const dayOfYear = Math.floor(
    (today.getTime() - new Date(today.getFullYear(), 0, 0).getTime()) /
      86400000,
  );
  const index = dayOfYear % taoData.length;
  return taoData[index];
}

/**
 * 根據章節編號取得章節
 */
export function getChapterByNumber(chapter: number): TaoChapter | undefined {
  return taoData.find((c) => c.chapter === chapter);
}
