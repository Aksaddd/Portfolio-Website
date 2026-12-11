/**
 * The course books in the Eureka library (eureka.it.com), read and built into
 * study guides. Generated from the Eureka repo: shared/platform.js (BOOKS ids,
 * with each book entry for title, author, shelf and cover colors).
 */

export type Shelf = "learning" | "classics" | "literature" | "business";

export type Book = { title: string; author: string; shelf: Shelf; cover: [string, string] };

/** Shelf names and order, as Eureka shows them. */
export const SHELVES: { id: Shelf; name: string }[] = [
  { id: "learning", name: "Learning & the Brain" },
  { id: "classics", name: "Islamic Classics" },
  { id: "literature", name: "Literature" },
  { id: "business", name: "Business & Life" },
];

export const BOOKS: Book[] = [
  { title: "How We Learn", author: "Stanislas Dehaene", shelf: "learning", cover: ["#f4f4ef", "#cfd8c4"] },
  { title: "Make It Stick", author: "Peter C. Brown, Henry L. Roediger III and Mark A. McDaniel", shelf: "learning", cover: ["#bfe3f5", "#7fc4ea"] },
  { title: "Moonwalking with Einstein", author: "Joshua Foer", shelf: "learning", cover: ["#ffffff", "#d9d4ea"] },
  { title: "Reality Is Broken", author: "Jane McGonigal", shelf: "learning", cover: ["#ffffff", "#f3d9d0"] },
  { title: "Building a Second Brain", author: "Tiago Forte", shelf: "learning", cover: ["#f5f1e6", "#bfe6dc"] },
  { title: "Uncommon Sense Teaching", author: "Barbara Oakley, Beth Rogowsky and Terrence J. Sejnowski", shelf: "learning", cover: ["#ff6a1a", "#c2410c"] },
  { title: "A Mind for Numbers", author: "Barbara Oakley", shelf: "learning", cover: ["#ffffff", "#e3dcf0"] },
  { title: "Disciplining the Soul", author: "Ibn al-Jawzī", shelf: "classics", cover: ["#ffffff", "#e6c8c3"] },
  { title: "The Sublime Beauty of the Prophet", author: "Imām Muḥammad Ibn ‘Īsā Al-Tirmidhi", shelf: "classics", cover: ["#2b3f8f", "#0f1b4d"] },
  { title: "The Value of Time", author: "Abd Al-Fattah Abu Ghuddah", shelf: "classics", cover: ["#111111", "#333333"] },
  { title: "Heart Therapy", author: "Ali Albarghouthi", shelf: "classics", cover: ["#ffffff", "#f3d6da"] },
  { title: "Ihya Ulum-id-Din, Volume 1", author: "Imam al-Ghazali", shelf: "classics", cover: ["#ffffff", "#cfe3dc"] },
  { title: "Inner Dimensions of the Prayer", author: "Ibn Qayyim al-Jawziyyah", shelf: "classics", cover: ["#4a4452", "#25222b"] },
  { title: "The Lean Startup", author: "Eric Ries", shelf: "business", cover: ["#1f8fd6", "#0b3a5c"] },
  { title: "Large-Language Models as a Cognitive Virus", author: "Ricard Solé, Giulio Ruffini et al.", shelf: "learning", cover: ["#121a33", "#0d1424"] },
  { title: "The Charisma Myth", author: "Olivia Fox Cabane", shelf: "business", cover: ["#e9efe9", "#b9cdbf"] },
  { title: "The Count of Monte Cristo", author: "Alexandre Dumas", shelf: "literature", cover: ["#3a0c0a", "#120806"] },
  { title: "The Dispraise of al-Hawaa (Lowly Desire)", author: "Ibn al-Qayyim", shelf: "classics", cover: ["#1d4a3c", "#0a1f19"] },
  { title: "Leaders Eat Last", author: "Simon Sinek", shelf: "business", cover: ["#1a1a1a", "#000000"] },
  { title: "The Daily Practices of the Prophet", author: "Abdullah bin Hamoud al-Furaih", shelf: "classics", cover: ["#f5efe6", "#d9cbb6"] },
  { title: "The Pivot Year", author: "Brianna Wiest", shelf: "business", cover: ["#1b1b1b", "#000000"] },
  { title: "Principles", author: "Ray Dalio", shelf: "business", cover: ["#111111", "#2a0d0f"] },
  { title: "Secrets of Divine Love", author: "A. Helwa", shelf: "classics", cover: ["#183b3a", "#081a19"] },
  { title: "Smitten", author: "Tom Bellamy", shelf: "business", cover: ["#eeeae4", "#d4cdc3"] },
  { title: "The Book of Five Rings", author: "Miyamoto Musashi", shelf: "literature", cover: ["#e8e2d4", "#b7c3cf"] },
  { title: "The Great Gatsby", author: "F. Scott Fitzgerald", shelf: "literature", cover: ["#14305c", "#070f22"] },
  { title: "The Sirens of Titan", author: "Kurt Vonnegut", shelf: "literature", cover: ["#e6d6a8", "#7a5a2a"] },
  { title: "Islam and Evolution", author: "Shoaib Ahmed Malik", shelf: "classics", cover: ["#f1e3d8", "#c9a9b0"] },
  { title: "The Autobiography of Malcolm X", author: "Malcolm X", shelf: "literature", cover: ["#1a1a1a", "#000000"] },
  { title: "On Writing Well", author: "William Zinsser", shelf: "learning", cover: ["#f7f1e6", "#e2711d"] },
  { title: "Flow", author: "Mihaly Csikszentmihalyi", shelf: "learning", cover: ["#5b8fd6", "#2b4f87"] },
  { title: "Changing to Thrive", author: "James O. Prochaska and Janice M. Prochaska", shelf: "learning", cover: ["#e8f6f8", "#1aa3b8"] },
  { title: "Flowers for Algernon", author: "Daniel Keyes", shelf: "literature", cover: ["#f07c2b", "#b8501b"] },
  { title: "Poverty, by America", author: "Matthew Desmond", shelf: "business", cover: ["#111111", "#000000"] },
  { title: "Purification of the Soul", author: "Ibn Qudamah al-Maqdisi", shelf: "classics", cover: ["#e8ecd8", "#b9c79a"] },
  { title: "Spiritual Development and the Pursuit of Excellence", author: "Husain Abdul Sattar", shelf: "classics", cover: ["#f5f5f3", "#d8d8d4"] },
  { title: "The 7 Habits of Highly Effective People", author: "Stephen R. Covey", shelf: "business", cover: ["#8a2f3a", "#4a1820"] },
  { title: "Mankind's Greatest Question", author: "MNA Publications", shelf: "classics", cover: ["#2d3f63", "#0c1424"] },
  { title: "Life After Death and Affairs of the Unseen", author: "Ibn Taymiyyah", shelf: "classics", cover: ["#123447", "#06141d"] },
  { title: "The World of the Jinn and Devils", author: "Umar S. al-Ashqar", shelf: "classics", cover: ["#3a2a1e", "#120b06"] },
  { title: "How to Protect Yourself from Jinn and Shaytaan", author: "Wahid Abd al-Salam Bali", shelf: "classics", cover: ["#1c1c1c", "#000000"] },
  { title: "Belief in Allah", author: "Umar S. al-Ashqar", shelf: "classics", cover: ["#1a3d5c", "#081826"] },
  { title: "The Inner Secrets of Worship", author: "Ibn Qudamah al-Maqdisi", shelf: "classics", cover: ["#2b2f55", "#0d0f22"] },
  { title: "The World of the Noble Angels", author: "Umar S. al-Ashqar", shelf: "classics", cover: ["#3d3566", "#130f2b"] },
  { title: "The Minor Resurrection", author: "Umar S. al-Ashqar", shelf: "classics", cover: ["#40404a", "#121218"] },
  { title: "The Day of Resurrection", author: "Umar S. al-Ashqar", shelf: "classics", cover: ["#5a2d1e", "#1d0b05"] },
  { title: "Paradise and Hell", author: "Umar S. al-Ashqar", shelf: "classics", cover: ["#1f4d33", "#071a10"] },
  { title: "The Messengers and the Messages", author: "Umar S. al-Ashqar", shelf: "classics", cover: ["#24524f", "#0a201f"] },
  { title: "Discipline: The Path to Spiritual Growth", author: "Ibn Qudamah al-Maqdisi", shelf: "classics", cover: ["#f4e6e1", "#d9b3a8"] },
  { title: "Tafsir Ibn Kathir (Abridged)", author: "Ibn Kathir", shelf: "classics", cover: ["#5a1a1f", "#1c0709"] },
  { title: "Atomic Habits", author: "James Clear", shelf: "business", cover: ["#b8862b", "#5a3f10"] },
  { title: "Thinking, Fast and Slow", author: "Daniel Kahneman", shelf: "business", cover: ["#2f5d8a", "#16304a"] },
  { title: "Pre-Suasion", author: "Robert Cialdini", shelf: "business", cover: ["#c0392b", "#5e1a13"] },
  { title: "The Mom Test", author: "Rob Fitzpatrick", shelf: "business", cover: ["#d1495b", "#222222"] },
  { title: "Superforecasting", author: "Philip E. Tetlock and Dan Gardner", shelf: "business", cover: ["#1f6f78", "#222222"] },
];
