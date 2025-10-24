export interface Post {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  date: string; // ISO 8601 format
  category: 'Quran' | 'Hadith' | 'Islamic History';
  imageId: string;
}

export const posts: Post[] = [
  {
    id: 1,
    slug: 'understanding-surah-al-fatiha',
    title: 'The Essence of the Quran: Understanding Surah Al-Fatiha',
    excerpt: 'A deep dive into the meanings and significance of the opening chapter of the Quran, often called the "Mother of the Book".',
    content: `Surah Al-Fatiha, the opener of the Quran, holds a special place in the heart of every Muslim. It is recited in every unit of prayer and serves as a direct conversation with Allah. This chapter, though short with its seven verses, encapsulates the entire message of the Quran.

The Surah begins by praising Allah, the Lord of all worlds (Al-Alamin), establishing His universal dominion. It speaks of His immense mercy, referring to Him as Ar-Rahman (The Entirely Merciful) and Ar-Rahim (The Especially Merciful). This reminds us that His mercy encompasses all of creation.

We then affirm that to Him alone belongs the Day of Judgment, a powerful reminder of accountability. The core of the Surah is the declaration: "It is You we worship and You we ask for help." This is the essence of Tawhid (monotheism) - pure and unadulterated worship directed only to the Creator.

Finally, the Surah concludes with a profound supplication: a plea to be guided to the Straight Path (As-Sirat al-Mustaqim). This is not just any path, but the path of those upon whom Allah has bestowed His favor, not the path of those who have earned His anger or of those who are astray. It is a timeless prayer for guidance, righteousness, and steadfastness in a world full of distractions.`,
    author: 'Aisha Al-Jamil',
    date: '2024-05-10T10:00:00Z',
    category: 'Quran',
    imageId: 'quran-study',
  },
  {
    id: 2,
    slug: 'the-forty-hadith-of-imam-nawawi',
    title: 'The Forty Hadith of Imam Nawawi: A Guide for the Seeker',
    excerpt: 'Exploring the timeless wisdom contained in Imam Nawawi\'s famous collection of essential hadith.',
    content: `Imam Nawawi's Forty Hadith is one of the most important collections of hadith for anyone seeking to understand the core principles of Islam. Each hadith was carefully selected for its comprehensive nature, covering fundamental aspects of belief, worship, and character.

The collection begins with the famous hadith of intentions: "Actions are but by intentions, and every man shall have but that which he intended." This sets the foundation for all our deeds, emphasizing sincerity and the internal state over mere outward action.

The collection includes Hadith Jibril, which beautifully outlines the pillars of Islam, Iman, and Ihsan. It provides a complete framework for a Muslim's life, from the outward practices to the inner state of worshipping Allah as though you see Him.

Other hadiths in the collection teach us about the importance of leaving that which does not concern one, the value of good character, the prohibition of envy, and the significance of community. Studying these hadith is not just an academic exercise; it's a journey of spiritual and moral refinement.`,
    author: 'Yusuf Ahmed',
    date: '2024-05-15T14:30:00Z',
    category: 'Hadith',
    imageId: 'hadith-scroll',
  },
  {
    id: 3,
    slug: 'the-golden-age-of-islam',
    title: 'The Golden Age of Islam: A Legacy of Innovation',
    excerpt: 'A look back at the period of immense scientific, cultural, and economic flourishing in the Islamic world.',
    content: `The Islamic Golden Age, traditionally dated from the 8th to the 14th century, was a period of extraordinary intellectual and cultural achievement. While Europe was in the Dark Ages, cities like Baghdad, Cordoba, and Cairo were bustling centers of learning and innovation.

In the fields of science and mathematics, Muslim scholars made groundbreaking contributions. The development of algebra by Al-Khwarizmi, the pioneering work in optics by Ibn al-Haytham, and the advancements in medicine by figures like Ibn Sina (Avicenna) laid the groundwork for the European Renaissance. The House of Wisdom in Baghdad was a massive library and translation center where knowledge from across the world was gathered and expanded upon.

Art and architecture also flourished. Intricate geometric patterns, beautiful calligraphy, and magnificent mosques with towering minarets and grand domes became hallmarks of Islamic civilization. This artistic expression was a reflection of a deep appreciation for beauty and order.

This era serves as a powerful reminder of the value of knowledge, curiosity, and intellectual pursuit within the Islamic tradition. It is a heritage of which Muslims can be proud and from which the entire world can draw inspiration.`,
    author: 'Fatima Zohra',
    date: '2024-05-20T09:00:00Z',
    category: 'Islamic History',
    imageId: 'islamic-architecture',
  },
  {
    id: 4,
    slug: 'the-story-of-prophet-yusuf',
    title: 'The Story of Prophet Yusuf: A Lesson in Patience and Trust',
    excerpt: 'Reflecting on the beautiful and inspiring story of Prophet Joseph as narrated in the Quran.',
    content: `The story of Prophet Yusuf (Joseph), detailed in the 12th chapter of the Quran, is described by Allah as "the most beautiful of stories." It is a profound narrative of betrayal, hardship, patience, and ultimate triumph, filled with lessons for all of humanity.

From being thrown into a well by his jealous brothers to resisting temptation in the house of the Aziz, and enduring years of unjust imprisonment, Prophet Yusuf's faith in Allah never wavered. His life demonstrates that tests and trials are a part of the human experience, but with patience (sabr) and trust in Allah's plan (tawakkul), one can overcome any adversity.

The story culminates in a powerful scene of forgiveness, where Yusuf, now a powerful figure in Egypt, forgives his brothers for their past transgressions. It is a testament to his noble character and a powerful lesson in mercy. The eventual reunion with his family, especially his father Prophet Yaqub (Jacob), is a moving conclusion that highlights the reward for patience.

This surah reminds us that Allah is the best of planners and that even in our darkest moments, there is a divine wisdom at play that we may not comprehend at the time.`,
    author: 'Aisha Al-Jamil',
    date: '2024-05-25T11:00:00Z',
    category: 'Quran',
    imageId: 'prayer-beads',
  },
  {
    id: 5,
    slug: 'the-importance-of-salah',
    title: 'The Importance of Salah: The Pillar of Religion',
    excerpt: 'A reminder of the central role of the five daily prayers in the life of a Muslim.',
    content: `The Prophet Muhammad (peace be upon him) said, "The head of the matter is Islam, its pillar is the prayer, and its peak is jihad in the cause of Allah." This hadith highlights the foundational importance of Salah (prayer) in Islam. It is the second pillar of Islam and the first act of worship that a person will be questioned about on the Day of Judgment.

Salah is our direct link to Allah. Five times a day, we are commanded to pause our worldly affairs, turn towards the Kaaba, and connect with our Creator. It is a time for reflection, gratitude, and seeking forgiveness. It cleanses the soul and provides spiritual nourishment.

The Quran emphasizes the importance of prayer in numerous verses, stating that it prevents one from fahsha (great sins of every kind) and munkar (disbelief, polytheism, and every kind of evil). It is a shield that protects the believer and keeps them on the straight path.

Establishing the prayer is not merely a ritual; it is a commitment, a discipline, and a sign of one's faith. It brings peace to the heart and order to one's life. As the Prophet said, it is the "coolness of my eyes," a source of ultimate comfort and tranquility.`,
    author: 'Yusuf Ahmed',
    date: '2024-06-01T08:00:00Z',
    category: 'Hadith',
    imageId: 'kaaba-view',
  },
  {
    id: 6,
    slug: 'the-hijra-a-turning-point',
    title: 'The Hijra: A Turning Point in Islamic History',
    excerpt: 'Understanding the significance of the Prophet\'s migration from Mecca to Medina.',
    content: `The Hijra, the migration of Prophet Muhammad (peace be upon him) and his followers from Mecca to Medina in 622 CE, is one of the most pivotal events in Islamic history. It was not an act of fleeing, but a strategic move ordained by Allah that marked the transition from a period of persecution to the establishment of the first Islamic state.

For thirteen years in Mecca, the early Muslims faced relentless hostility and persecution. The migration to Medina, then known as Yathrib, offered a sanctuary where the community could practice their faith openly and establish a just society based on Quranic principles.

Upon his arrival, the Prophet's first actions were to build a mosque (Masjid al-Nabawi) and to establish a bond of brotherhood between the Muhajirun (emigrants from Mecca) and the Ansar (helpers from Medina). He also drafted the Constitution of Medina, a historic document that established a framework for peaceful coexistence among all communities in the city, including Muslims, Jews, and others.

The Hijra was such a monumental event that it was chosen by the Caliph Umar ibn al-Khattab to mark the beginning of the Islamic calendar. It represents a new dawn for the Ummah, a testament to sacrifice, faith, and the establishment of community.`,
    author: 'Fatima Zohra',
    date: '2024-06-05T16:00:00Z',
    category: 'Islamic History',
    imageId: 'islamic-calligraphy',
  },
];
